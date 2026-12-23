"use client";

import { useRef, useState } from "react";

declare global {
  interface Window {
    pdfjsLib?: any;
    Tesseract?: any;
    JSZip?: any;
  }
}

type PageResult = {
  label: string;
  text: string;
  preview?: string;
  method: "PDF text" | "OCR";
};

type OCRLanguage = "eng" | "hin" | "eng+hin";

const MAX_FILE_SIZE = 50 * 1024 * 1024;

const CDN = {
  pdf: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
  pdfWorker:
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js",
  tesseract:
    "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js",
  tesseractWorker:
    "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js",
  tesseractCore:
    "https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1",
  languageData: "https://tessdata.projectnaptha.com/4.0.0",
  jszip: "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
};

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = Array.from(document.scripts).find(
      (script) => script.src === src
    );

    if (existing?.dataset.loaded === "true") {
      resolve();
      return;
    }

    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("A required library could not be loaded.")),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;

    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };

    script.onerror = () =>
      reject(new Error("A required library could not be loaded."));

    document.head.appendChild(script);
  });
}

async function loadPdfJs() {
  if (!window.pdfjsLib) {
    await loadScript(CDN.pdf);
  }

  if (!window.pdfjsLib) {
    throw new Error("PDF reader could not be loaded. Please try again.");
  }

  window.pdfjsLib.GlobalWorkerOptions.workerSrc = CDN.pdfWorker;
  return window.pdfjsLib;
}

async function loadTesseract() {
  if (!window.Tesseract) {
    await loadScript(CDN.tesseract);
  }

  if (!window.Tesseract) {
    throw new Error("OCR engine could not be loaded. Please try again.");
  }

  return window.Tesseract;
}

async function loadJSZip() {
  if (!window.JSZip) {
    await loadScript(CDN.jszip);
  }

  if (!window.JSZip) {
    throw new Error("Word document generator could not be loaded.");
  }

  return window.JSZip;
}

function cleanFileName(name: string) {
  return name
    .replace(/\.[^/.]+$/, "")
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "-")
    .trim()
    .slice(0, 100) || "document";
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function makeDocxXml(results: PageResult[]) {
  const body: string[] = [];

  results.forEach((page, index) => {
    if (index > 0) {
      body.push(
        `<w:p><w:pPr><w:pageBreakBefore/></w:pPr><w:r><w:t></w:t></w:r></w:p>`
      );
    }

    body.push(
      `<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>${escapeXml(
        page.label
      )}</w:t></w:r></w:p>`
    );

    const lines = page.text.replace(/\r\n/g, "\n").split("\n");

    lines.forEach((line) => {
      if (!line.trim()) {
        body.push("<w:p/>");
        return;
      }

      body.push(
        `<w:p><w:r><w:t xml:space="preserve">${escapeXml(
          line
        )}</w:t></w:r></w:p>`
      );
    });
  });

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${body.join("\n")}
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/>
    </w:sectPr>
  </w:body>
</w:document>`;
}

async function createWordFile(results: PageResult[]) {
  const JSZip = await loadJSZip();
  const zip = new JSZip();

  zip.file(
    "[Content_Types].xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`
  );

  zip.folder("_rels")!.file(
    ".rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
  );

  zip.folder("word")!.file("document.xml", makeDocxXml(results));

  zip.folder("word")!.file(
    "styles.xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="22"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:pPr><w:spacing w:after="200"/></w:pPr>
    <w:rPr><w:b/><w:sz w:val="30"/></w:rPr>
  </w:style>
</w:styles>`
  );

  zip.folder("word")!.folder("_rels")!.file(
    "document.xml.rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>`
  );

  return zip.generateAsync({
    type: "blob",
    mimeType:
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });
}

