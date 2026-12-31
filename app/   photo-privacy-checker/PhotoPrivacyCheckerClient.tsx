"use client";

import { useEffect, useRef, useState } from "react";
import exifr from "exifr";
import piexif from "piexifjs";

type Mode = "all" | "location";
type Verification = "idle" | "passed" | "gps-found" | "failed";

type ScanResult = {
  gps: boolean;
  latitude?: number;
  longitude?: number;
  date?: string;
  make?: string;
  model?: string;
  software?: string;
  width?: number;
  height?: number;
  orientation: number;
  fields: string[];
  privateFields: string[];
};

const MAX_SIZE = 10 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

// Fields that describe the picture itself, not the person.
const SAFE_FIELDS = new Set([
  "orientation", "imagewidth", "imageheight", "exifimagewidth",
  "exifimageheight", "pixelxdimension", "pixelydimension",
  "width", "height", "bitspersample", "samplesperpixel",
  "compression", "photometricinterpretation", "planarconfiguration",
  "resolutionunit", "xresolution", "yresolution", "ycbcrpositioning",
  "componentsconfiguration", "exifversion", "flashpixversion",
  "colorspace", "jfif", "jfifversion", "jfifunits",
  "jfifxresolution", "jfifyresolution", "ihdr", "bitdepth",
  "colortype", "interlace", "interlacemethod", "filter",
  "filtermethod", "compressionmethod", "gamma", "whitepoint",
  "primarychromaticities", "renderingintent", "backgroundcolor",
  "significantbits", "pixelaspectratio", "palette", "transparency",
  "chromaticities", "vp8", "vp8l", "vp8x", "alph", "anim",
  "anmf", "iccp", "hasalpha", "hasanimation", "canvaswidth",
  "canvasheight",
]);

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(2)} MB`;
}

function orientationValue(value: unknown) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 8 ? n : 1;
}

function stringValue(value: unknown): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  if (value instanceof Date) return value.toLocaleString();
  if (typeof value === "string" || typeof value === "number") return String(value);
  return undefined;
}

function isPrivateField(key: string) {
  return !SAFE_FIELDS.has(key.toLowerCase().replace(/[^a-z0-9]/g, ""));
}

async function scanImage(file: File): Promise<ScanResult> {
  const parsed = (await exifr.parse(file, {
    gps: true, tiff: true, exif: true, xmp: true,
    iptc: true, jfif: true, ihdr: true,
  })) as Record<string, any> | undefined;

  const data = parsed || {};
  const lat = Number(data.latitude);
  const lon = Number(data.longitude);

  const gps =
    data.latitude !== undefined && data.longitude !== undefined &&
    data.latitude !== null && data.longitude !== null &&
    Number.isFinite(lat) && Number.isFinite(lon) &&
    Math.abs(lat) <= 90 && Math.abs(lon) <= 180;

  const fields = Object.keys(data).filter(
    (key) => data[key] !== undefined && data[key] !== null && data[key] !== ""
  );

  return {
    gps,
    latitude: gps ? lat : undefined,
    longitude: gps ? lon : undefined,
    date: stringValue(data.DateTimeOriginal || data.CreateDate || data.ModifyDate),
    make: stringValue(data.Make),
    model: stringValue(data.Model),
    software: stringValue(data.Software),
    width: Number(data.ImageWidth || data.ExifImageWidth || data.PixelXDimension) || undefined,
    height: Number(data.ImageHeight || data.ExifImageHeight || data.PixelYDimension) || undefined,
    orientation: orientationValue(data.Orientation),
    fields,
    privateFields: fields.filter(isPrivateField),
  };
}

function toBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength
  ) as ArrayBuffer;
}

function readText(bytes: Uint8Array, start: number, length: number) {
  return String.fromCharCode(...bytes.subarray(start, start + length));
}

function join(parts: Uint8Array[]) {
  const output = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let offset = 0;
  for (const part of parts) {
    output.set(part, offset);
    offset += part.length;
  }
  return output;
}

function dataUrlBytes(url: string) {
  const base64 = url.split(",")[1];
  if (!base64) throw new Error("Invalid image data.");
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function bytesDataUrl(bytes: Uint8Array) {
  let binary = "";
  const size = 0x8000;
  for (let i = 0; i < bytes.length; i += size) {
    binary += String.fromCharCode(...bytes.subarray(i, i + size));
  }
  return `data:image/jpeg;base64,${btoa(binary)}`;
}

/**
 * JPEG: drop every APP segment except the ones the picture needs
 * to display correctly (JFIF header, ICC colour profile, Adobe
 * colour transform). Compressed image data is never re-encoded.
 */
function cleanJpegBytes(input: Uint8Array): Uint8Array {
  if (input.length < 4 || input[0] !== 0xff || input[1] !== 0xd8) {
    throw new Error("Invalid JPEG file.");
  }

  const parts: Uint8Array[] = [new Uint8Array([0xff, 0xd8])];
  let offset = 2;
  let foundScan = false;

  while (offset < input.length) {
    if (input[offset] !== 0xff) throw new Error("Invalid JPEG structure.");

    const start = offset;
    while (offset < input.length && input[offset] === 0xff) offset++;
    if (offset >= input.length) throw new Error("Incomplete JPEG.");

    const marker = input[offset++];

    if (marker === 0xd9) break; // end of image before any scan data

    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      parts.push(input.slice(start, offset));
      continue;
    }

    // Start of scan: keep everything up to the LAST end marker.
    // Using the last one keeps progressive JPEGs intact, and drops
    // anything hidden after the image ends.
    if (marker === 0xda) {
      let end = -1;
      for (let i = input.length - 2; i > start; i--) {
        if (input[i] === 0xff && input[i + 1] === 0xd9) {
          end = i + 2;
          break;
        }
      }
      if (end < 0) throw new Error("JPEG end marker is missing.");
      parts.push(input.slice(start, end));
      foundScan = true;
      break;
    }

    if (offset + 2 > input.length) throw new Error("Incomplete JPEG segment.");

    const length = (input[offset] << 8) | input[offset + 1];
    if (length < 2 || offset + length > input.length) {
      throw new Error("Invalid JPEG segment.");
    }

    const end = offset + length;
    let keep = true;

    if (marker >= 0xe0 && marker <= 0xef) {
      keep = false;
      // APP0: standard JFIF header only (JFXX can hold a thumbnail)
      if (marker === 0xe0 && length >= 7) {
        keep = readText(input, offset + 2, 5) === "JFIF\u0000";
      }
      // APP2: ICC colour profile only
      if (marker === 0xe2 && length >= 14) {
        keep = readText(input, offset + 2, 11) === "ICC_PROFILE";
      }
      // APP14: Adobe colour transform, needed or colours invert
      if (marker === 0xee && length >= 7) {
        keep = readText(input, offset + 2, 5) === "Adobe";
      }
    }

    if (marker === 0xfe) keep = false; // comment

    if (keep) parts.push(input.slice(start, end));
    offset = end;
  }

  if (!foundScan) throw new Error("JPEG image data could not be verified.");
  return join(parts);
}

function makeSafeExif(originalUrl: string, mode: Mode, orientation: number) {
  let original: any = {};
  try {
    original = piexif.load(originalUrl);
  } catch {
    original = {};
  }

  const zero: Record<number, any> = {
    [piexif.ImageIFD.Orientation]: orientation,
  };
  const exif: Record<number, any> = {};

  if (mode === "location") {
    for (const tag of [
      piexif.ImageIFD.Make,
      piexif.ImageIFD.Model,
      piexif.ImageIFD.DateTime,
    ]) {
      const value = original["0th"]?.[tag];
      if (value !== undefined) zero[tag] = value;
    }

    for (const tag of [
      piexif.ExifIFD.DateTimeOriginal,
      piexif.ExifIFD.DateTimeDigitized,
      piexif.ExifIFD.ExifVersion,
      piexif.ExifIFD.ColorSpace,
      piexif.ExifIFD.PixelXDimension,
      piexif.ExifIFD.PixelYDimension,
    ]) {
      const value = original.Exif?.[tag];
      if (value !== undefined) exif[tag] = value;
    }
  }

  return piexif.dump({
    "0th": zero,
    Exif: exif,
    GPS: {},
    Interop: {},
    "1st": {},
    thumbnail: null,
  });
}

async function cleanJpeg(file: File, mode: Mode, orientation: number) {
  const url = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read JPEG."));
    reader.readAsDataURL(file);
  });

  const stripped = cleanJpegBytes(dataUrlBytes(url));
  const strippedUrl = bytesDataUrl(stripped);

  let output: string;
  try {
    // Date and camera are read from the ORIGINAL photo
    output = piexif.insert(makeSafeExif(url, mode, orientation), strippedUrl);
  } catch {
    throw new Error("Could not safely rebuild JPEG metadata. Download blocked.");
  }

  if (!output.startsWith("data:image/jpeg;base64,")) {
    throw new Error("JPEG output could not be verified.");
  }

  return new Blob([toBuffer(dataUrlBytes(output))], { type: "image/jpeg" });
}

/**
 * PNG: keep display and animation chunks, drop metadata chunks.
 * Anything after the end chunk is dropped, data can hide there.
 */
function cleanPng(bytes: Uint8Array) {
  const signature = [STRIPPED binary array with 8 items];
  if (bytes.length < 20) throw new Error("Invalid PNG file.");

  for (let i = 0; i < 8; i++) {
    if (bytes[i] !== signature[i]) throw new Error("Invalid PNG signature.");
  }

  const keep: Uint8Array[] = [bytes.slice(0, 8)];
  const remove = new Set(["eXIf", "tEXt", "zTXt", "iTXt", "tIME"]);

  const visual = new Set([
    "gAMA", "cHRM", "sRGB", "iCCP", "bKGD", "tRNS", "sBIT",
    "pHYs", "PLTE", "sPLT", "hIST",
    // animated PNG
    "acTL", "fcTL", "fdAT",
  ]);

  let offset = 8;
  let header = false;
  let endFound = false;

  while (offset + 12 <= bytes.length) {
    const length =
      bytes[offset] * 0x1000000 +
      bytes[offset + 1] * 0x10000 +
      bytes[offset + 2] * 0x100 +
      bytes[offset + 3];

    if (length > bytes.length - offset - 12) {
      throw new Error("Invalid PNG chunk length.");
    }

    const type = readText(bytes, offset + 4, 4);
    const end = offset + 12 + length;

    if (type === "IHDR") {
      if (header || offset !== 8 || length !== 13) {
        throw new Error("Invalid PNG header.");
      }
      header = true;
    }

    const ancillary = type.charCodeAt(0) >= 97 && type.charCodeAt(0) <= 122;
    const shouldKeep = !remove.has(type) && (!ancillary || visual.has(type));

    if (shouldKeep) keep.push(bytes.slice(offset, end));
    offset = end;

    if (type === "IEND") {
      if (length !== 0) throw new Error("Invalid PNG end chunk.");
      endFound = true;
      break;
    }
  }

  if (!header || !endFound) throw new Error("PNG structure is incomplete.");
  return join(keep);
}

/** WebP: keep image, animation and colour chunks only. */
function cleanWebp(bytes: Uint8Array) {
  if (
    bytes.length < 20 ||
    readText(bytes, 0, 4) !== "RIFF" ||
    readText(bytes, 8, 4) !== "WEBP"
  ) {
    throw new Error("Invalid WebP file.");
  }

  const declared = (
    bytes[4] | (bytes[5] << 8) | (bytes[6] << 16) | (bytes[7] << 24)
  ) >>> 0;

  const limit = declared + 8;
  if (limit > bytes.length) throw new Error("WebP file size is inconsistent.");

  const allowed = new Set(["VP8 ", "VP8L", "VP8X", "ALPH", "ANIM", "ANMF", "ICCP"]);
  const chunks: Uint8Array[] = [];
  let offset = 12;
  let imageFound = false;

  while (offset + 8 <= limit) {
    const type = readText(bytes, offset, 4);
    const length = (
      bytes[offset + 4] |
      (bytes[offset + 5] << 8) |
      (bytes[offset + 6] << 16) |
      (bytes[offset + 7] << 24)
    ) >>> 0;

    const end = offset + 8 + length + (length & 1);
    if (end > limit || end < offset) throw new Error("Invalid WebP chunk.");

    if (type === "VP8 " || type === "VP8L" || type === "ANMF") {
      imageFound = true;
    }

    if (allowed.has(type)) {
      const chunk = bytes.slice(offset, end);
      if (type === "VP8X") {
        if (length !== 10) throw new Error("Invalid WebP extended header.");
        chunk[8] &= ~0x0c; // clear EXIF and XMP flags
      }
      chunks.push(chunk);
    }

    offset = end;
  }

  if (offset !== limit || !imageFound) {
    throw new Error("WebP image data could not be verified.");
  }

  const body = join(chunks);
  const output = new Uint8Array(12 + body.length);
  output.set(bytes.slice(0, 12));
  output.set(body, 12);

  const size = output.length - 8;
  output[4] = size & 255;
  output[5] = (size >>> 8) & 255;
  output[6] = (size >>> 16) & 255;
  output[7] = (size >>> 24) & 255;

  return output;
}

async function cleanImage(file: File, mode: Mode, scan: ScanResult) {
  if (file.type === "image/jpeg") {
    return cleanJpeg(file, mode, scan.orientation);
  }

  if (scan.orientation !== 1) {
    throw new Error(
      "This image uses EXIF rotation. Please export an upright copy before cleaning."
    );
  }

  const bytes = new Uint8Array(await file.arrayBuffer());

  if (file.type === "image/png") {
    return new Blob([toBuffer(cleanPng(bytes))], { type: "image/png" });
  }
  if (file.type === "image/webp") {
    return new Blob([toBuffer(cleanWebp(bytes))], { type: "image/webp" });
  }
  throw new Error("Unsupported image format.");
}

function outputName(type: string) {
  if (type === "image/png") return "photo-clean.png";
  if (type === "image/webp") return "photo-clean.webp";
  return "photo-clean.jpg";
}

export default function PhotoPrivacyCheckerClient() {
  const inputRef = useRef<HTMLInputElement>(null);
  const requestRef = useRef(0);
  const previewRef = useRef("");

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [scan, setScan] = useState<ScanResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [cleaning, setCleaning] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<Mode>("all");
  const [cleanedBlob, setCleanedBlob] = useState<Blob | null>(null);
  const [verification, setVerification] = useState<Verification>("idle");

  const downloadAllowed = verification === "passed" && !!cleanedBlob;

  function clearPreview() {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = "";
    setPreview("");
  }

  function reset() {
    requestRef.current++;
    clearPreview();
    setFile(null);
    setScan(null);
    setLoading(false);
    setCleaning(false);
    setError("");
    setCleanedBlob(null);
    setVerification("idle");
    if (inputRef.current) inputRef.current.value = "";
  }

  async function handleFile(selected?: File | null) {
    if (!selected) return;

    const id = ++requestRef.current;
    clearPreview();
    setFile(null);
    setScan(null);
    setCleanedBlob(null);
    setVerification("idle");
    setError("");
    setCleaning(false);

    if (!ALLOWED.includes(selected.type)) {
      setLoading(false);
      setError("Please select a JPG, PNG or WebP image. HEIC is not supported yet.");
      return;
    }
    if (!selected.size || selected.size > MAX_SIZE) {
      setLoading(false);
      setError("Please select a valid image under 10 MB.");
      return;
    }

    const url = URL.createObjectURL(selected);
    previewRef.current = url;
    setFile(selected);
    setPreview(url);
    setLoading(true);

    try {
      const result = await scanImage(selected);
      if (id !== requestRef.current) return;
      setScan(result);
    } catch {
      if (id !== requestRef.current) return;
      setError("Metadata scan failed. This image may use an unsupported structure.");
    } finally {
      if (id === requestRef.current) setLoading(false);
    }
  }

  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => {
      const item = Array.from(event.clipboardData?.items || []).find(
        (entry) => entry.type.startsWith("image/")
      );
      const pasted = item?.getAsFile();
      if (pasted) void handleFile(pasted);
    };

    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    };
  }, []);

  async function handleClean() {
    if (!file || !scan || loading || cleaning) return;

    const id = requestRef.current;
    setCleaning(true);
    setError("");
    setVerification("idle");
    setCleanedBlob(null);

    // Local variable, not state: state would still hold the old value
    // inside catch and overwrite the GPS warning.
    let outcome: Verification = "failed";

    try {
      const output = await cleanImage(file, mode, scan);
      if (id !== requestRef.current) return;

      const cleanedFile = new File([output], outputName(file.type), {
        type: output.type,
      });

      let after: ScanResult;
      try {
        after = await scanImage(cleanedFile);
      } catch {
        throw new Error("Output verification failed. Download blocked.");
      }

      if (id !== requestRef.current) return;

      if (after.gps) {
        outcome = "gps-found";
        throw new Error("GPS coordinates remain in the cleaned image. Download blocked.");
      }

      if (mode === "all" && after.privateFields.length > 0) {
        throw new Error(
          `Readable metadata remains: ${after.privateFields.slice(0, 5).join(", ")}. Download blocked.`
        );
      }

      if (file.type === "image/jpeg" && after.orientation !== scan.orientation) {
        throw new Error("Image orientation verification failed. Download blocked.");
      }

      setCleanedBlob(output);
      setVerification("passed");
    } catch (e) {
      if (id !== requestRef.current) return;
      setVerification(outcome);
      setError(e instanceof Error ? e.message : "Cleaning failed.");
    } finally {
      if (id === requestRef.current) setCleaning(false);
    }
  }

  function download() {
    if (!downloadAllowed || !cleanedBlob || !file) return;
    const url = URL.createObjectURL(cleanedBlob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = outputName(file.type);
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

  const mapUrl =
    scan?.gps && scan.latitude !== undefined && scan.longitude !== undefined
      ? `https://www.google.com/maps?q=${encodeURIComponent(
          `${scan.latitude},${scan.longitude}`
        )}`
      : "";

  const isZeroZero = scan?.gps && scan.latitude === 0 && scan.longitude === 0;
  const risk = scan?.gps ? 9 : scan?.privateFields.length ? 4 : 1;

  return (
    <main className="min-h-screen bg-[#f7f7fb] text-[#17152b]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
        <header className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-bold tracking-wide text-violet-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            PRIVATE · FREE · BROWSER-BASED
          </div>

          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
            Photo Privacy Checker
            <span className="block bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
              &amp; Metadata Cleaner
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Check your photos for hidden location and personal information.
            Remove supported metadata before sharing pictures online.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3 text-xs font-medium text-slate-500">
            <span>✓ No account</span>
            <span>✓ No server upload</span>
            <span>✓ Processed on your device</span>
          </div>
        </header>

        <section className="mx-auto mt-10 max-w-3xl rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_15px_60px_rgba(35,20,80,0.07)] sm:p-8">
          {!file ? (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                void handleFile(e.dataTransfer.files?.[0]);
              }}
              className="group flex min-h-[260px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/50 px-5 text-center transition hover:border-violet-400 hover:bg-violet-50"
            >
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
                📷
              </div>
              <span className="text-lg font-extrabold">Choose a photo to check</span>
              <span className="mt-2 text-sm text-slate-500">
                JPG, PNG or WebP · Maximum 10 MB
              </span>
              <span className="mt-1 text-xs text-slate-400">
                Drag and drop, or paste a copied image
              </span>
              <span className="mt-5 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition group-hover:bg-violet-700">
                Select Photo
              </span>
            </button>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold">Selected photo</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {formatBytes(file.size)} · {file.type}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Remove photo
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview}
                  alt="Selected photo preview"
                  className="mx-auto max-h-[360px] w-full object-contain"
                />
              </div>

              {loading && (
                <div className="mt-6 rounded-xl bg-violet-50 p-5 text-center text-sm font-semibold text-violet-700">
                  Scanning photo metadata...
                </div>
              )}

              {scan && !loading && (
                <div className="mt-6">
                  <div
                    className={`rounded-2xl border p-5 ${
                      scan.gps
                        ? "border-red-200 bg-red-50"
                        : "border-emerald-200 bg-emerald-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{scan.gps ? "⚠️" : "✓"}</span>
                      <div>
                        <p
                          className={`text-lg font-black ${
                            scan.gps ? "text-red-700" : "text-emerald-700"
                          }`}
                        >
                          {scan.gps ? "LOCATION MILI" : "No GPS location detected"}
                        </p>
                        <p className="mt-1 text-xs text-slate-600">
                          {scan.gps
                            ? "Readable GPS coordinates were found in this photo."
                            : "No readable GPS coordinates were found in the scan."}
                        </p>
                      </div>
                    </div>

                    {scan.gps && (
                      <div className="mt-4 rounded-xl border border-red-200 bg-white p-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-red-600">
                          Detected coordinates
                        </p>
                        <p className="mt-2 break-all font-mono text-sm font-semibold text-slate-800">
                          {scan.latitude}, {scan.longitude}
                        </p>

                        {isZeroZero && (
                          <p className="mt-2 text-xs leading-5 text-amber-700">
                            Ye 0, 0 hai. Kuch phone location na milne par yahi likh
                            dete hain, to ye asli jagah nahi bhi ho sakti.
                          </p>
                        )}

                        <a
                          href={mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex rounded-lg bg-red-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700"
                        >
                          View on Google Maps ↗
                        </a>
                        <p className="mt-3 text-xs leading-5 text-slate-500">
                          Map par click karne se ye coordinates Google ko bheje
                          jayenge. Location share nahi karna chahte to click na karein.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs text-slate-500">Privacy risk</p>
                      <p className="mt-1 text-2xl font-black">{risk}/10</p>
                      <p className="mt-1 text-[11px] text-slate-500">Indicative score</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs text-slate-500">Metadata fields</p>
                      <p className="mt-1 text-2xl font-black">{scan.fields.length}</p>
                      <p className="mt-1 text-[11px] text-slate-500">Readable fields found</p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl border border-slate-200 p-4">
                    <p className="mb-3 text-sm font-extrabold">Information found</p>
                    <div className="space-y-2 text-sm">
                      {[
                        ["GPS location", scan.gps ? "Detected" : "Not detected"],
                        ["Camera brand", scan.make || "Not detected"],
                        ["Camera model", scan.model || "Not detected"],
                        ["Date taken", scan.date || "Not detected"],
                        ["Software", scan.software || "Not detected"],
                        [
                          "Image dimensions",
                          scan.width && scan.height
                            ? `${scan.width} × ${scan.height}`
                            : "Not detected",
                        ],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-start justify-between gap-4 border-b border-slate-100 pb-2 last:border-0 last:pb-0"
                        >
                          <span className="text-slate-500">{label}</span>
                          <span className="max-w-[55%] break-words text-right font-semibold text-slate-800">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-sm font-extrabold">Choose cleaning mode</p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => {
                          setMode("location");
                          setCleanedBlob(null);
                          setVerification("idle");
                          setError("");
                        }}
                        className={`rounded-xl border p-4 text-left transition ${
                          mode === "location"
                            ? "border-violet-500 bg-violet-50 ring-2 ring-violet-100"
                            : "border-slate-200 hover:border-violet-200"
                        }`}
                      >
                        <span className="text-sm font-extrabold">Remove location</span>
                        <span className="mt-2 block text-xs leading-5 text-slate-500">
                          Removes supported embedded metadata. JPEG camera and date
                          details are retained.
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setMode("all");
                          setCleanedBlob(null);
                          setVerification("idle");
                          setError("");
                        }}
                        className={`rounded-xl border p-4 text-left transition ${
                          mode === "all"
                            ? "border-violet-500 bg-violet-50 ring-2 ring-violet-100"
                            : "border-slate-200 hover:border-violet-200"
                        }`}
                      >
                        <span className="text-sm font-extrabold">
                          Remove all supported metadata
                        </span>
                        <span className="mt-2 block text-xs leading-5 text-slate-500">
                          Removes supported EXIF, GPS, XMP, IPTC, comments and
                          metadata chunks.
                        </span>
                      </button>
                    </div>

                    {file.type !== "image/jpeg" && mode === "location" && (
                      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                        PNG and WebP cleaning removes supported metadata rather than
                        selectively retaining camera or date details.
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={handleClean}
                      disabled={cleaning || loading}
                      className="mt-5 flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-violet-200 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {cleaning
                        ? "Cleaning and verifying..."
                        : mode === "all"
                        ? "Remove All Supported Metadata"
                        : "Remove Location"}
                    </button>
                  </div>

                  {verification === "passed" && cleanedBlob && (
                    <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                      <p className="text-lg font-black text-emerald-800">
                        ✓ Verification passed
                      </p>
                      <p className="mt-2 text-sm leading-6 text-emerald-800">
                        No readable GPS coordinates were detected after cleaning.
                        {mode === "all"
                          ? " No remaining supported private metadata fields were detected."
                          : " The supported metadata checks passed."}{" "}
                        Review the downloaded image before sharing.
                      </p>
                      <button
                        type="button"
                        onClick={download}
                        disabled={!downloadAllowed}
                        className="mt-4 w-full rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-extrabold text-white hover:bg-emerald-700 disabled:opacity-50"
                      >
                        Download {outputName(file.type)}
                      </button>
                    </div>
                  )}

                  {verification === "gps-found" && (
                    <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
                      GPS location was still detected. Download has been blocked.
                    </div>
                  )}

                  {verification === "failed" && (
                    <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800">
                      Verification failed. Download is blocked. Please try another image.
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(event) => void handleFile(event.target.files?.[0])}
          />

          {error && (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}
        </section>

        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-center text-2xl font-black">
            Your photos can reveal more than you think
          </h2>
          <p className="mt-3 text-center text-sm leading-7 text-slate-600">
            Image metadata is extra information stored alongside a picture.
            It may include details about the device, time and location.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { icon: "📍", title: "GPS location", desc: "Coordinates may reveal where a photo was taken." },
              { icon: "📱", title: "Device details", desc: "Some photos contain camera or phone information." },
              { icon: "🕒", title: "Date and time", desc: "Metadata may include when a photo was captured." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="text-2xl">{item.icon}</span>
                <h3 className="mt-3 text-sm font-extrabold">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-12 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-black">Frequently asked questions</h2>
          <div className="mt-5 space-y-5">
            {[
              ["Does this tool upload my photo?", "No. This tool processes the selected image locally in your browser. It does not upload the photo to the NEXORA server."],
              ["Will removing metadata reduce image quality?", "The cleaner does not intentionally re-encode the compressed image data. JPEG image data is retained, and PNG/WebP image chunks are preserved."],
              ["Does it support HEIC images?", "Not yet. Currently supported formats are JPG, PNG and WebP."],
              ["Does a clean scan guarantee complete privacy?", "No. The verification checks supported, readable metadata structures. It cannot guarantee that every possible custom or unknown private data structure has been removed."],
              ["Do messaging apps remove photo metadata?", "Some apps compress or strip metadata, but behaviour varies by app and sharing method. Sending a photo as a document or by email can keep metadata. Do not rely on messaging apps as your only protection."],
            ].map(([question, answer]) => (
              <div key={question}>
                <h3 className="text-sm font-bold">{question}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-6 text-slate-500">
          NEXORA processes supported image files in your browser. Metadata
          detection and removal depend on the image format and its internal
          structure. Always review sensitive photos before sharing.
        </p>
      </div>
    </main>
  );
}
