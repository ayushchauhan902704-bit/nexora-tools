"use client";

import { useRef, useState } from "react";

const MAX_FILE_SIZE = 30 * 1024 * 1024;
const MAX_PIXELS = 40000000;
const MIN_DPI = 10;
const MAX_DPI = 1200;
const TOOL_URL = "https://thenexoratools.com/image-dpi-changer";
const HEIC_SCRIPT =
  "https://cdnjs.cloudflare.com/ajax/libs/heic2any/0.0.4/heic2any.min.js";

function formatBytes(b: number) {
  if (b < 1024) return b + " bytes";
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + " KB";
  return (b / (1024 * 1024)).toFixed(2) + " MB";
}

function trackEvent(
  name: string,
  params: Record<string, any> = {}
) {
  if (
    typeof window !== "undefined" &&
    (window as any).gtag
  ) {
    (window as any).gtag("event", name, params);
  }
}

function crc32(bytes: Uint8Array) {
  let crc = 0xffffffff;

  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];

    for (let j = 0; j < 8; j++) {
      crc =
        (crc >>> 1) ^
        (0xedb88320 & -(crc & 1));
    }
  }

  return (crc ^ 0xffffffff) >>> 0;
}

function writeU32(
  b: Uint8Array,
  o: number,
  v: number
) {
  b[o] = (v >>> 24) & 255;
  b[o + 1] = (v >>> 16) & 255;
  b[o + 2] = (v >>> 8) & 255;
  b[o + 3] = v & 255;
}

function readU32(
  b: Uint8Array,
  o: number
) {
  return (
    b[o] * 16777216 +
    (b[o + 1] << 16) +
    (b[o + 2] << 8) +
    b[o + 3]
  );
}

function makePhys(dpi: number) {
  const ppm = Math.round(dpi / 0.0254);

  const c = new Uint8Array(21);

  writeU32(c, 0, 9);

  c.set(
    [112, 72, 89, 115],
    4
  );

  writeU32(c, 8, ppm);
  writeU32(c, 12, ppm);

  c[16] = 1;

  writeU32(
    c,
    17,
    crc32(c.subarray(4, 17))
  );

  return c;
}

function updateJpeg(
  buffer: ArrayBuffer,
  dpi: number
) {
  const src = new Uint8Array(buffer);

  if (
    src.length < 4 ||
    src[0] !== 255 ||
    src[1] !== 216
  ) {
    throw new Error("Invalid JPEG file.");
  }

  const density = Math.min(
    65535,
    Math.max(1, Math.round(dpi))
  );

  let pos = 2;

  while (
    pos + 4 <= src.length &&
    src[pos] === 255
  ) {
    const marker = src[pos + 1];

    if (
      marker === 218 ||
      marker === 217
    ) {
      break;
    }

    const len =
      (src[pos + 2] << 8) |
      src[pos + 3];

    if (
      len < 2 ||
      pos + 2 + len > src.length
    ) {
      throw new Error(
        "Invalid JPEG metadata."
      );
    }

    const isJfif =
      marker === 224 &&
      len >= 16 &&
      src[pos + 4] === 74 &&
      src[pos + 5] === 70 &&
      src[pos + 6] === 73 &&
      src[pos + 7] === 70 &&
      src[pos + 8] === 0;

    if (isJfif) {
      const out = src.slice();

      out[pos + 11] = 1;

      out[pos + 12] =
        density >> 8;

      out[pos + 13] =
        density & 255;

      out[pos + 14] =
        density >> 8;

      out[pos + 15] =
        density & 255;

      return out;
    }

    pos += 2 + len;
  }

  const jfif = new Uint8Array([
    255,
    224,
    0,
    16,
    74,
    70,
    73,
    70,
    0,
    1,
    1,
    1,
    density >> 8,
    density & 255,
    density >> 8,
    density & 255,
    0,
    0,
  ]);

  const res = new Uint8Array(
    src.length + jfif.length
  );

  res.set(
    src.subarray(0, 2),
    0
  );

  res.set(jfif, 2);

  res.set(
    src.subarray(2),
    2 + jfif.length
  );

  return res;
}

function updatePng(
  buffer: ArrayBuffer,
  dpi: number
) {
  const src = new Uint8Array(buffer);

  const sig = Array.from(
    "\x89PNG\r\n\x1a\n",
    (c) => c.charCodeAt(0)
  );

  if (
    src.length < 33 ||
    !sig.every(
      (v, i) => src[i] === v
    )
  ) {
    throw new Error("Invalid PNG file.");
  }

  const parts: Uint8Array[] = [
    src.subarray(0, 8),
  ];

  let pos = 8;
  let inserted = false;
  let foundH = false;
  let foundE = false;

  while (
    pos + 12 <= src.length
  ) {
    const len = readU32(
      src,
      pos
    );

    if (
      len >
      src.length - pos - 12
    ) {
      throw new Error(
        "PNG file is damaged."
      );
    }

    const type =
      String.fromCharCode(
        src[pos + 4],
        src[pos + 5],
        src[pos + 6],
        src[pos + 7]
      );

    const end =
      pos + 12 + len;

    if (type === "IHDR") {
      if (foundH) {
        throw new Error(
          "Invalid PNG structure."
        );
      }

      parts.push(
        src.subarray(
          pos,
          end
        )
      );

      foundH = true;

      if (!inserted) {
        parts.push(
          makePhys(dpi)
        );

        inserted = true;
      }
    } else if (
      type !== "pHYs"
    ) {
      parts.push(
        src.subarray(
          pos,
          end
        )
      );
    }

    pos = end;

    if (type === "IEND") {
      foundE = true;
      break;
    }
  }

  if (
    !foundH ||
    !inserted ||
    !foundE
  ) {
    throw new Error(
      "The PNG file could not be processed."
    );
  }

  if (pos < src.length) {
    parts.push(
      src.subarray(pos)
    );
  }

  const total =
    parts.reduce(
      (sum, part) =>
        sum + part.length,
      0
    );

  const res = new Uint8Array(
    total
  );

  let off = 0;

  for (const part of parts) {
    res.set(part, off);
    off += part.length;
  }

  return res;
}