function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export default function PdfToWordClient() {
  const fileRef = useRef<HTMLInputElement>(null);
  const workerRef = useRef<any>(null);

  const [fileName, setFileName] = useState("");
  const [results, setResults] = useState<PageResult[]>([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState("");
  const [language, setLanguage] = useState<OCRLanguage>("eng");
  const [copied, setCopied] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [showAllPreview, setShowAllPreview] = useState(false);

  const fullText = results
    .map((page) => page.text.trim())
    .filter(Boolean)
    .join("\n\n");

  const wordCount = fullText.trim()
    ? fullText.trim().split(/\s+/).length
    : 0;

  const processImage = async (
    file: File,
    recognize: (canvas: HTMLCanvasElement) => Promise<string>
  ) => {
    const objectUrl = URL.createObjectURL(file);

    try {
      const image = new Image();
      image.src = objectUrl;

      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("Could not open this image."));
      });

      const maxDimension = 2400;
      const scale = Math.min(
        1,
        maxDimension / Math.max(image.naturalWidth, image.naturalHeight)
      );

      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));

      const context = canvas.getContext("2d");
      if (!context) throw new Error("Could not prepare the image.");

      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const preview = canvas.toDataURL("image/jpeg", 0.72);
      const text = await recognize(canvas);

      return { text, preview };
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const handleFile = async (file?: File) => {
    if (!file || loading) return;

    const name = file.name.toLowerCase();
    const isPdf = name.endsWith(".pdf") || file.type === "application/pdf";
    const isImage =
      /\.(jpe?g|png|webp)$/i.test(name) ||
      ["image/jpeg", "image/png", "image/webp"].includes(file.type);

    if (!isPdf && !isImage) {
      setStatus("Please choose a PDF, JPG, PNG or WebP file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setStatus("File is larger than 50 MB. Please choose a smaller file.");
      return;
    }

    setFileName(file.name);
    setResults([]);
    setProgress(0);
    setCopied(false);
    setShowAllPreview(false);
    setLoading(true);
    setStatus("Preparing your file...");
    setProgressLabel("Loading tools");

    let worker: any = null;

    try {
      const Tesseract = await loadTesseract();

      worker = await Tesseract.createWorker(language, 1, {
        workerPath: CDN.tesseractWorker,
        corePath: CDN.tesseractCore,
        langPath: CDN.languageData,
        logger: (message: any) => {
          if (message.status === "recognizing text") {
            setProgressLabel("Recognizing text...");
          }
        },
      });

      workerRef.current = worker;

      const recognize = async (canvas: HTMLCanvasElement) => {
        const output = await worker.recognize(canvas);
        return String(output?.data?.text || "").trim();
      };

      const collected: PageResult[] = [];

      if (isImage) {
        setStatus("Reading image and recognizing text...");
        setProgressLabel("Processing image");

        const imageResult = await processImage(file, recognize);

        collected.push({
          label: "Image 1",
          text: imageResult.text,
          preview: imageResult.preview,
          method: "OCR",
        });

        setProgress(100);
      } else {
        setStatus("Opening PDF...");
        setProgressLabel("Reading PDF");

        const pdfjs = await loadPdfJs();
        const buffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: new Uint8Array(buffer) })
          .promise;

        const total = pdf.numPages;

        for (let index = 1; index <= total; index++) {
          setStatus(`Processing page ${index} of ${total}...`);
          setProgressLabel(`Page ${index} / ${total}`);

          const page = await pdf.getPage(index);
          const textContent = await page.getTextContent();

          const extracted = textContent.items
            .map((item: any) => item.str || "")
            .join(" ")
            .replace(/[ \t]+/g, " ")
            .trim();

          let pageText = extracted;
          let method: PageResult["method"] = "PDF text";
          let preview: string | undefined;

          if (extracted.length < 15) {
            const viewport = page.getViewport({ scale: 1.5 });
            const canvas = document.createElement("canvas");

            canvas.width = Math.ceil(viewport.width);
            canvas.height = Math.ceil(viewport.height);

            const context = canvas.getContext("2d");

            if (!context) {
              throw new Error("Could not render a PDF page.");
            }

            await page.render({
              canvasContext: context,
              viewport,
            }).promise;

            if (index <= 4) {
              preview = canvas.toDataURL("image/jpeg", 0.68);
            }

            pageText = await recognize(canvas);
            method = "OCR";

            canvas.width = 0;
            canvas.height = 0;
          }

          collected.push({
            label: `Page ${index}`,
            text: pageText,
            preview,
            method,
          });

          setResults([...collected]);
          setProgress(Math.round((index / total) * 100));
        }

        await pdf.destroy();
      }

      setResults(collected);
      setProgress(100);

      const extractedText = collected
        .map((page) => page.text)
        .join("")
        .trim();

      if (extractedText.length > 0) {
        setStatus(
          `Done! ${collected.length} page(s) processed. Your text is ready.`
        );
      } else {
        setStatus(
          "No readable text was found. Try a clearer scan or a different OCR language."
        );
      }
    } catch (error) {
      console.error(error);
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try another file."
      );
    } finally {
      if (worker) {
        try {
          await worker.terminate();
        } catch {
          // Ignore worker cleanup errors.
        }
      }

      workerRef.current = null;
      setLoading(false);
      setProgressLabel("");
    }
  };

  const copyText = async () => {
    if (!fullText.trim()) {
      setStatus("There is no readable text to copy yet.");
      return;
    }

    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = fullText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const downloadWord = async () => {
    if (!fullText.trim()) {
      setStatus("Extract text first before downloading a Word document.");
      return;
    }

    try {
      setStatus("Creating your Word document...");
      const blob = await createWordFile(results);
      downloadBlob(blob, `NEXORA-${cleanFileName(fileName)}.docx`);
      setStatus("Your editable Word document is ready.");
    } catch (error) {
      console.error(error);
      setStatus("Could not create the Word document. Please try again.");
    }
  };

  const downloadTxt = () => {
    if (!fullText.trim()) {
      setStatus("There is no text available to download.");
      return;
    }

    const blob = new Blob([fullText], {
      type: "text/plain;charset=utf-8",
    });

    downloadBlob(blob, `NEXORA-${cleanFileName(fileName)}.txt`);
  };

  const resetTool = () => {
    setFileName("");
    setResults([]);
    setStatus("");
    setProgress(0);
    setProgressLabel("");
    setCopied(false);
    setShowAllPreview(false);

    if (fileRef.current) fileRef.current.value = "";
  };

  const previews = results.filter((page) => page.preview);
  const visiblePreviews = showAllPreview ? previews : previews.slice(0, 4);

  return (
    <main className="pdf-page">
      <style jsx>{`
        .pdf-page {
          min-height: 100vh;
          color: #17152b;
          background:
            radial-gradient(ellipse at 50% 0%, #f0eaff 0%, transparent 43%),
            linear-gradient(180deg, #faf9ff 0%, #fff 48%, #f8f7ff 100%);
          font-family: Inter, ui-sans-serif, system-ui, sans-serif;
          overflow-x: hidden;
        }
        .nav {
          height: 62px;
          position: sticky;
          top: 0;
          z-index: 20;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 18px;
          background: rgba(255, 255, 255, 0.88);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid #eeeafa;
        }
        .brand {
          color: #17152b;
          text-decoration: none;
          font-size: 19px;
          font-weight: 950;
          letter-spacing: -0.8px;
        }
        .brand span {
          color: #7958e8;
        }
        .back {
          color: #6d55c8;
          font-size: 11px;
          font-weight: 850;
          text-decoration: none;
        }
        .container {
          width: min(790px, calc(100% - 28px));
          margin: 0 auto;
          padding: 28px 0 38px;
        }
        .hero {
          text-align: center;
          padding: 5px 4px 22px;
        }
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 11px;
          border-radius: 999px;
          color: #6846c8;
          background: #f0ebff;
          border: 1px solid #e0d5ff;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.25px;
        }
        .hero h1 {
          margin: 13px 0 8px;
          color: #19152e;
          font-size: clamp(29px, 7vw, 45px);
          line-height: 1.06;
          letter-spacing: -1.7px;
          font-weight: 950;
        }
        .hero p {
          max-width: 590px;
          margin: 0 auto;
          color: #77738a;
          font-size: 12px;
          line-height: 1.7;
        }
        .card {
          padding: 20px;
          border: 1px solid #e9e3fa;
          border-radius: 24px;
          background: #fff;
          box-shadow: 0 22px 65px rgba(78, 55, 145, 0.09);
        }
        .drop {
          padding: 32px 16px;
          text-align: center;
          border: 2px dashed #b6a4f0;
          border-radius: 19px;
          background: linear-gradient(135deg, #f8f5ff, #fbfaff);
          cursor: pointer;
          transition: 0.2s ease;
        }
        .drop.active {
          border-color: #7958e8;
          background: #f0ebff;
        }
        .upload-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          margin: 0 auto 10px;
          border-radius: 17px;
          color: #7655df;
          background: #eee8ff;
          font-size: 27px;
        }
        .drop-title {
          color: #28213f;
          font-size: 14px;
          font-weight: 900;
        }
        .drop-sub {
          margin-top: 6px;
          color: #817b96;
          font-size: 10px;
          line-height: 1.6;
        }
        .file-types {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 6px;
          margin-top: 13px;
        }
        .file-types span {
          padding: 5px 8px;
          color: #6b55bd;
          background: #f0edff;
          border-radius: 7px;
          font-size: 9px;
          font-weight: 850;
        }
        .options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: 16px;
          padding: 12px;
          border: 1px solid #eeeafa;
          border-radius: 13px;
          background: #fcfbff;
        }
        .option-label {
          color: #39334e;
          font-size: 11px;
          font-weight: 850;
        }
        .option-hint {
          margin-top: 3px;
          color: #928ca2;
          font-size: 9px;
        }
        .language {
          max-width: 165px;
          padding: 9px 10px;
          color: #55448f;
          background: #fff;
          border: 1px solid #ddd4f8;
          border-radius: 9px;
          font-size: 10px;
          font-weight: 800;
          outline: none;
        }
        .status {
          margin: 15px 0 0;
          color: #6952bb;
          text-align: center;
          font-size: 11px;
          font-weight: 800;
          line-height: 1.6;
        }
        .progress-wrap {
          height: 7px;
          margin-top: 10px;
          overflow: hidden;
          border-radius: 99px;
          background: #eeeafa;
        }
        .progress-bar {
          height: 100%;
          border-radius: 99px;
          background: linear-gradient(90deg, #7958e8, #b26bea);
          transition: width 0.2s ease;
        }
        .actions {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 9px;
          margin-top: 15px;
        }
        .primary,
        .secondary,
        .dark,
        .reset {
          min-height: 44px;
          padding: 11px 12px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 900;
          cursor: pointer;
          transition: 0.18s ease;
        }
        .primary {
          color: #fff;
          border: 0;
          background: linear-gradient(135deg, #7958e8, #9a5fe4);
          box-shadow: 0 7px 17px rgba(121, 88, 232, 0.18);
        }
        .secondary {
          color: #6d50cb;
          border: 1px solid #d9cef8;
          background: #fff;
        }
        .dark {
          color: #fff;
          border: 1px solid #29243c;
          background: #29243c;
        }
        .reset {
          color: #777187;
          border: 1px solid #e9e6ef;
          background: #fff;
        }
        button:disabled {
          opacity: 0.48;
          cursor: not-allowed;
        }
        .file-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: 13px;
          padding: 10px 12px;
          border: 1px solid #eeeafa;
          border-radius: 12px;
          background: #fff;
        }
        .file-name {
          min-width: 0;
          overflow: hidden;
          color: #49425e;
          font-size: 10px;
          font-weight: 800;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .file-meta {
          flex-shrink: 0;
          color: #918ba1;
          font-size: 9px;
        }
        .preview-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: 20px;
        }
        .preview-head strong {
          color: #302a45;
          font-size: 12px;
        }
        .preview-meta {
          color: #918ba1;
          font-size: 9px;
        }
        .text-preview {
          max-height: 270px;
          overflow: auto;
          margin-top: 9px;
          padding: 13px;
          color: #514b61;
          background: #faf9fd;
          border: 1px solid #eeeaf5;
          border-radius: 12px;
          font-size: 11px;
          line-height: 1.75;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }
        .page-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          margin-top: 12px;
        }
        .page-card {
          overflow: hidden;
          border: 1px solid #e9e5f2;
          border-radius: 12px;
          background: #fff;
        }
        .page-card img {
          display: block;
          width: 100%;
          height: auto;
        }
        .page-caption {
          padding: 8px;
          color: #6c58b5;
          font-size: 9px;
          font-weight: 850;
        }
        .note {
          margin-top: 15px;
          padding: 12px;
          color: #70634d;
          background: #fffaf0;
          border: 1px solid #f3e6c6;
          border-radius: 11px;
          font-size: 10px;
          line-height: 1.7;
        }
        .info-card {
          margin-top: 13px;
          padding: 18px;
          border: 1px solid #eae5f7;
          border-radius: 17px;
          background: #fff;
        }
        .info-card h2 {
          margin: 0 0 7px;
          color: #28223c;
          font-size: 14px;
          font-weight: 950;
        }
        .info-card p {
          margin: 0;
          color: #777187;
          font-size: 10.5px;
          line-height: 1.75;
        }
        .steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-top: 13px;
        }
        .step {
          padding: 12px 8px;
          text-align: center;
          border: 1px solid #eeeafa;
          border-radius: 12px;
          background: #faf9ff;
        }
        .step-icon {
          margin-bottom: 5px;
          font-size: 19px;
        }
        .step b {
          display: block;
          color: #443a61;
          font-size: 10px;
        }
        .step small {
          display: block;
          margin-top: 4px;
          color: #8d879c;
          font-size: 9px;
          line-height: 1.5;
        }
        @media (max-width: 520px) {
          .container {
            padding-top: 22px;
          }
          .card {
            padding: 14px;
            border-radius: 19px;
          }
          .drop {
            padding: 27px 12px;
          }
          .actions {
            grid-template-columns: 1fr;
          }
          .steps {
            grid-template-columns: 1fr;
          }
          .options {
            align-items: flex-start;
            flex-direction: column;
          }
          .language {
            max-width: none;
            width: 100%;
          }
        }
      `}</style>

      <header className="nav">
        <a href="/" className="brand">
          thenexora<span>tools</span>
        </a>
        <a href="/" className="back">
          ← All Tools
        </a>
      </header>

      <div className="container">
        <section className="hero">
          <div className="badge">✦ FREE TOOL · NO SIGN-UP · BROWSER-BASED</div>
          <h1>PDF to Word Converter</h1>
          <p>
            Convert PDF files and images into editable Word documents. Extract
            text from regular PDFs, scanned pages and photos with OCR. Copy
            your text or download it as a DOCX or TXT file.
          </p>
        </section>

        <section className="card">
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
            hidden
            onChange={(event) => {
              handleFile(event.target.files?.[0]);
              event.currentTarget.value = "";
            }}
          />

          <div
            className={`drop ${dragging ? "active" : ""}`}
            onClick={() => !loading && fileRef.current?.click()}
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              handleFile(event.dataTransfer.files?.[0]);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                if (!loading) fileRef.current?.click();
              }
            }}
          >
            <div className="upload-icon">⇧</div>
            <div className="drop-title">
              {loading ? "Processing your document..." : "Choose a file or drop it here"}
            </div>
            <div className="drop-sub">
              PDF documents and image files · Maximum file size 50 MB
            </div>
            <div className="file-types">
              <span>PDF</span>
              <span>JPG</span>
              <span>JPEG</span>
              <span>PNG</span>
              <span>WEBP</span>
            </div>
          </div>

          <div className="options">
            <div>
              <div className="option-label">OCR recognition language</div>
              <div className="option-hint">
                Used for scanned PDFs and image files.
              </div>
            </div>

            <select
              className="language"
              value={language}
              disabled={loading}
              onChange={(event) =>
                setLanguage(event.target.value as OCRLanguage)
              }
            >
              <option value="eng">English</option>
              <option value="hin">Hindi</option>
              <option value="eng+hin">English + Hindi</option>
            </select>
          </div>

          {fileName && (
            <div className="file-row">
              <div className="file-name">📄 {fileName}</div>
              <div className="file-meta">
                {results.length > 0
                  ? `${results.length} page(s)`
                  : "Selected"}
              </div>
            </div>
          )}

          {status && <p className="status">{loading ? "⏳ " : "✦ "}{status}</p>}

          {loading && (
            <>
              <div className="progress-wrap">
                <div
                  className="progress-bar"
                  style={{ width: `${Math.max(3, progress)}%` }}
                />
              </div>
              <div className="preview-meta" style={{ textAlign: "center", marginTop: 7 }}>
                {progressLabel} · {progress}%
              </div>
            </>
          )}

          {results.length > 0 && !loading && (
            <div className="actions">
              <button className="primary" onClick={downloadWord}>
                ↓ Download Word (.docx)
              </button>
              <button className="dark" onClick={copyText}>
                {copied ? "✓ Copied" : "Copy Text"}
              </button>
              <button className="secondary" onClick={downloadTxt}>
                ↓ Download TXT
              </button>
              <button className="reset" onClick={resetTool}>
                Choose Another File
              </button>
            </div>
          )}

          {fullText && (
            <>
              <div className="preview-head">
                <strong>Extracted Text Preview</strong>
                <span className="preview-meta">
                  {fullText.length.toLocaleString()} characters · {wordCount.toLocaleString()} words
                </span>
              </div>
              <div className="text-preview">
                {fullText.slice(0, 5000)}
                {fullText.length > 5000
                  ? "\n\nPreview limited to 5,000 characters. Your downloads contain the full extracted text."
                  : ""}
              </div>
            </>
          )}

          {previews.length > 0 && (
            <>
              <div className="preview-head">
                <strong>Scanned Page Previews</strong>
                <span className="preview-meta">
                  {previews.length} preview(s)
                </span>
              </div>

              <div className="page-list">
                {visiblePreviews.map((page) => (
                  <div className="page-card" key={page.label}>
                    <img src={page.preview} alt={`${page.label} preview`} />
                    <div className="page-caption">{page.label} · OCR processed</div>
                  </div>
                ))}
              </div>

              {previews.length > 4 && (
                <button
                  className="secondary"
                  style={{ width: "100%", marginTop: 10 }}
                  onClick={() => setShowAllPreview((value) => !value)}
                >
                  {showAllPreview ? "Show Less" : `Show All ${previews.length} Previews`}
                </button>
              )}
            </>
          )}

          <div className="note">
            <b>Note:</b> OCR converts printed text in scanned documents and
            photos into editable text. Results may vary with image quality,
            handwriting, unusual fonts and page layout. The generated Word
            document contains extracted text; it may not reproduce the
            original PDF design exactly.
          </div>
        </section>

        <section className="info-card">
          <h2>How to Convert PDF to Word</h2>
          <p>
            Select a PDF or image, choose the OCR language if needed, and let
            NEXORA extract the text. Download your editable Word document or
            copy the extracted text.
          </p>

          <div className="steps">
            <div className="step">
              <div className="step-icon">📄</div>
              <b>1. Select a File</b>
              <small>Choose a PDF or image from your device.</small>
            </div>
            <div className="step">
              <div className="step-icon">✦</div>
              <b>2. Extract Text</b>
              <small>PDF text extraction or OCR for scanned pages.</small>
            </div>
            <div className="step">
              <div className="step-icon">⬇</div>
              <b>3. Download Word</b>
              <small>Save your editable DOCX or TXT document.</small>
            </div>
          </div>
        </section>

        <section className="info-card">
          <h2>Private PDF and Image Processing</h2>
          <p>
            Your selected document is processed in your browser. This tool does
            not send your PDF or image to a NEXORA conversion server. The OCR
            engine and language data may be loaded from their public CDN when
            you use the tool.
          </p>
        </section>
      </div>
    </main>
  );
}
