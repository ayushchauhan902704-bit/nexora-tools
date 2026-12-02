"use client";

import { useEffect, useRef, useState } from "react";

type ImgItem = {
  url: string;
  width: number;
  height: number;
};

export default function JpgToPdf() {
  const [images, setImages] = useState<ImgItem[]>([]);
  const [size, setSize] = useState("a4");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [fileName, setFileName] = useState("");

  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  const readAsDataURL = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error("Unable to read file"));

      reader.readAsDataURL(file);
    });

  const loadImage = (src: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();

      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Unable to load image"));

      img.src = src;
    });

  const fixAndCompress = (img: HTMLImageElement) => {
    const maxSide = 2000;

    let width = img.naturalWidth;
    let height = img.naturalHeight;

    const scale = Math.min(
      1,
      maxSide / Math.max(width, height)
    );

    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement("canvas");

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("Canvas unavailable");
    }

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    ctx.drawImage(img, 0, 0, width, height);

    return {
      data: canvas.toDataURL("image/jpeg", 0.85),
      width,
      height,
    };
  };

  const handleFiles = async (
    list: FileList | File[]
  ) => {
    if (busy) return;

    const selected = Array.from(list || []);

    if (!selected.length) return;

    const available = 50 - images.length;

    if (available <= 0) {
      setStatus("Maximum 50 images reached.");
      return;
    }

    const files = selected.slice(0, available);

    setStatus("Preparing images...");

    const newImages: ImgItem[] = [];

    for (const file of files) {
      try {
        if (!file.type.startsWith("image/")) {
          continue;
        }

        const dataURL = await readAsDataURL(file);
        const img = await loadImage(dataURL);
        const fixed = fixAndCompress(img);

        newImages.push({
          url: fixed.data,
          width: fixed.width,
          height: fixed.height,
        });
      } catch {
        // Skip unsupported/corrupted image.
      }
    }

    if (newImages.length) {
      setImages((prev) => [...prev, ...newImages]);

      setPdfUrl(null);
      setPdfBlob(null);

      setStatus(
        `${newImages.length} image${
          newImages.length > 1 ? "s" : ""
        } added.`
      );
    } else {
      setStatus("No supported images could be added.");
    }
  };

  const convertPDF = async () => {
    if (!images.length) {
      alert("Please select at least one image.");
      return;
    }

    if (busy) return;

    setBusy(true);
    setStatus("Converting images...");

    try {
      const { jsPDF } = await import("jspdf");

      let doc: any = null;

      for (let i = 0; i < images.length; i++) {
        setStatus(
          `Converting image ${i + 1} of ${images.length}...`
        );

        const item = images[i];

        if (size === "fit") {
          const widthMM =
            (item.width * 25.4) / 96;

          const heightMM =
            (item.height * 25.4) / 96;

          const orientation =
            widthMM > heightMM
              ? "landscape"
              : "portrait";

          if (!doc) {
            doc = new jsPDF({
              orientation,
              unit: "mm",
              format: [widthMM, heightMM],
              compress: true,
            });
          } else {
            doc.addPage(
              [widthMM, heightMM],
              orientation
            );
          }

          doc.addImage(
            item.url,
            "JPEG",
            0,
            0,
            widthMM,
            heightMM,
            undefined,
            "FAST"
          );
        } else {
          const format =
            size === "letter"
              ? "letter"
              : "a4";

          if (!doc) {
            doc = new jsPDF({
              orientation: "portrait",
              unit: "mm",
              format,
              compress: true,
            });
          } else {
            doc.addPage(format, "portrait");
          }

          const pageWidth =
            doc.internal.pageSize.getWidth();

          const pageHeight =
            doc.internal.pageSize.getHeight();

          const ratio = Math.min(
            (pageWidth - 20) / item.width,
            (pageHeight - 20) / item.height
          );

          const width = item.width * ratio;
          const height = item.height * ratio;

          doc.addImage(
            item.url,
            "JPEG",
            (pageWidth - width) / 2,
            (pageHeight - height) / 2,
            width,
            height,
            undefined,
            "FAST"
          );
        }

        await new Promise((resolve) =>
          setTimeout(resolve, 0)
        );
      }

      const name = `NEXORA-Photos-${Date.now()}.pdf`;

      const blob = doc.output("blob");

      setFileName(name);
      setPdfBlob(blob);

      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }

      const url = URL.createObjectURL(blob);

      setPdfUrl(url);
      setStatus("PDF ready. Preview it or download it.");
    } catch {
      setStatus(
        "Could not create the PDF. Try fewer images."
      );
    }

    setBusy(false);
  };

  const downloadPDF = async () => {
    if (!pdfBlob) {
      alert("Please create the PDF first.");
      return;
    }

    try {
      const file = new File(
        [pdfBlob],
        fileName,
        {
          type: "application/pdf",
        }
      );

      if (
        typeof navigator.share === "function" &&
        typeof (navigator as any).canShare === "function" &&
        (navigator as any).canShare({
          files: [file],
        })
      ) {
        await navigator.share({
          files: [file],
          title: "NEXORA PDF",
        });

        setStatus(
          "PDF ready. Choose Save to Files if needed."
        );

        return;
      }
    } catch {
      // Fall back to browser download.
    }

    const url = URL.createObjectURL(pdfBlob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download = fileName;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setStatus("PDF download started.");

    setTimeout(
      () => URL.revokeObjectURL(url),
      120000
    );
  };

  const removeImage = (index: number) => {
    if (busy) return;

    setImages((prev) =>
      prev.filter((_, i) => i !== index)
    );

    setPdfUrl(null);
    setPdfBlob(null);

    setStatus("Image removed.");
  };

  const clearAll = () => {
    if (busy) return;

    setImages([]);
    setPdfUrl(null);
    setPdfBlob(null);
    setFileName("");

    setStatus("All images cleared.");
  };

  const card: React.CSSProperties = {
    background: "#ffffff",
    border: "1px solid #e8e6ed",
    borderRadius: 18,
    padding: 16,
    boxShadow:
      "0 8px 30px rgba(20, 10, 40, 0.045)",
  };

  const pink = "#ec4899";
  const purple = "#7c3aed";

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#faf9fc 0%,#f5f4f8 100%)",
        color: "#18151f",
        padding: "10px 10px 35px",
        fontFamily:
          "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
        }

        button,
        input,
        select {
          font-family: inherit;
        }

        button {
          cursor: pointer;
          transition: .15s ease;
        }

        button:hover:not(:disabled) {
          transform: translateY(-1px);
        }

        select,
        select option {
          color: #18151f !important;
          background: #ffffff !important;
          -webkit-text-fill-color: #18151f !important;
        }

        @media(max-width:600px) {
          .topTitle {
            font-size: 16px !important;
          }

          .heroTitle {
            font-size: 23px !important;
          }

          .actionGrid {
            grid-template-columns: 1fr !important;
          }

          .imageGrid {
            grid-template-columns: repeat(2,1fr) !important;
          }
        }
      `}</style>

      <div
        style={{
          width: "min(760px,100%)",
          margin: "0 auto",
        }}
      >
        {/* HEADER */}

        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            padding: "7px 2px 11px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="/"
            className="topTitle"
            style={{
              textDecoration: "none",
              fontSize: 18,
              fontWeight: 950,
              color: "#18151f",
              letterSpacing: -0.6,
            }}
          >
            NEX<span style={{ color: pink }}>ORA</span>
          </a>

          <div
            style={{
              display: "flex",
              gap: 6,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontSize: 9.5,
                fontWeight: 900,
                color: "#be185d",
                background: "#fff0f7",
                border: "1px solid #f7d5e7",
                padding: "4px 8px",
                borderRadius: 999,
              }}
            >
              PRIVATE
            </span>

            <span
              style={{
                fontSize: 9.5,
                fontWeight: 900,
                color: "#6d28d9",
                background: "#f4efff",
                border: "1px solid #e5dafe",
                padding: "4px 8px",
                borderRadius: 999,
              }}
            >
              NO WATERMARK
            </span>
          </div>
        </header>

        {/* MAIN TOOL */}

        <section style={card}>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                display: "inline-block",
                padding: "5px 9px",
                borderRadius: 999,
                background: "#fff0f7",
                border: "1px solid #f6d5e7",
                color: pink,
                fontSize: 9.5,
                fontWeight: 950,
              }}
            >
              JPG • JPEG • PNG • WEBP
            </div>

            <h1
              className="heroTitle"
              style={{
                fontSize: 25,
                lineHeight: 1.15,
                margin: "9px 0 5px",
                fontWeight: 950,
                letterSpacing: -0.8,
              }}
            >
              JPG to PDF Converter Online
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: 11.5,
                lineHeight: 1.6,
                color: "#706b77",
              }}
            >
              Convert JPG to PDF free, combine up to 50 images,
              and create a clean PDF without a watermark.
            </p>
          </div>

          {/* UPLOAD */}

          <div
            onClick={() =>
              !busy && fileRef.current?.click()
            }
            onDragOver={(e) =>
              e.preventDefault()
            }
            onDrop={(e) => {
              e.preventDefault();
              handleFiles(e.dataTransfer.files);
            }}
            style={{
              marginTop: 14,
              border: `1.5px dashed ${pink}`,
              borderRadius: 14,
              padding: "13px 10px",
              textAlign: "center",
              background: "#fff8fc",
              cursor: busy
                ? "not-allowed"
                : "pointer",
            }}
          >
            <div
              style={{
                fontSize: 23,
                lineHeight: 1,
              }}
            >
              📁
            </div>

            <div
              style={{
                marginTop: 5,
                fontSize: 12.5,
                fontWeight: 850,
              }}
            >
              Select or drag images here
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/*"
              multiple
              hidden
              onChange={async (e) => {
                await handleFiles(
                  e.target.files!
                );
                e.target.value = "";
              }}
            />

            <button
              type="button"
              disabled={busy}
              onClick={(e) => {
                e.stopPropagation();
                fileRef.current?.click();
              }}
              style={{
                marginTop: 8,
                border: "none",
                background: pink,
                color: "#ffffff",
                fontWeight: 900,
                padding: "8px 17px",
                borderRadius: 9,
                fontSize: 11.5,
              }}
            >
              Choose Images
            </button>

            <div
              style={{
                marginTop: 6,
                color: "#8a8490",
                fontSize: 9.5,
                fontWeight: 700,
              }}
            >
              Up to 50 images • Browser processing
            </div>
          </div>

          {/* IMAGE COUNT */}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 13,
              fontSize: 11.5,
            }}
          >
            <b>Your Images</b>

            <span
              style={{
                color: pink,
                fontWeight: 850,
              }}
            >
              {images.length} / 50
            </span>
          </div>

          {/* IMAGE GRID */}

          {images.length > 0 ? (
            <div
              className="imageGrid"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(3,1fr)",
                gap: 8,
                marginTop: 8,
              }}
            >
              {images.map((item, index) => (
                <div
                  key={index}
                  style={{
                    position: "relative",
                    height: 95,
                    overflow: "hidden",
                    borderRadius: 9,
                    border:
                      "1px solid #e7e4ea",
                    background: "#f6f5f7",
                  }}
                >
                  <img
                    src={item.url}
                    alt={`Selected image ${index + 1}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />

                  <span
                    style={{
                      position: "absolute",
                      top: 4,
                      left: 4,
                      background:
                        "rgba(0,0,0,.62)",
                      color: "#fff",
                      borderRadius: 5,
                      padding: "2px 5px",
                      fontSize: 9,
                      fontWeight: 800,
                    }}
                  >
                    {index + 1}
                  </span>

                  <button
                    onClick={() =>
                      removeImage(index)
                    }
                    style={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      border: "none",
                      background: "#ef4444",
                      color: "#fff",
                      fontWeight: 900,
                      lineHeight: 1,
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: "center",
                color: "#aaa5ae",
                fontSize: 10.5,
                padding: "10px 0 2px",
              }}
            >
              Selected images will appear here.
            </div>
          )}

          {/* PAGE SIZE */}

          <div style={{ marginTop: 13 }}>
            <label
              style={{
                display: "block",
                fontSize: 11,
                fontWeight: 900,
                marginBottom: 5,
              }}
            >
              PDF Page Size
            </label>

            <select
              value={size}
              onChange={(e) =>
                setSize(e.target.value)
              }
              style={{
                width: "100%",
                height: 40,
                border: "1px solid #ddd9e5",
                borderRadius: 9,
                padding: "0 10px",
                fontSize: 11.5,
                fontWeight: 750,
                outline: "none",
              }}
            >
              <option value="a4">
                A4 — Recommended for printing
              </option>

              <option value="letter">
                US Letter — Standard US size
              </option>

              <option value="fit">
                Fit Image — Original ratio, no margin
              </option>
            </select>

            <div
              style={{
                marginTop: 4,
                fontSize: 9.5,
                color: "#89838e",
              }}
            >
              Selected:{" "}
              <b style={{ color: purple }}>
                {size === "a4"
                  ? "A4"
                  : size === "letter"
                  ? "US Letter"
                  : "Fit Image"}
              </b>
            </div>
          </div>

          {/* ACTIONS */}

          <div
            className="actionGrid"
            style={{
              display: "grid",
              gridTemplateColumns:
                "1fr 1fr",
              gap: 8,
              marginTop: 13,
            }}
          >
            <button
              onClick={convertPDF}
              disabled={busy}
              style={{
                height: 42,
                border:
                  `1.5px solid ${pink}`,
                background: "#fff",
                color: pink,
                borderRadius: 9,
                fontSize: 11.5,
                fontWeight: 900,
              }}
            >
              {busy
                ? "Converting..."
                : "Preview PDF"}
            </button>

            <button
              onClick={downloadPDF}
              disabled={!pdfBlob}
              style={{
                height: 42,
                border: "none",
                background:
                  pdfBlob
                    ? purple
                    : "#d8d4dc",
                color: "#fff",
                borderRadius: 9,
                fontSize: 11.5,
                fontWeight: 900,
                opacity:
                  pdfBlob ? 1 : 0.7,
              }}
            >
              Download PDF
            </button>
          </div>

          <button
            onClick={clearAll}
            disabled={busy}
            style={{
              width: "100%",
              height: 36,
              marginTop: 7,
              border: "1px solid #e5e1e8",
              background: "#faf9fb",
              color: "#625c67",
              borderRadius: 9,
              fontSize: 10.5,
              fontWeight: 800,
            }}
          >
            Clear All
          </button>

          {/* STATUS */}

          {status && (
            <div
              style={{
                textAlign: "center",
                marginTop: 9,
                color: purple,
                fontSize: 10.5,
                fontWeight: 800,
              }}
            >
              {status}
            </div>
          )}

          {/* PREVIEW */}

          {pdfUrl && (
            <div
              style={{
                marginTop: 13,
                border:
                  "1px solid #e4e1e7",
                borderRadius: 11,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 9px",
                  background: "#faf9fb",
                  borderBottom:
                    "1px solid #e7e4e9",
                }}
              >
                <b
                  style={{
                    fontSize: 10,
                  }}
                >
                  PDF Preview
                </b>

                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: pink,
                    fontSize: 9.5,
                    fontWeight: 900,
                    textDecoration:
                      "none",
                  }}
                >
                  Open Full ↗
                </a>
              </div>

              <object
                data={pdfUrl}
                type="application/pdf"
                width="100%"
                height="360"
                style={{
                  display: "block",
                  background: "#fff",
                }}
              >
                <iframe
                  src={pdfUrl}
                  title="PDF Preview"
                  style={{
                    width: "100%",
                    height: 360,
                    border: "none",
                  }}
                />
              </object>

              <div
                style={{
                  padding: "7px 9px",
                  textAlign: "center",
                  fontSize: 9.5,
                  color: "#85808a",
                }}
              >
                Preview not available?
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: pink,
                    fontWeight: 850,
                    marginLeft: 3,
                  }}
                >
                  Open PDF
                </a>
              </div>
            </div>
          )}

          <div
            style={{
              textAlign: "center",
              marginTop: 11,
              color: "#9a959e",
              fontSize: 9.5,
            }}
          >
            Browser-based processing • No watermark • No registration
          </div>
        </section>

        {/* SEO INTRO */}

        <section
          style={{
            ...card,
            marginTop: 12,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 950,
            }}
          >
            JPG to PDF Converter Online
          </h2>

          <p
            style={{
              margin: "8px 0 0",
              color: "#706b77",
              fontSize: 10.5,
              lineHeight: 1.75,
            }}
          >
            Convert JPG to PDF online with NEXORA's free image
            to PDF converter. You can turn JPG, JPEG, PNG and
            WEBP images into a single PDF file directly from your
            browser. Add up to 50 images, arrange them in the
            order you want, choose A4, US Letter or Fit Image,
            preview the result and download your PDF.
          </p>

          <p
            style={{
              margin: "8px 0 0",
              color: "#706b77",
              fontSize: 10.5,
              lineHeight: 1.75,
            }}
          >
            This tool is useful when you need to convert photos
            to PDF, combine multiple pictures into one PDF,
            create a printable document from images, or turn
            JPG files into a PDF without installing desktop
            software.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "1fr 1fr",
              gap: 7,
              marginTop: 10,
            }}
          >
            {[
              [
                "JPG to PDF",
                "Convert JPG and JPEG photos into PDF.",
              ],
              [
                "Images to PDF",
                "Combine multiple images into one file.",
              ],
              [
                "50 Images",
                "Add up to 50 supported images.",
              ],
              [
                "No Watermark",
                "Clean PDF output without an intentional NEXORA watermark.",
              ],
            ].map(([title, text]) => (
              <div
                key={title}
                style={{
                  padding: 9,
                  borderRadius: 9,
                  background:
                    "#faf9fc",
                  border:
                    "1px solid #eeeaf1",
                }}
              >
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 900,
                    color: pink,
                  }}
                >
                  {title}
                </div>

                <div
                  style={{
                    marginTop: 2,
                    fontSize: 9.5,
                    color: "#85808a",
                    lineHeight: 1.5,
                  }}
                >
                  {text}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SEARCH INTENT / USE CASES */}

        <section
          style={{
            ...card,
            marginTop: 12,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 950,
            }}
          >
            What Can You Convert to PDF?
          </h2>

          <p
            style={{
              margin: "7px 0 0",
              color: "#706b77",
              fontSize: 10.5,
              lineHeight: 1.7,
            }}
          >
            The converter supports common image-to-PDF tasks
            without requiring an account or desktop application.
          </p>

          <ul
            style={{
              margin:
                "8px 0 0",
              paddingLeft: 19,
              color: "#625c67",
              fontSize: 10.5,
              lineHeight: 1.85,
            }}
          >
            <li>Convert JPG to PDF online.</li>
            <li>Convert JPEG to PDF.</li>
            <li>Convert PNG to PDF.</li>
            <li>Convert WEBP images to PDF.</li>
            <li>Convert photos to PDF.</li>
            <li>Convert multiple JPG images to one PDF.</li>
            <li>Combine pictures into a single PDF.</li>
            <li>Create a PDF from scanned images.</li>
            <li>Create a printable PDF from photos.</li>
            <li>Make a PDF from multiple image files.</li>
          </ul>
        </section>

        {/* ABOUT */}

        <section
          style={{
            ...card,
            marginTop: 12,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 950,
            }}
          >
            JPG to PDF Converter Features
          </h2>

          <p
            style={{
              margin: "7px 0 0",
              color: "#706b77",
              fontSize: 10.5,
              lineHeight: 1.7,
            }}
          >
            NEXORA's JPG to PDF converter is designed for
            straightforward image-to-PDF conversion on phones,
            tablets and desktop browsers.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "1fr 1fr",
              gap: 7,
              marginTop: 10,
            }}
          >
            {[
              [
                "Up to 50 Images",
                "Combine multiple supported images into one PDF.",
              ],
              [
                "A4 PDF",
                "Create a standard A4 document for printing.",
              ],
              [
                "US Letter",
                "Use the common US Letter page format.",
              ],
              [
                "Fit Image",
                "Preserve the image ratio with a custom page size.",
              ],
              [
                "Preview PDF",
                "Check the generated PDF before saving it.",
              ],
              [
                "Browser Processing",
                "Images are processed in the browser for this conversion.",
              ],
              [
                "No Registration",
                "Use the converter without creating an account.",
              ],
              [
                "No Intentional Watermark",
                "The generated PDF does not intentionally include a NEXORA watermark.",
              ],
            ].map(([title, text]) => (
              <div
                key={title}
                style={{
                  padding: 9,
                  borderRadius: 9,
                  background:
                    "#faf9fc",
                  border:
                    "1px solid #eeeaf1",
                }}
              >
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 900,
                    color: purple,
                  }}
                >
                  {title}
                </div>

                <div
                  style={{
                    marginTop: 2,
                    fontSize: 9.5,
                    color: "#85808a",
                    lineHeight: 1.5,
                  }}
                >
                  {text}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HOW TO */}

        <section
          style={{
            ...card,
            marginTop: 12,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 950,
            }}
          >
            How to Convert JPG to PDF Online
          </h2>

          <ol
            style={{
              margin:
                "8px 0 0",
              paddingLeft: 19,
              color: "#625c67",
              fontSize: 10.5,
              lineHeight: 1.85,
            }}
          >
            <li>
              Tap <b>Choose Images</b> or drag your JPG,
              JPEG, PNG or WEBP files into the upload area.
            </li>

            <li>
              Add multiple images if you want them in the
              same PDF.
            </li>

            <li>
              Choose <b>A4</b>, <b>US Letter</b> or{" "}
              <b>Fit Image</b>.
            </li>

            <li>
              Select <b>Preview PDF</b> to create the PDF.
            </li>

            <li>
              Check the preview and select{" "}
              <b>Download PDF</b>.
            </li>
          </ol>

          <p
            style={{
              margin: "9px 0 0",
              color: "#706b77",
              fontSize: 10.5,
              lineHeight: 1.7,
            }}
          >
            The image order is used as the page order in the
            generated PDF. Each selected image becomes a page
            in the final document.
          </p>
        </section>

        {/* JPG TO PDF FOR DIFFERENT NEEDS */}

        <section
          style={{
            ...card,
            marginTop: 12,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 950,
            }}
          >
            Convert Photos and Images to PDF
          </h2>

          <p
            style={{
              margin: "7px 0 0",
              color: "#706b77",
              fontSize: 10.5,
              lineHeight: 1.75,
            }}
          >
            You can use the same converter for different
            image-to-PDF requirements. For example, multiple
            photos can be combined into one PDF, scanned images
            can be collected into a document, and JPG files can
            be converted into a format that is easier to print
            or share.
          </p>

          <div
            style={{
              marginTop: 10,
              display: "grid",
              gap: 7,
            }}
          >
            {[
              [
                "JPG to PDF for printing",
                "Choose A4 or US Letter when you need a standard document page.",
              ],
              [
                "Multiple JPG to one PDF",
                "Select several images and create one PDF instead of separate files.",
              ],
              [
                "Photo to PDF",
                "Turn photos from your phone into a single shareable PDF.",
              ],
              [
                "Image to PDF for documents",
                "Combine scanned or photographed pages into one PDF file.",
              ],
            ].map(([title, text]) => (
              <div
                key={title}
                style={{
                  padding: 10,
                  borderRadius: 9,
                  background:
                    "#faf9fc",
                  border:
                    "1px solid #eeeaf1",
                }}
              >
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 900,
                    color: "#28232d",
                  }}
                >
                  {title}
                </div>

                <div
                  style={{
                    marginTop: 3,
                    fontSize: 9.5,
                    color: "#85808a",
                    lineHeight: 1.55,
                  }}
                >
                  {text}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* JPG PDF DIFFERENCE */}

        <section
          style={{
            ...card,
            marginTop: 12,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 950,
            }}
          >
            JPG vs PDF: Why Convert an Image to PDF?
          </h2>

          <p
            style={{
              margin: "7px 0 0",
              color: "#706b77",
              fontSize: 10.5,
              lineHeight: 1.75,
            }}
          >
            JPG is an image format, while PDF is a document
            format that can contain one or many pages. Converting
            several JPG images to PDF can make it easier to keep
            related pages together, print them as a document, or
            share them as one file.
          </p>

          <p
            style={{
              margin: "8px 0 0",
              color: "#706b77",
              fontSize: 10.5,
              lineHeight: 1.75,
            }}
          >
            If you have several photos or scanned pages, putting
            them into one PDF can also reduce the need to send
            many separate image files.
          </p>
        </section>

        {/* PAGE SIZE */}

        <section
          style={{
            ...card,
            marginTop: 12,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 950,
            }}
          >
            A4, US Letter or Fit Image PDF
          </h2>

          <div
            style={{
              marginTop: 9,
              overflowX: "auto",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse:
                  "collapse",
                fontSize: 10,
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: "left",
                      padding: 8,
                      border:
                        "1px solid #eeeaf1",
                      background:
                        "#faf9fc",
                    }}
                  >
                    Option
                  </th>

                  <th
                    style={{
                      textAlign: "left",
                      padding: 8,
                      border:
                        "1px solid #eeeaf1",
                      background:
                        "#faf9fc",
                    }}
                  >
                    Best for
                  </th>
                </tr>
              </thead>

              <tbody>
                {[
                  [
                    "A4",
                    "Documents, printing, applications and general PDF use",
                  ],
                  [
                    "US Letter",
                    "US documents and workflows that use Letter paper",
                  ],
                  [
                    "Fit Image",
                    "Keeping the image ratio with a page sized to the image",
                  ],
                ].map(([option, use]) => (
                  <tr key={option}>
                    <td
                      style={{
                        padding: 8,
                        border:
                          "1px solid #eeeaf1",
                        fontWeight: 900,
                        whiteSpace:
                          "nowrap",
                      }}
                    >
                      {option}
                    </td>

                    <td
                      style={{
                        padding: 8,
                        border:
                          "1px solid #eeeaf1",
                        color:
                          "#706b77",
                      }}
                    >
                      {use}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}

        <section
          style={{
            ...card,
            marginTop: 12,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 950,
            }}
          >
            JPG to PDF Frequently Asked Questions
          </h2>

          <div style={{ marginTop: 9 }}>
            {[
              [
                "How do I convert JPG to PDF?",
                "Select your JPG or other supported image files, choose A4, US Letter or Fit Image, select Preview PDF, and then download the generated PDF.",
              ],
              [
                "Can I convert JPG to PDF online for free?",
                "Yes. NEXORA's JPG to PDF converter is available to use for free without registration.",
              ],
              [
                "Can I convert multiple JPG images into one PDF?",
                "Yes. You can select up to 50 supported images and combine them into a single PDF. Each selected image becomes a page.",
              ],
              [
                "Can I convert photos to PDF?",
                "Yes. Upload your photos as supported image files and combine them into one PDF.",
              ],
              [
                "Can I convert PNG to PDF?",
                "Yes. PNG images are supported and can be included in the generated PDF.",
              ],
              [
                "Can I convert WEBP to PDF?",
                "Yes. WEBP images are supported by the converter and can be added to the PDF.",
              ],
              [
                "Can I convert JPEG to PDF?",
                "Yes. JPEG and JPG files are supported.",
              ],
              [
                "Can I make a PDF from multiple pictures?",
                "Yes. Select multiple supported pictures and the converter will place them into one PDF in the selected order.",
              ],
              [
                "How many images can I convert at once?",
                "You can add up to 50 images to one PDF.",
              ],
              [
                "Can I create an A4 PDF from JPG images?",
                "Yes. Select A4 as the PDF page size before creating the PDF.",
              ],
              [
                "Can I create a US Letter PDF?",
                "Yes. Select US Letter from the PDF Page Size menu.",
              ],
              [
                "What is Fit Image mode?",
                "Fit Image creates a page based on the image dimensions and preserves the image ratio without the standard A4 or Letter page margins.",
              ],
              [
                "Does JPG to PDF reduce image quality?",
                "The converter prepares images for PDF creation and uses JPEG compression during processing. The resulting PDF is designed for practical sharing and printing rather than preserving every original image byte.",
              ],
              [
                "Does the PDF have a watermark?",
                "No intentional NEXORA watermark is added to the generated PDF.",
              ],
              [
                "Do I need to install software?",
                "No. The converter works in a modern web browser, so you can use it without installing a desktop PDF converter.",
              ],
              [
                "Can I use the JPG to PDF converter on iPhone?",
                "Yes. The tool is designed to work in modern mobile browsers, including supported browsers on iPhone and Android devices.",
              ],
              [
                "Can I use this tool on Android?",
                "Yes. You can use the converter from a supported Android mobile browser.",
              ],
              [
                "Is registration required?",
                "No. The converter does not require an account or registration to create a PDF.",
              ],
              [
                "Are my images processed in the browser?",
                "Yes. The image preparation and PDF creation are performed in the browser for this tool. The tool does not require uploading your images to NEXORA's own server for the conversion.",
              ],
            ].map(([question, answer]) => (
              <details
                key={question}
                style={{
                  padding:
                    "8px 0",
                  borderBottom:
                    "1px solid #eeeaf0",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    fontSize: 10.5,
                    fontWeight: 900,
                    color: "#28232d",
                  }}
                >
                  {question}
                </summary>

                <p
                  style={{
                    margin:
                      "6px 0 1px",
                    fontSize: 10,
                    lineHeight: 1.65,
                    color: "#77717c",
                  }}
                >
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* RELATED */}

        <section
          style={{
            ...card,
            marginTop: 12,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 950,
            }}
          >
            Related PDF & Image Tools
          </h2>

          <p
            style={{
              margin: "7px 0 0",
              color: "#706b77",
              fontSize: 10.5,
              lineHeight: 1.6,
            }}
          >
            Explore other NEXORA tools for working with images
            and PDF files.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              marginTop: 9,
            }}
          >
            <a
              href="/pdf-to-jpg"
              style={{
                textDecoration: "none",
                color: pink,
                background: "#fff0f7",
                border:
                  "1px solid #f5d7e7",
                borderRadius: 8,
                padding:
                  "7px 9px",
                fontSize: 9.5,
                fontWeight: 900,
              }}
            >
              PDF to JPG
            </a>

            <a
              href="/compress-image"
              style={{
                textDecoration: "none",
                color: purple,
                background: "#f4efff",
                border:
                  "1px solid #e5dcfb",
                borderRadius: 8,
                padding:
                  "7px 9px",
                fontSize: 9.5,
                fontWeight: 900,
              }}
            >
              Compress Image
            </a>

            <a
              href="/"
              style={{
                textDecoration: "none",
                color: "#625c67",
                background: "#f7f6f8",
                border:
                  "1px solid #e5e2e8",
                borderRadius: 8,
                padding:
                  "7px 9px",
                fontSize: 9.5,
                fontWeight: 900,
              }}
            >
              All NEXORA Tools
            </a>
          </div>
        </section>

        {/* SEO FOOTNOTE */}

        <div
          style={{
            textAlign: "center",
            marginTop: 15,
            padding: "0 8px",
            color: "#9a959e",
            fontSize: 9.5,
            lineHeight: 1.6,
          }}
        >
          Free JPG to PDF converter • JPG, JPEG, PNG and WEBP
          support • Up to 50 images • A4, US Letter and Fit Image
          • Browser-based processing
        </div>
      </div>
    </div>
  );
}