export default function DpiChangerClient() {
  const [file, setFile] =
    useState<File | null>(null);

  const [preview, setPreview] =
    useState("");

  const [meta, setMeta] =
    useState("");

  const [dpi, setDpi] =
    useState(300);

  const [customDpi, setCustomDpi] =
    useState("300");

  const [status, setStatus] =
    useState("");

  const [isSuccess, setIsSuccess] =
    useState(false);

  const [ready, setReady] =
    useState(false);

  const [processing, setProcessing] =
    useState(false);

  const [progress, setProgress] =
    useState(0);

  const [blob, setBlob] =
    useState<Blob | null>(null);

  const [format, setFormat] =
    useState("");

  const [w, setW] =
    useState(0);

  const [h, setH] =
    useState(0);

  const inputRef =
    useRef<HTMLInputElement>(null);

  const previewUrlRef =
    useRef<string>("");

  const loadScript = (
    src: string
  ) =>
    new Promise<void>(
      (resolve, reject) => {
        if (
          (window as any)
            .heic2any
        ) {
          resolve();
          return;
        }

        const existing =
          document.querySelector(
            'script[data-heic="true"]'
          );

        if (existing) {
          existing.addEventListener(
            "load",
            () => resolve(),
            { once: true }
          );

          existing.addEventListener(
            "error",
            () =>
              reject(
                new Error(
                  "The HEIC converter could not be loaded."
                )
              ),
            { once: true }
          );

          return;
        }

        const script =
          document.createElement(
            "script"
          );

        script.src = src;
        script.async = true;
        script.dataset.heic = "true";

        script.onload =
          () => resolve();

        script.onerror =
          () =>
            reject(
              new Error(
                "The HEIC converter could not be loaded."
              )
            );

        document.head.appendChild(
          script
        );
      }
    );

  const getType = (f: File) => {
    const name =
      f.name.toLowerCase();

    const type =
      f.type.toLowerCase();

    if (
      type === "image/png" ||
      name.endsWith(".png")
    ) {
      return "png";
    }

    if (
      type === "image/jpeg" ||
      name.endsWith(".jpg") ||
      name.endsWith(".jpeg")
    ) {
      return "jpeg";
    }

    if (
      type.includes("heic") ||
      type.includes("heif") ||
      name.endsWith(".heic") ||
      name.endsWith(".heif")
    ) {
      return "heic";
    }

    return "unsupported";
  };

  const clearPreview = () => {
    if (
      previewUrlRef.current
    ) {
      URL.revokeObjectURL(
        previewUrlRef.current
      );

      previewUrlRef.current =
        "";
    }
  };

  const normalizeDpi = (
    value: string
  ) => {
    const parsed =
      Number.parseInt(
        value,
        10
      );

    if (
      !Number.isFinite(parsed)
    ) {
      return null;
    }

    return Math.min(
      MAX_DPI,
      Math.max(
        MIN_DPI,
        parsed
      )
    );
  };

  const handleDpiChange = (
    value: string
  ) => {
    setCustomDpi(value);

    if (value === "") {
      return;
    }

    const normalized =
      normalizeDpi(value);

    if (
      normalized !== null
    ) {
      setDpi(normalized);
    }
  };

  const handleDpiBlur = () => {
    const normalized =
      normalizeDpi(customDpi);

    if (
      normalized === null
    ) {
      setCustomDpi(
        String(dpi)
      );
      return;
    }

    setDpi(normalized);
    setCustomDpi(
      String(normalized)
    );
  };

  const onFile = async (
    f: File | undefined
  ) => {
    if (
      !f ||
      processing
    ) {
      return;
    }

    clearPreview();

    setStatus("");
    setReady(false);
    setPreview("");
    setMeta("");
    setProcessing(true);
    setProgress(10);

    trackEvent(
      "dpi_tool_started",
      {
        file_type:
          f.type ||
          "unknown",
        file_size_mb:
          Number(
            (
              f.size /
              (1024 * 1024)
            ).toFixed(2)
          ),
      }
    );

    try {
      if (
        f.size >
        MAX_FILE_SIZE
      ) {
        throw new Error(
          "Please select an image smaller than 30 MB."
        );
      }

      if (f.size === 0) {
        throw new Error(
          "The selected file is empty."
        );
      }

      const type =
        getType(f);

      if (
        type ===
        "unsupported"
      ) {
        throw new Error(
          "Only JPG, PNG, or HEIC files are supported."
        );
      }

      let working: Blob = f;
      let fmt = type;

      if (
        type === "heic"
      ) {
        setStatus(
          "Converting the HEIC image to JPG..."
        );

        setProgress(30);

        await loadScript(
          HEIC_SCRIPT
        );

        const converted =
          await (
            window as any
          ).heic2any({
            blob: f,
            toType:
              "image/jpeg",
            quality: 0.92,
          });

        const b =
          Array.isArray(
            converted
          )
            ? converted[0]
            : converted;

        if (
          !(b instanceof Blob) ||
          b.size === 0
        ) {
          throw new Error(
            "The HEIC image could not be converted."
          );
        }

        working = b;
        fmt = "jpeg";
      }

      const url =
        URL.createObjectURL(
          working
        );

      const img =
        new Image();

      await new Promise<void>(
        (
          resolve,
          reject
        ) => {
          img.onload =
            () => {
              URL.revokeObjectURL(
                url
              );

              resolve();
            };

          img.onerror =
            () => {
              URL.revokeObjectURL(
                url
              );

              reject(
                new Error(
                  "Your browser could not read this image."
                )
              );
            };

          img.src = url;
        }
      );

      const iw =
        img.naturalWidth;

      const ih =
        img.naturalHeight;

      if (
        !iw ||
        !ih
      ) {
        throw new Error(
          "The image dimensions could not be detected."
        );
      }

      if (
        iw * ih >
        MAX_PIXELS
      ) {
        throw new Error(
          "This image is too large. Please choose a smaller image."
        );
      }

      const previewUrl =
        URL.createObjectURL(
          working
        );

      previewUrlRef.current =
        previewUrl;

      setFile(f);
      setBlob(working);
      setFormat(fmt);
      setW(iw);
      setH(ih);
      setPreview(
        previewUrl
      );

      setMeta(
        `${iw} × ${ih} pixels • ${formatBytes(
          f.size
        )}${
          type === "heic"
            ? " • Converted to JPG"
            : ""
        }`
      );

      setReady(true);
      setProgress(100);

      setStatus(
        "Your image is ready. Select a DPI value and click Download."
      );

      setIsSuccess(true);

      trackEvent(
        "dpi_image_loaded",
        {
          image_format:
            fmt,
          width: iw,
          height: ih,
        }
      );
    } catch (e: any) {
      const message =
        e?.message ||
        "The image could not be loaded.";

      setStatus(message);
      setIsSuccess(false);
      setReady(false);
      setProgress(0);

      trackEvent(
        "dpi_tool_error",
        {
          error_message:
            message,
        }
      );
    } finally {
      setProcessing(false);

      if (
        inputRef.current
      ) {
        inputRef.current.value =
          "";
      }
    }
  };

  const download = async () => {
    if (
      !ready ||
      !blob
    ) {
      setStatus(
        "Please upload an image first."
      );

      setIsSuccess(false);
      return;
    }

    const normalized =
      normalizeDpi(
        customDpi
      );

    if (
      normalized === null ||
      !Number.isInteger(
        normalized
      )
    ) {
      setStatus(
        "Please enter a whole number between 10 and 1200 DPI."
      );

      setIsSuccess(false);
      return;
    }

    setDpi(normalized);
    setCustomDpi(
      String(normalized)
    );

    setStatus("");
    setProcessing(true);
    setProgress(20);

    trackEvent(
      "dpi_processing_started",
      {
        dpi: normalized,
        image_format:
          format,
      }
    );

    try {
      const buffer =
        await blob.arrayBuffer();

      setProgress(60);

      let result: Uint8Array;
      let mime: string;
      let ext: string;

      if (
        format === "png"
      ) {
        result =
          updatePng(
            buffer,
            normalized
          );

        mime =
          "image/png";

        ext = "png";
      } else {
        result =
          updateJpeg(
            buffer,
            normalized
          );

        mime =
          "image/jpeg";

        ext = "jpg";
      }

      setProgress(90);

      /*
       * Convert the Uint8Array into a standalone ArrayBuffer.
       * This avoids the strict TypeScript BlobPart error
       * caused by Uint8Array<ArrayBufferLike>.
       */
      const resultBuffer =
        new ArrayBuffer(
          result.byteLength
        );

      new Uint8Array(
        resultBuffer
      ).set(result);

      const finalBlob =
        new Blob(
          [resultBuffer],
          {
            type: mime,
          }
        );

      const url =
        URL.createObjectURL(
          finalBlob
        );

      const base =
        (
          file?.name ||
          "image"
        )
          .replace(
            /\.[^.]+$/,
            ""
          )
          .replace(
            /[^\w-]+/g,
            "-"
          )
          .replace(
            /^-+|-+$/g,
            ""
          ) ||
        "image";

      const anchor =
        document.createElement(
          "a"
        );

      anchor.href =
        url;

      anchor.download =
        `${base}-${normalized}dpi.${ext}`;

      anchor.style.display =
        "none";

      document.body.appendChild(
        anchor
      );

      anchor.click();

      anchor.remove();

      setTimeout(
        () =>
          URL.revokeObjectURL(
            url
          ),
        60000
      );

      setProgress(100);

      setStatus(
        `Done! Your ${normalized} DPI image is ready.`
      );

      setIsSuccess(true);

      trackEvent(
        "dpi_image_download",
        {
          event_category:
            "Image Tools",
          event_label:
            `${normalized} DPI`,
          image_format:
            format,
          dpi: normalized,
        }
      );
    } catch (e: any) {
      const message =
        e?.message ||
        "The image could not be created.";

      setStatus(message);
      setIsSuccess(false);
      setProgress(0);

      trackEvent(
        "dpi_tool_error",
        {
          error_message:
            message,
          stage:
            "download",
        }
      );
    } finally {
      setProcessing(false);
    }
  };

  const clearAll = () => {
    clearPreview();

    setFile(null);
    setPreview("");
    setMeta("");
    setBlob(null);
    setFormat("");
    setW(0);
    setH(0);
    setStatus("");
    setCustomDpi("300");
    setDpi(300);
    setReady(false);
    setProgress(0);
    setProcessing(false);

    trackEvent(
      "dpi_tool_reset"
    );
  };

  const setQuickDpi = (
    value: number
  ) => {
    setDpi(value);
    setCustomDpi(
      String(value)
    );

    trackEvent(
      "dpi_quick_select",
      {
        dpi: value,
      }
    );
  };

  const shareTool = async () => {
    const text =
      `Change photo to 300 DPI / 600 DPI online free - ${TOOL_URL}`;

    try {
      if (
        navigator.share
      ) {
        await navigator.share({
          title:
            "Change Photo DPI",
          text,
          url: TOOL_URL,
        });
      } else {
        await navigator.clipboard.writeText(
          TOOL_URL
        );

        setStatus(
          "Link copied! Share it with friends."
        );

        setIsSuccess(true);
      }
    } catch {
      try {
        await navigator.clipboard.writeText(
          TOOL_URL
        );

        setStatus(
          "Link copied!"
        );

        setIsSuccess(true);
      } catch {}
    }

    trackEvent(
      "dpi_share_clicked"
    );
  };

  const whatsappText =
    `Change photo to 300 DPI / 600 DPI free - ${TOOL_URL}`;

  return (
    <div
      style={{
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        background:
          "#ffffff",
        color:
          "#0f172a",
        colorScheme:
          "light",
      }}
    >
      <main
        style={{
          maxWidth: 760,
          margin:
            "0 auto",
          padding:
            "24px 16px 10px",
        }}
      >
        {/* HERO */}

        <div
          style={{
            textAlign:
              "center",
            marginBottom: 20,
          }}
        >
          <span
            style={{
              display:
                "inline-flex",
              alignItems:
                "center",
              gap: 5,
              background:
                "#eff6ff",
              color:
                "#2563eb",
              border:
                "1px solid #bfdbfe",
              padding:
                "6px 10px",
              borderRadius:
                999,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing:
                "0.2px",
            }}
          >
            ✦ FREE • NO WATERMARK • BROWSER PROCESSING
          </span>

          <h1
            style={{
              fontSize:
                "clamp(28px, 7vw, 34px)",
              margin:
                "12px 0 6px",
              lineHeight:
                1.06,
              letterSpacing:
                "-0.6px",
              fontWeight:
                900,
              background:
                "linear-gradient(90deg, #1d4ed8, #6d28d9)",
              WebkitBackgroundClip:
                "text",
              WebkitTextFillColor:
                "transparent",
            }}
          >
            Change Photo DPI Online
            <br />
            10 - 1200 DPI
          </h1>

          <p
            style={{
              color:
                "#64748b",
              fontSize: 13,
              margin: 0,
              lineHeight:
                1.55,
            }}
          >
            Change JPG, PNG or HEIC image DPI from 10 to 1200.
            <br />
            Quick browser-based DPI metadata editing.
          </p>
        </div>

        {/* TOOL CARD */}

        <div
          aria-busy={
            processing
          }
          style={{
            background:
              "#fff",
            border:
              "1.5px solid #e2e8f0",
            borderRadius: 18,
            padding: 15,
            boxShadow:
              "0 8px 30px rgba(0,0,0,0.05)",
          }}
        >
          <p
            style={{
              fontWeight: 700,
              fontSize: 13,
              margin:
                "0 0 8px",
              textAlign:
                "center",
            }}
          >
            Upload Your Image
          </p>

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/heic,image/heif,.jpg,.jpeg,.png,.heic,.heif"
            onChange={(e) =>
              onFile(
                e.target.files?.[0]
              )
            }
            hidden
          />

          <div
            onClick={() =>
              !processing &&
              inputRef.current?.click()
            }
            role="button"
            tabIndex={
              processing
                ? -1
                : 0
            }
            aria-label="Upload JPG, PNG, or HEIC image"
            aria-disabled={
              processing
            }
            onKeyDown={(e) => {
              if (
                !processing &&
                (
                  e.key ===
                    "Enter" ||
                  e.key ===
                    " "
                )
              ) {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
            style={{
              border:
                "1.5px dashed #cbd5e1",
              borderRadius: 13,
              padding:
                preview
                  ? 8
                  : 15,
              textAlign:
                "center",
              cursor:
                processing
                  ? "not-allowed"
                  : "pointer",
              background:
                "#fff",
              outline:
                "none",
              opacity:
                processing
                  ? 0.7
                  : 1,
            }}
          >
            {preview ? (
              <img
                src={preview}
                alt="Uploaded image preview for DPI editing"
                decoding="async"
                style={{
                  maxWidth:
                    "100%",
                  maxHeight:
                    140,
                  borderRadius: 9,
                  objectFit:
                    "contain",
                }}
              />
            ) : (
              <>
                <div
                  style={{
                    fontSize: 25,
                  }}
                >
                  📏
                </div>

                <p
                  style={{
                    fontWeight: 700,
                    margin:
                      "5px 0 2px",
                    fontSize: 14,
                  }}
                >
                  Tap to Upload Photo
                </p>

                <p
                  style={{
                    fontSize: 11,
                    color:
                      "#94a3b8",
                    margin: 0,
                  }}
                >
                  JPG, PNG, HEIC • Max 30 MB
                </p>
              </>
            )}
          </div>

          {file && (
            <p
              style={{
                fontSize: 11,
                color:
                  "#64748b",
                textAlign:
                  "center",
                margin:
                  "8px 0 0",
                wordBreak:
                  "break-word",
              }}
            >
              {meta} • {file.name}
            </p>
          )}

          {ready && (
            <div
              style={{
                display:
                  "flex",
                gap: 8,
                marginTop: 11,
              }}
            >
              <div
                style={{
                  flex: 1,
                  background:
                    "#f8fafc",
                  border:
                    "1px solid #e2e8f0",
                  borderRadius: 10,
                  padding:
                    "9px 6px",
                  textAlign:
                    "center",
                  fontSize: 11,
                  lineHeight:
                    1.5,
                }}
              >
                <b>
                  Before
                </b>
                <br />
                {w} × {h}
                <br />
                Original
              </div>

              <div
                style={{
                  flex: 1,
                  background:
                    "#ecfdf5",
                  border:
                    "1px solid #a7f3d0",
                  borderRadius: 10,
                  padding:
                    "9px 6px",
                  textAlign:
                    "center",
                  fontSize: 11,
                  lineHeight:
                    1.5,
                }}
              >
                <b>
                  After
                </b>
                <br />
                {w} × {h}
                <br />
                {dpi} DPI
              </div>
            </div>
          )}

          {/* DPI INPUT */}

          <div
            style={{
              background:
                "#f8fafc",
              border:
                "1px solid #eef2f7",
              borderRadius: 11,
              padding:
                "9px 10px",
              marginTop: 11,
            }}
          >
            <div
              style={{
                display:
                  "flex",
                alignItems:
                  "center",
                gap: 7,
              }}
            >
              <label
                htmlFor="dpi-input"
                style={{
                  position:
                    "absolute",
                  width: 1,
                  height: 1,
                  padding: 0,
                  margin: -1,
                  overflow:
                    "hidden",
                  clip:
                    "rect(0,0,0,0)",
                  whiteSpace:
                    "nowrap",
                  border: 0,
                }}
              >
                Enter DPI
              </label>

              <input
                id="dpi-input"
                type="number"
                min={
                  MIN_DPI
                }
                max={
                  MAX_DPI
                }
                step="1"
                inputMode="numeric"
                value={
                  customDpi
                }
                onChange={(e) =>
                  handleDpiChange(
                    e.target.value
                  )
                }
                onBlur={
                  handleDpiBlur
                }
                placeholder="Enter DPI: 10-1200"
                aria-describedby="dpi-help"
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding:
                    "10px 11px",
                  border:
                    "1.5px solid #2563eb",
                  borderRadius: 9,
                  fontSize: 13,
                  fontWeight: 600,
                  outline:
                    "none",
                  background:
                    "#fff",
                  color:
                    "#0f172a",
                }}
              />

              <span
                style={{
                  fontWeight: 800,
                  fontSize: 13,
                }}
              >
                DPI
              </span>
            </div>

            <p
              id="dpi-help"
              style={{
                margin:
                  "6px 0 0",
                fontSize: 10,
                color:
                  "#64748b",
              }}
            >
              Enter a whole number from 10 to 1200.
            </p>

            <div
              style={{
                display:
                  "flex",
                gap: 5,
                marginTop: 8,
                overflowX:
                  "auto",
                paddingBottom: 2,
                whiteSpace:
                  "nowrap",
                scrollbarWidth:
                  "none",
              }}
            >
              {[
                10,
                72,
                150,
                200,
                300,
                350,
                600,
                1200,
              ].map(
                (value) => (
                  <button
                    key={
                      value
                    }
                    type="button"
                    onClick={() => {
                      setDpi(
                        value
                      );
                      setCustomDpi(
                        String(
                          value
                        )
                      );
                      trackEvent(
                        "dpi_quick_select",
                        {
                          dpi: value
                        }
                      );
                    }}
                    style={{
                      padding:
                        "5px 9px",
                      border:
                        dpi ===
                        value
                          ? "1.5px solid #f97316"
                          : "1px solid #e2e8f0",
                      background:
                        dpi ===
                        value
                          ? "#fff7ed"
                          : "#fff",
                      color:
                        dpi ===
                        value
                          ? "#ea580c"
                          : "#0f172a",
                      fontWeight: 700,
                      cursor:
                        "pointer",
                      fontSize: 11,
                      borderRadius:
                        999,
                      flexShrink:
                        0,
                    }}
                  >
                    {value} DPI
                  </button>
                )
              )}
            </div>
          </div>

          <div
            style={{
              marginTop: 10,
              padding:
                "9px 10px",
              background:
                "#fff7ed",
              border:
                "1px solid #fed7aa",
              borderRadius: 9,
              fontSize: 11,
              color:
                "#57534e",
              lineHeight:
                1.5,
            }}
          >
            <b
              style={{
                color:
                  "#d97706",
              }}
            >
              Note:
            </b>{" "}
            DPI changes print-density metadata. It does not add pixels or create new image detail.
          </div>

          {progress > 0 && (
            <div
              style={{
                marginTop: 12,
              }}
              aria-live="polite"
              aria-label={`Processing progress ${progress}%`}
            >
              <div
                style={{
                  background:
                    "#e2e8f0",
                  borderRadius:
                    999,
                  height: 8,
                  overflow:
                    "hidden",
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    background:
                      "#16a34a",
                    height:
                      "100%",
                    transition:
                      "width 0.3s ease",
                  }}
                />
              </div>

              <p
                style={{
                  fontSize: 10,
                  textAlign:
                    "center",
                  margin:
                    "5px 0 0",
                  color:
                    "#64748b",
                }}
              >
                {progress}% Complete
              </p>
            </div>
          )}

          {status && (
            <p
              role="status"
              style={{
                background:
                  isSuccess
                    ? "#ecfdf5"
                    : "#fef2f2",
                color:
                  isSuccess
                    ? "#047857"
                    : "#dc2626",
                padding:
                  "9px 10px",
                borderRadius: 9,
                fontSize: 12,
                margin:
                  "11px 0 0",
                textAlign:
                  "center",
                fontWeight: 600,
                lineHeight:
                  1.45,
              }}
            >
              {status}
            </p>
          )}

          {/* ACTIONS */}

          <div
            style={{
              display:
                "flex",
              gap: 8,
              marginTop: 14,
            }}
          >
            <button
              type="button"
              onClick={
                download
              }
              disabled={
                !ready ||
                processing
              }
              aria-label={
                ready
                  ? `Download ${dpi} DPI image`
                  : "Upload an image before downloading"
              }
              style={{
                flex: 1,
                padding: 13,
                background:
                  "#f97316",
                color:
                  "#fff",
                border:
                  "none",
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 800,
                cursor:
                  !ready ||
                  processing
                    ? "not-allowed"
                    : "pointer",
                opacity:
                  !ready ||
                  processing
                    ? 0.5
                    : 1,
              }}
            >
              {processing
                ? "Processing..."
                : `Download ${dpi} DPI →`}
            </button>

            <button
              type="button"
              onClick={
                clearAll
              }
              aria-label="Clear uploaded image"
              style={{
                padding:
                  "13px 17px",
                background:
                  "#f8fafc",
                border:
                  "1px solid #e2e8f0",
                borderRadius: 10,
                cursor:
                  "pointer",
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              Clear
            </button>
          </div>

          {/* SHARE */}

          <div
            style={{
              display:
                "flex",
              gap: 8,
              marginTop: 8,
            }}
          >
            <button
              type="button"
              onClick={
                shareTool
              }
              aria-label="Share Image DPI Changer"
              style={{
                flex: 1,
                padding: 11,
                background:
                  "#0f172a",
                color:
                  "#fff",
                border:
                  "none",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 800,
                cursor:
                  "pointer",
              }}
            >
              🔗 Share This Tool
            </button>

            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                whatsappText
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share Image DPI Changer on WhatsApp"
              style={{
                flex: 1,
                padding: 11,
                background:
                  "#dcfce7",
                color:
                  "#166534",
                border:
                  "1px solid #bbf7d0",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 800,
                textAlign:
                  "center",
                textDecoration:
                  "none",
              }}
            >
              WhatsApp ↗
            </a>
          </div>

          <p
            style={{
              textAlign:
                "center",
              fontSize: 10,
              color:
                "#94a3b8",
              margin:
                "8px 0 0",
              fontWeight: 600,
              lineHeight:
                1.5,
            }}
          >
            🔒 Your image is processed in your browser. It is not uploaded to NEXORA for DPI processing.
          </p>
        </div>

        {/* SEO CONTENT */}

        <section
          aria-label="Image DPI Changer information"
          style={{
            fontSize: 13,
            lineHeight: 1.7,
            color:
              "#475569",
            marginTop: 34,
          }}
        >
          <div
            style={{
              background:
                "#f8fafc",
              border:
                "1px solid #e2e8f0",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              Image DPI Changer Online
            </h2>

            <p
              style={{
                margin:
                  "0 0 10px",
              }}
            >
              Use this free image DPI changer to change the DPI of a photo or image from 10 to 1200 DPI. It is useful for print workflows, document requirements, photo preparation, and other situations where a specific print-density value is required.
            </p>

            <p
              style={{
                margin:
                  "0 0 10px",
              }}
            >
              The tool supports JPG, PNG, and HEIC images. Enter a custom DPI value or choose a common preset such as 72, 150, 200, 300, 350, 600, or 1200 DPI.
            </p>

            <p
              style={{
                margin: 0,
              }}
            >
              DPI metadata is changed directly in your browser. No account is required, and the downloaded image does not receive an intentional NEXORA watermark.
            </p>
          </div>

          <div
            style={{
              background:
                "#fff",
              border:
                "1px solid #eef2f7",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              Change Photo DPI for Printing
            </h2>

            <p
              style={{
                margin:
                  "0 0 10px",
              }}
            >
              If a printing service or document workflow asks for a particular DPI value, you can use this tool to update the stored DPI metadata of a supported image. Common requests include 300 DPI and 600 DPI.
            </p>

            <ul
              style={{
                margin:
                  "0 0 0 18px",
                padding: 0,
              }}
            >
              <li>Change a photo to 300 DPI.</li>
              <li>Change an image to 600 DPI.</li>
              <li>Set an image to 1200 DPI.</li>
              <li>Change JPG DPI for printing.</li>
              <li>Change PNG DPI metadata.</li>
              <li>Convert a HEIC photo to JPG and set its DPI.</li>
            </ul>
          </div>

          <div
            style={{
              background:
                "#fff",
              border:
                "1px solid #eef2f7",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              What Is DPI?
            </h2>

            <p
              style={{
                margin:
                  "0 0 10px",
              }}
            >
              DPI means <b>dots per inch</b>. It is commonly associated with print density and can be stored as metadata inside an image file. A printing workflow may ask for an image to have a particular DPI value, such as 300 DPI or 600 DPI.
            </p>

            <p
              style={{
                margin: 0,
              }}
            >
              DPI is different from pixel dimensions. Changing DPI metadata does not automatically add pixels or create new image detail. Print results depend on both the image's pixel dimensions and the physical size at which it is printed.
            </p>
          </div>

          <div
            style={{
              background:
                "#f8fafc",
              border:
                "1px solid #e2e8f0",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              How to Change Image DPI Online
            </h2>

            <ol
              style={{
                margin:
                  "0 0 0 18px",
                padding: 0,
              }}
            >
              <li>Upload your JPG, PNG, or HEIC image.</li>
              <li>Enter the DPI value you need from 10 to 1200.</li>
              <li>Select a preset such as 300 DPI or 600 DPI, or enter a custom value.</li>
              <li>Click the Download button.</li>
              <li>Save the updated image to your device.</li>
            </ol>

            <p
              style={{
                margin:
                  "10px 0 0",
              }}
            >
              When only DPI metadata is changed, the image's pixel width and height remain unchanged.
            </p>
          </div>

          <div
            style={{
              background:
                "#fff",
              border:
                "1px solid #eef2f7",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              How to Change a Photo to 300 DPI
            </h2>

            <p
              style={{
                margin: 0,
              }}
            >
              Upload your photo, enter <b>300</b> in the DPI field, or select the 300 DPI preset. Then download the result. The tool updates the stored DPI metadata while keeping the original pixel dimensions unchanged.
            </p>
          </div>

          <div
            style={{
              background:
                "#fff",
              border:
                "1px solid #eef2f7",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              How to Change an Image to 600 DPI
            </h2>

            <p
              style={{
                margin: 0,
              }}
            >
              Upload your image and select the 600 DPI preset, or enter 600 manually. Download the updated image when processing is complete. The tool changes DPI metadata rather than increasing the number of pixels.
            </p>
          </div>

          <div
            style={{
              background:
                "#fff",
              border:
                "1px solid #eef2f7",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              JPG, PNG and HEIC DPI Support
            </h2>

            <p
              style={{
                margin:
                  "0 0 10px",
              }}
            >
              The image DPI changer supports common photo formats including JPG, PNG, HEIC, and HEIF. JPG files can store JFIF density information, while PNG files can store physical pixel density metadata.
            </p>

            <p
              style={{
                margin: 0,
              }}
            >
              HEIC and HEIF images are converted to JPG in the browser before the DPI metadata is processed. The resulting download is therefore a JPG file.
            </p>
          </div>

          <div
            style={{
              background:
                "#fff",
              border:
                "1px solid #eef2f7",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              Image DPI Changer Features
            </h2>

            <ul
              style={{
                margin:
                  "0 0 0 18px",
                padding: 0,
              }}
            >
              <li>Change image DPI from 10 to 1200.</li>
              <li>Enter a custom whole-number DPI value.</li>
              <li>Quick 72, 150, 200, 300, 350, 600 and 1200 DPI presets.</li>
              <li>JPG and JPEG support.</li>
              <li>PNG support.</li>
              <li>HEIC and HEIF support.</li>
              <li>Browser-based DPI processing.</li>
              <li>No account required.</li>
              <li>No intentional watermark.</li>
              <li>Original pixel dimensions remain unchanged.</li>
              <li>Mobile and desktop browser support.</li>
            </ul>
          </div>

          <div
            style={{
              background:
                "#fefce8",
              border:
                "1px solid #fde68a",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              Does Changing DPI Improve Image Quality?
            </h2>

            <p
              style={{
                margin: 0,
              }}
            >
              Not by itself. Changing DPI metadata does not create additional pixels or recover missing image detail. For printing, useful resolution depends on both the image's pixel dimensions and the physical print size.
            </p>
          </div>

          <div
            style={{
              background:
                "#fff",
              border:
                "1px solid #eef2f7",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              Common DPI Values
            </h2>

            <div
              style={{
                overflowX:
                  "auto",
              }}
            >
              <table
                style={{
                  width:
                    "100%",
                  borderCollapse:
                    "collapse",
                  fontSize: 12,
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        border:
                          "1px solid #eef2f7",
                        padding: 9,
                        textAlign:
                          "left",
                        color:
                          "#0f172a",
                        background:
                          "#f8fafc",
                      }}
                    >
                      DPI
                    </th>

                    <th
                      style={{
                        border:
                          "1px solid #eef2f7",
                        padding: 9,
                        textAlign:
                          "left",
                        color:
                          "#0f172a",
                        background:
                          "#f8fafc",
                      }}
                    >
                      Common use
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {[
                    ["72 DPI", "Common digital and screen workflows"],
                    ["150 DPI", "Basic print workflows"],
                    ["200 DPI", "Some document and print workflows"],
                    ["300 DPI", "Common high-quality print setting"],
                    ["350 DPI", "Some photo and print requirements"],
                    ["600 DPI", "Higher-resolution print workflows"],
                    ["1200 DPI", "Specialized high-resolution workflows"],
                  ].map(
                    ([value, use]) => (
                      <tr
                        key={value}
                      >
                        <td
                          style={{
                            border:
                              "1px solid #eef2f7",
                            padding: 9,
                            fontWeight: 800,
                            color:
                              "#0f172a",
                            whiteSpace:
                              "nowrap",
                          }}
                        >
                          {value}
                        </td>

                        <td
                          style={{
                            border:
                              "1px solid #eef2f7",
                            padding: 9,
                          }}
                        >
                          {use}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div
            style={{
              background:
                "#f8fafc",
              border:
                "1px solid #e2e8f0",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              Image DPI Converter
            </h2>

            <p
              style={{
                margin: 0,
              }}
            >
              This tool can also be used as a simple image DPI converter when you need to change the stored DPI value of a supported image. Upload the file, choose the required DPI, and download the updated version. The tool does not resize the image or add pixels.
            </p>
          </div>

          {/* QUICK DPI */}

          <div
            style={{
              background:
                "#eff6ff",
              border:
                "1px solid #bfdbfe",
              borderRadius: 15,
              padding:
                "18px 16px",
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 8px",
              }}
            >
              Quick Change DPI
            </h2>

            <p
              style={{
                margin:
                  "0 0 12px",
              }}
            >
              Choose a common DPI value to set the DPI field instantly.
            </p>

            <div
              style={{
                display:
                  "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(140px,1fr))",
                gap: 8,
              }}
            >
              {[
                [
                  "Change Photo to 300 DPI",
                  300,
                  "For printing & documents",
                ],
                [
                  "Change Image to 600 DPI",
                  600,
                  "For high-quality print",
                ],
                [
                  "Set Image to 1200 DPI",
                  1200,
                  "For specialized print",
                ],
                [
                  "Change JPG DPI",
                  300,
                  "JPG / JPEG DPI changer",
                ],
                [
                  "Change PNG DPI",
                  300,
                  "PNG DPI metadata",
                ],
                [
                  "HEIC to JPG + DPI",
                  300,
                  "Convert HEIC + set DPI",
                ],
              ].map(
                ([
                  label,
                  val,
                  sub,
                ]: any) => (
                  <button
                    key={
                      label
                    }
                    type="button"
                    onClick={() =>
                      setQuickDpi(
                        val
                      )
                    }
                    style={{
                      padding: 12,
                      background:
                        "#fff",
                      border:
                        "1.5px solid #2563eb",
                      borderRadius: 11,
                      cursor:
                        "pointer",
                      textAlign:
                        "left",
                    }}
                  >
                    <b
                      style={{
                        fontSize: 12,
                        color:
                          "#0f172a",
                      }}
                    >
                      {label} →
                    </b>

                    <div
                      style={{
                        fontSize: 11,
                        color:
                          "#64748b",
                        marginTop: 3,
                      }}
                    >
                      {sub}
                    </div>
                  </button>
                )
              )}
            </div>
          </div>

          {/* FAQ */}

          <div
            style={{
              background:
                "#fff",
              border:
                "1px solid #eef2f7",
              borderRadius: 15,
              padding:
                "18px 16px",
            }}
          >
            <h2
              style={{
                fontSize: 19,
                color:
                  "#0f172a",
                margin:
                  "0 0 10px",
              }}
            >
              Frequently Asked Questions
            </h2>

            {[
              [
                "What is an image DPI changer?",
                "An image DPI changer updates the DPI or print-density metadata stored in a supported image file. It can be useful when a printing service, document workflow, or application requires a specific DPI value.",
              ],
              [
                "How can I change image DPI online?",
                "Upload your JPG, PNG, or HEIC image, enter a DPI value from 10 to 1200, and click Download. The DPI metadata is updated in your browser.",
              ],
              [
                "Can I change a photo to 300 DPI?",
                "Yes. Upload your photo and select 300 DPI or enter 300 manually. The tool updates the DPI metadata without changing the image's pixel dimensions.",
              ],
              [
                "Can I change an image to 600 DPI?",
                "Yes. Select the 600 DPI preset or enter 600 in the custom DPI field and download the updated image.",
              ],
              [
                "Can I set an image to 1200 DPI?",
                "Yes. The tool supports custom whole-number values from 10 through 1200 DPI, including 1200 DPI.",
              ],
              [
                "Is this DPI changer free?",
                "Yes. NEXORA's Image DPI Changer is free to use and does not require an account.",
              ],
              [
                "Is my image uploaded to a server?",
                "The DPI operation is performed in your browser. NEXORA does not need to upload your image to its own server for this DPI operation.",
              ],
              [
                "Does changing DPI increase image resolution?",
                "No. DPI metadata and pixel dimensions are different. Changing DPI alone does not add new pixels or create additional image detail.",
              ],
              [
                "Does changing DPI make a photo higher quality?",
                "Not by itself. Changing the DPI value does not create missing image detail. Print quality also depends on the image's pixel dimensions and physical print size.",
              ],
              [
                "Does this tool support JPG?",
                "Yes. JPG and JPEG images are supported.",
              ],
              [
                "Does this tool support PNG?",
                "Yes. PNG images are supported and their physical pixel density metadata can be updated.",
              ],
              [
                "Does this tool support HEIC?",
                "Yes. HEIC and HEIF images can be converted to JPG in the browser before the DPI metadata is processed.",
              ],
              [
                "Can I use this DPI changer on iPhone?",
                "Yes. The tool is designed to work in modern mobile browsers, including supported browsers on iPhone and Android devices.",
              ],
              [
                "Does the downloaded image have a watermark?",
                "No. The tool does not intentionally add a NEXORA watermark to the downloaded result.",
              ],
              [
                "Will changing DPI change my image dimensions?",
                "No. When only DPI metadata is changed, the image's pixel width and height remain the same.",
              ],
            ].map(
              ([
                question,
                answer,
              ]) => (
                <details
                  key={
                    question
                  }
                  style={{
                    border:
                      "1px solid #eef2f7",
                    borderRadius: 10,
                    padding:
                      "10px 12px",
                    marginTop: 8,
                  }}
                >
                  <summary
                    style={{
                      fontWeight: 700,
                      color:
                        "#0f172a",
                      cursor:
                        "pointer",
                      fontSize: 12,
                    }}
                  >
                    {question}
                  </summary>

                  <p
                    style={{
                      color:
                        "#64748b",
                      margin:
                        "8px 0 0",
                      fontSize: 12,
                      lineHeight:
                        1.65,
                    }}
                  >
                    {answer}
                  </p>
                </details>
              )
            )}
          </div>
        </section>

        {/* SAFE INTERNAL LINKS */}

        <div
          style={{
            marginTop: 18,
            display:
              "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(180px,1fr))",
            gap: 8,
          }}
        >
          <a
            href="/background-remover"
            style={{
              textDecoration:
                "none",
              padding: 12,
              border:
                "1px solid #e2e8f0",
              borderRadius: 11,
              background:
                "#f8fafc",
              color:
                "#0f172a",
              fontWeight: 700,
              fontSize: 12,
              textAlign:
                "center",
            }}
          >
            Background Remover →
          </a>

          <a
            href="/image-dpi-changer/hinglish"
            style={{
              textDecoration:
                "none",
              padding: 12,
              border:
                "1px solid #e2e8f0",
              borderRadius: 11,
              background:
                "#f8fafc",
              color:
                "#0f172a",
              fontWeight: 700,
              fontSize: 12,
              textAlign:
                "center",
            }}
          >
            Hinglish Version →
          </a>

          <a
            href="/"
            style={{
              textDecoration:
                "none",
              padding: 12,
              border:
                "1px solid #e2e8f0",
              borderRadius: 11,
              background:
                "#f8fafc",
              color:
                "#0f172a",
              fontWeight: 700,
              fontSize: 12,
              textAlign:
                "center",
            }}
          >
            Explore All NEXORA Tools →
          </a>
        </div>
      </main>
    </div>
  );
}
