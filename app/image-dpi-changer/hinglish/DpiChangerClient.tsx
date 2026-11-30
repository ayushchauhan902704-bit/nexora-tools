"use client";

import { useRef, useState } from "react";

const MAX_FILE_SIZE = 30 * 1024 * 1024;
const MAX_PIXELS = 40000000;
const MIN_DPI = 10;
const MAX_DPI = 1200;

const TOOL_URL =
  "https://thenexoratools.com/image-dpi-changer-hinglish";

const ENGLISH_TOOL_URL =
  "https://thenexoratools.com/image-dpi-changer";

const HEIC_SCRIPT =
  "https://cdnjs.cloudflare.com/ajax/libs/heic2any/0.0.4/heic2any.min.js";

function formatBytes(b: number) {
  if (b < 1024) return b + " bytes";
  if (b < 1024 * 1024)
    return (b / 1024).toFixed(1) + " KB";

  return (
    (b / (1024 * 1024)).toFixed(2) +
    " MB"
  );
}

function trackEvent(
  name: string,
  params: Record<string, any> = {}
) {
  if (
    typeof window !== "undefined" &&
    (window as any).gtag
  ) {
    (window as any).gtag(
      "event",
      name,
      params
    );
  }
}

function crc32(bytes: Uint8Array) {
  let crc = 0xffffffff;

  for (
    let i = 0;
    i < bytes.length;
    i++
  ) {
    crc ^= bytes[i];

    for (
      let j = 0;
      j < 8;
      j++
    ) {
      crc =
        (crc >>> 1) ^
        (0xedb88320 &
          -(crc & 1));
    }
  }

  return (
    crc ^ 0xffffffff
  ) >>> 0;
}

function writeU32(
  b: Uint8Array,
  o: number,
  v: number
) {
  b[o] =
    (v >>> 24) & 255;

  b[o + 1] =
    (v >>> 16) & 255;

  b[o + 2] =
    (v >>> 8) & 255;

  b[o + 3] =
    v & 255;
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

function makePhys(
  dpi: number
) {
  const ppm =
    Math.round(
      dpi / 0.0254
    );

  const c =
    new Uint8Array(21);

  writeU32(
    c,
    0,
    9
  );

  c.set(
    [
      112,
      72,
      89,
      115,
    ],
    4
  );

  writeU32(
    c,
    8,
    ppm
  );

  writeU32(
    c,
    12,
    ppm
  );

  c[16] = 1;

  writeU32(
    c,
    17,
    crc32(
      c.subarray(
        4,
        17
      )
    )
  );

  return c;
}

function updateJpeg(
  buffer: ArrayBuffer,
  dpi: number
) {
  const src =
    new Uint8Array(
      buffer
    );

  if (
    src.length < 4 ||
    src[0] !== 255 ||
    src[1] !== 216
  ) {
    throw new Error(
      "Invalid JPEG file."
    );
  }

  const density =
    Math.min(
      65535,
      Math.max(
        1,
        Math.round(dpi)
      )
    );

  let pos = 2;

  while (
    pos + 4 <=
      src.length &&
    src[pos] === 255
  ) {
    const marker =
      src[pos + 1];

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
      pos +
        2 +
        len >
        src.length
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
      const out =
        src.slice();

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

    pos +=
      2 + len;
  }

  const jfif =
    new Uint8Array([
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

  const res =
    new Uint8Array(
      src.length +
        jfif.length
    );

  res.set(
    src.subarray(
      0,
      2
    ),
    0
  );

  res.set(
    jfif,
    2
  );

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
  const src =
    new Uint8Array(
      buffer
    );

  const sig =
    Array.from(
      "\x89PNG\r\n\x1a\n",
      (c) =>
        c.charCodeAt(0)
    );

  if (
    src.length < 33 ||
    !sig.every(
      (v, i) =>
        src[i] === v
    )
  ) {
    throw new Error(
      "Invalid PNG file."
    );
  }

  const parts:
    Uint8Array[] = [
      src.subarray(
        0,
        8
      ),
    ];

  let pos = 8;
  let inserted = false;
  let foundH = false;
  let foundE = false;

  while (
    pos + 12 <=
    src.length
  ) {
    const len =
      readU32(
        src,
        pos
      );

    if (
      len >
      src.length -
        pos -
        12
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
      pos +
      12 +
      len;

    if (
      type === "IHDR"
    ) {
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
          makePhys(
            dpi
          )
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

    if (
      type === "IEND"
    ) {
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

  if (
    pos < src.length
  ) {
    parts.push(
      src.subarray(pos)
    );
  }

  const total =
    parts.reduce(
      (
        sum,
        part
      ) =>
        sum +
        part.length,
      0
    );

  const res =
    new Uint8Array(
      total
    );

  let off = 0;

  for (
    const part of parts
  ) {
    res.set(
      part,
      off
    );

    off +=
      part.length;
  }

  return res;
}

export default function DpiChangerClient() {
  const [file, setFile] =
    useState<File | null>(
      null
    );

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
    useState<Blob | null>(
      null
    );

  const [format, setFormat] =
    useState("");

  const [w, setW] =
    useState(0);

  const [h, setH] =
    useState(0);

  const inputRef =
    useRef<HTMLInputElement>(
      null
    );

  const previewUrlRef =
    useRef<string>("");

  const loadScript = (
    src: string
  ) =>
    new Promise<void>(
      (
        resolve,
        reject
      ) => {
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
            () =>
              resolve(),
            {
              once: true,
            }
          );

          existing.addEventListener(
            "error",
            () =>
              reject(
                new Error(
                  "The HEIC converter could not be loaded."
                )
              ),
            {
              once: true,
            }
          );

          return;
        }

        const script =
          document.createElement(
            "script"
          );

        script.src = src;
        script.async = true;
        script.dataset.heic =
          "true";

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

  const getType = (
    f: File
  ) => {
    const name =
      f.name.toLowerCase();

    const type =
      f.type.toLowerCase();

    if (
      type ===
        "image/png" ||
      name.endsWith(
        ".png"
      )
    ) {
      return "png";
    }

    if (
      type ===
        "image/jpeg" ||
      name.endsWith(
        ".jpg"
      ) ||
      name.endsWith(
        ".jpeg"
      )
    ) {
      return "jpeg";
    }

    if (
      type.includes(
        "heic"
      ) ||
      type.includes(
        "heif"
      ) ||
      name.endsWith(
        ".heic"
      ) ||
      name.endsWith(
        ".heif"
      )
    ) {
      return "heic";
    }

    return "unsupported";
  };

  const clearPreview =
    () => {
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

  const normalizeDpi =
    (value: string) => {
      const parsed =
        Number.parseInt(
          value,
          10
        );

      if (
        !Number.isFinite(
          parsed
        )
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

  const handleDpiChange =
    (
      value: string
    ) => {
      setCustomDpi(
        value
      );

      if (
        value === ""
      ) {
        return;
      }

      const normalized =
        normalizeDpi(
          value
        );

      if (
        normalized !==
        null
      ) {
        setDpi(
          normalized
        );
      }
    };

  const handleDpiBlur =
    () => {
      const normalized =
        normalizeDpi(
          customDpi
        );

      if (
        normalized ===
        null
      ) {
        setCustomDpi(
          String(dpi)
        );

        return;
      }

      setDpi(
        normalized
      );

      setCustomDpi(
        String(
          normalized
        )
      );
    };

  const onFile =
    async (
      f:
        | File
        | undefined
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
      setProcessing(
        true
      );
      setProgress(10);

      trackEvent(
        "dpi_hinglish_tool_started",
        {
          file_type:
            f.type ||
            "unknown",

          file_size_mb:
            Number(
              (
                f.size /
                (1024 *
                  1024)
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
            "Please 30 MB se chhoti image select karein."
          );
        }

        if (
          f.size === 0
        ) {
          throw new Error(
            "Selected file empty hai."
          );
        }

        const type =
          getType(f);

        if (
          type ===
          "unsupported"
        ) {
          throw new Error(
            "Sirf JPG, PNG ya HEIC files supported hain."
          );
        }

        let working:
          Blob = f;

        let fmt = type;

        if (
          type ===
          "heic"
        ) {
          setStatus(
            "HEIC image ko JPG mein convert kiya ja raha hai..."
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
            !(
              b instanceof
              Blob
            ) ||
            b.size ===
              0
          ) {
            throw new Error(
              "HEIC image convert nahi ho paayi."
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
                    "Browser is image ko read nahi kar paaya."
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
            "Image dimensions detect nahi ho paayi."
          );
        }

        if (
          iw * ih >
          MAX_PIXELS
        ) {
          throw new Error(
            "Ye image bahut large hai. Please smaller image choose karein."
          );
        }

        const previewUrl =
          URL.createObjectURL(
            working
          );

        previewUrlRef.current =
          previewUrl;

        setFile(f);
        setBlob(
          working
        );
        setFormat(
          fmt
        );
        setW(iw);
        setH(ih);
        setPreview(
          previewUrl
        );

        setMeta(
          `${iw} × ${ih} pixels • ${formatBytes(
            f.size
          )}${
            type ===
            "heic"
              ? " • JPG mein converted"
              : ""
          }`
        );

        setReady(true);
        setProgress(
          100
        );

        setStatus(
          "Aapki image ready hai. DPI select karke Download par click karein."
        );

        setIsSuccess(
          true
        );

        trackEvent(
          "dpi_hinglish_image_loaded",
          {
            image_format:
              fmt,
            width: iw,
            height: ih,
          }
        );
      } catch (
        e: any
      ) {
        const message =
          e?.message ||
          "Image load nahi ho paayi.";

        setStatus(
          message
        );

        setIsSuccess(
          false
        );

        setReady(
          false
        );

        setProgress(
          0
        );

        trackEvent(
          "dpi_hinglish_tool_error",
          {
            error_message:
              message,
          }
        );
      } finally {
        setProcessing(
          false
        );

        if (
          inputRef.current
        ) {
          inputRef.current.value =
            "";
        }
      }
    };

  const download =
    async () => {
      if (
        !ready ||
        !blob
      ) {
        setStatus(
          "Pehle image upload karein."
        );

        setIsSuccess(
          false
        );

        return;
      }

      const normalized =
        normalizeDpi(
          customDpi
        );

      if (
        normalized ===
          null ||
        !Number.isInteger(
          normalized
        )
      ) {
        setStatus(
          "Please 10 se 1200 DPI ke beech whole number enter karein."
        );

        setIsSuccess(
          false
        );

        return;
      }

      setDpi(
        normalized
      );

      setCustomDpi(
        String(
          normalized
        )
      );

      setStatus("");
      setProcessing(
        true
      );
      setProgress(
        20
      );

      trackEvent(
        "dpi_hinglish_processing_started",
        {
          dpi: normalized,
          image_format:
            format,
        }
      );

      try {
        const buffer =
          await blob.arrayBuffer();

        setProgress(
          60
        );

        let result:
          Uint8Array;

        let mime: string;
        let ext: string;

        if (
          format ===
          "png"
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

        setProgress(
          90
        );

        const resultBuffer =
          new ArrayBuffer(
            result.byteLength
          );

        new Uint8Array(
          resultBuffer
        ).set(result);

        const finalBlob =
          new Blob(
            [
              resultBuffer,
            ],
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

        setProgress(
          100
        );

        setStatus(
          `Done! Aapki ${normalized} DPI image ready hai.`
        );

        setIsSuccess(
          true
        );

        trackEvent(
          "dpi_hinglish_image_download",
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
      } catch (
        e: any
      ) {
        const message =
          e?.message ||
          "Image create nahi ho paayi.";

        setStatus(
          message
        );

        setIsSuccess(
          false
        );

        setProgress(
          0
        );

        trackEvent(
          "dpi_hinglish_tool_error",
          {
            error_message:
              message,
            stage:
              "download",
          }
        );
      } finally {
        setProcessing(
          false
        );
      }
    };

  const clearAll =
    () => {
      clearPreview();

      setFile(null);
      setPreview("");
      setMeta("");
      setBlob(null);
      setFormat("");
      setW(0);
      setH(0);
      setStatus("");
      setCustomDpi(
        "300"
      );
      setDpi(300);
      setReady(false);
      setProgress(0);
      setProcessing(
        false
      );

      trackEvent(
        "dpi_hinglish_tool_reset"
      );
    };

  const setQuickDpi =
    (
      value: number
    ) => {
      setDpi(value);

      setCustomDpi(
        String(value)
      );

      trackEvent(
        "dpi_hinglish_quick_select",
        {
          dpi: value,
        }
      );
    };

  const shareTool =
    async () => {
      const text =
        `Photo ko 300 DPI / 600 DPI mein change karein - ${TOOL_URL}`;

      try {
        if (
          navigator.share
        ) {
          await navigator.share(
            {
              title:
                "Image DPI Changer",
              text,
              url: TOOL_URL,
            }
          );
        } else {
          await navigator.clipboard.writeText(
            TOOL_URL
          );

          setStatus(
            "Link copy ho gaya! Friends ke saath share karein."
          );

          setIsSuccess(
            true
          );
        }
      } catch {
        try {
          await navigator.clipboard.writeText(
            TOOL_URL
          );

          setStatus(
            "Link copy ho gaya!"
          );

          setIsSuccess(
            true
          );
        } catch {}
      }

      trackEvent(
        "dpi_hinglish_share_clicked"
      );
    };

  const whatsappText =
    `Photo ko 300 DPI / 600 DPI mein free change karein - ${TOOL_URL}`;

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
            Photo DPI Change Karein Online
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
            JPG, PNG ya HEIC photo ka DPI 10 se 1200 tak change karein.
            <br />
            Browser mein directly DPI metadata update karein.
          </p>
        </div>

        {/* ENGLISH VERSION LINK */}

        <div
          style={{
            textAlign:
              "center",
            marginBottom: 14,
          }}
        >
          <a
            href="/image-dpi-changer"
            style={{
              display:
                "inline-block",
              fontSize: 11,
              color:
                "#2563eb",
              fontWeight: 700,
              textDecoration:
                "none",
              padding:
                "7px 11px",
              border:
                "1px solid #bfdbfe",
              borderRadius:
                999,
              background:
                "#eff6ff",
            }}
          >
            English Version →
          </a>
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
            Apni Photo Upload Karein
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
            aria-label="JPG, PNG ya HEIC image upload karein"
            aria-disabled={
              processing
            }
            onKeyDown={(
              e
            ) => {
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
                alt="Uploaded photo DPI editing preview"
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
                  Photo Upload Karne Ke Liye Tap Karein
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
              {meta} •{" "}
              {file.name}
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
                DPI enter karein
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
                placeholder="DPI enter karein: 10-1200"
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
              10 se 1200 ke beech whole number enter karein.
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
                (
                  value
                ) => (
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
                        "dpi_hinglish_quick_select",
                        {
                          dpi: value,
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
            DPI change karne se print-density metadata update hota hai. Isse pixels ya image ki actual detail increase nahi hoti.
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
                  : "Download se pehle image upload karein"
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
              aria-label="Uploaded image clear karein"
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
              aria-label="Image DPI Changer share karein"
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
              🔗 Tool Share Karein
            </button>

            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                whatsappText
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp par Image DPI Changer share karein"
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
            🔒 Aapki image browser mein process hoti hai. DPI processing ke liye image NEXORA par upload nahi hoti.
          </p>
        </div>

        {/* SEO CONTENT */}

        <section
          aria-label="Image DPI Changer Hinglish information"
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
              Is free Image DPI Changer se aap photo ya image ka DPI 10 se 1200 DPI tak change kar sakte hain. Agar kisi printing service, document form, photo requirement ya application mein specific DPI manga gaya hai, to aap yahan required DPI set karke image download kar sakte hain.
            </p>

            <p
              style={{
                margin:
                  "0 0 10px",
              }}
            >
              JPG, PNG, HEIC aur HEIF images supported hain. Aap 300 DPI, 600 DPI, 1200 DPI ya apna custom DPI value enter kar sakte hain.
            </p>

            <p
              style={{
                margin: 0,
              }}
            >
              DPI metadata browser mein directly change hota hai. Account ki zarurat nahi hai aur downloaded image mein intentional NEXORA watermark add nahi kiya jata.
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
              Photo DPI 300, 600 Ya 1200 Kaise Change Karein?
            </h2>

            <p
              style={{
                margin:
                  "0 0 10px",
              }}
            >
              Agar aapko photo ko 300 DPI, 600 DPI ya 1200 DPI karna hai, to image upload karein, required DPI select karein aur Download button par click karein.
            </p>

            <ul
              style={{
                margin:
                  "0 0 0 18px",
                padding: 0,
              }}
            >
              <li>Photo ko 300 DPI mein change karein.</li>
              <li>Image ko 600 DPI mein change karein.</li>
              <li>Image ko 1200 DPI mein set karein.</li>
              <li>JPG ka DPI change karein.</li>
              <li>PNG ka DPI metadata change karein.</li>
              <li>HEIC photo ko JPG mein convert karke DPI set karein.</li>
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
              DPI Kya Hota Hai?
            </h2>

            <p
              style={{
                margin:
                  "0 0 10px",
              }}
            >
              DPI ka full form <b>dots per inch</b> hai. Ye commonly print density ke liye use hota hai aur image ke andar metadata ke form mein store ho sakta hai. Printing ya document workflow mein kabhi-kabhi 300 DPI ya 600 DPI jaise specific values maangi ja sakti hain.
            </p>

            <p
              style={{
                margin: 0,
              }}
            >
              DPI aur image ke pixel dimensions alag cheezein hain. Sirf DPI change karne se image mein naye pixels add nahi hote aur image ki actual detail increase nahi hoti.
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
              Image DPI Online Kaise Change Karein?
            </h2>

            <ol
              style={{
                margin:
                  "0 0 0 18px",
                padding: 0,
              }}
            >
              <li>Apni JPG, PNG ya HEIC image upload karein.</li>
              <li>10 se 1200 ke beech required DPI enter karein.</li>
              <li>300 DPI, 600 DPI ya koi custom value select karein.</li>
              <li>Download button par click karein.</li>
              <li>Updated image apne device mein save karein.</li>
            </ol>

            <p
              style={{
                margin:
                  "10px 0 0",
              }}
            >
              Sirf DPI metadata change hone par image ki pixel width aur height same rehti hai.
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
              Photo Ko 300 DPI Kaise Karein?
            </h2>

            <p
              style={{
                margin: 0,
              }}
            >
              Apni photo upload karein, DPI field mein <b>300</b> enter karein ya 300 DPI preset select karein. Uske baad Download button par click karein. Tool stored DPI metadata ko update karta hai aur original pixel dimensions ko change nahi karta.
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
              Image Ko 600 DPI Kaise Karein?
            </h2>

            <p
              style={{
                margin: 0,
              }}
            >
              Image upload karein aur 600 DPI preset select karein, ya DPI field mein 600 enter karein. Processing complete hone ke baad updated image download karein.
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
              JPG, PNG Aur HEIC DPI Support
            </h2>

            <p
              style={{
                margin:
                  "0 0 10px",
              }}
            >
              Ye Image DPI Changer JPG, JPEG, PNG, HEIC aur HEIF images support karta hai. JPG files mein JFIF density information aur PNG files mein physical pixel density metadata update kiya ja sakta hai.
            </p>

            <p
              style={{
                margin: 0,
              }}
            >
              HEIC aur HEIF images ko browser mein JPG mein convert kiya jata hai, uske baad DPI metadata process hota hai. Isliye HEIC ka final download JPG format mein hota hai.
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
              Image DPI Changer Ke Features
            </h2>

            <ul
              style={{
                margin:
                  "0 0 0 18px",
                padding: 0,
              }}
            >
              <li>10 se 1200 DPI tak image DPI change karein.</li>
              <li>Custom whole-number DPI enter karein.</li>
              <li>72, 150, 200, 300, 350, 600 aur 1200 DPI presets.</li>
              <li>JPG aur JPEG support.</li>
              <li>PNG support.</li>
              <li>HEIC aur HEIF support.</li>
              <li>Browser-based DPI processing.</li>
              <li>Account ki zarurat nahi.</li>
              <li>Intentional watermark nahi.</li>
              <li>Original pixel dimensions unchanged rehte hain.</li>
              <li>Mobile aur desktop browser support.</li>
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
              Kya DPI Change Karne Se Image Quality Improve Hoti Hai?
            </h2>

            <p
              style={{
                margin: 0,
              }}
            >
              Sirf DPI change karne se image quality automatically improve nahi hoti. DPI metadata change karne se naye pixels ya missing image detail create nahi hoti. Printing ke liye image ke pixel dimensions aur physical print size bhi important hote hain.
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
                      Common Use
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {[
                    [
                      "72 DPI",
                      "Common digital aur screen workflows",
                    ],
                    [
                      "150 DPI",
                      "Basic print workflows",
                    ],
                    [
                      "200 DPI",
                      "Kuch document aur print workflows",
                    ],
                    [
                      "300 DPI",
                      "Common high-quality print setting",
                    ],
                    [
                      "350 DPI",
                      "Kuch photo aur print requirements",
                    ],
                    [
                      "600 DPI",
                      "Higher-resolution print workflows",
                    ],
                    [
                      "1200 DPI",
                      "Specialized high-resolution workflows",
                    ],
                  ].map(
                    ([
                      value,
                      use,
                    ]) => (
                      <tr
                        key={
                          value
                        }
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
              Agar aapko supported image ka stored DPI value change karna hai, to ye tool simple Image DPI Converter ki tarah bhi use kiya ja sakta hai. Image upload karein, required DPI choose karein aur updated image download karein.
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
              Quick DPI Change
            </h2>

            <p
              style={{
                margin:
                  "0 0 12px",
              }}
            >
              Common DPI value select karke DPI field ko instantly set karein.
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
                  "Photo Ko 300 DPI Karein",
                  300,
                  "Printing aur documents ke liye",
                ],
                [
                  "Image Ko 600 DPI Karein",
                  600,
                  "High-quality print ke liye",
                ],
                [
                  "Image Ko 1200 DPI Karein",
                  1200,
                  "Specialized print ke liye",
                ],
                [
                  "JPG DPI Change Karein",
                  300,
                  "JPG / JPEG DPI changer",
                ],
                [
                  "PNG DPI Change Karein",
                  300,
                  "PNG DPI metadata",
                ],
                [
                  "HEIC to JPG + DPI",
                  300,
                  "HEIC convert + DPI set",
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
                "Image DPI Changer kya hai?",
                "Image DPI Changer ek tool hai jo supported image file ke DPI ya print-density metadata ko update karta hai. Ye printing, documents aur photo requirements ke liye useful ho sakta hai.",
              ],
              [
                "Image DPI online kaise change karein?",
                "JPG, PNG ya HEIC image upload karein, 10 se 1200 ke beech DPI enter karein aur Download button par click karein. DPI metadata browser mein update hota hai.",
              ],
              [
                "Photo ko 300 DPI kaise karein?",
                "Photo upload karein aur 300 DPI preset select karein ya manually 300 enter karein. Uske baad updated image download karein.",
              ],
              [
                "Image ko 600 DPI kaise karein?",
                "600 DPI preset select karein ya DPI field mein 600 enter karein aur Download button par click karein.",
              ],
              [
                "Kya image ko 1200 DPI kar sakte hain?",
                "Haan. Tool 10 se 1200 DPI tak whole-number values support karta hai, isliye 1200 DPI bhi set kiya ja sakta hai.",
              ],
              [
                "Kya ye DPI changer free hai?",
                "Haan. NEXORA Image DPI Changer free hai aur account ki zarurat nahi hai.",
              ],
              [
                "Kya meri image server par upload hoti hai?",
                "DPI operation browser mein perform hota hai. NEXORA ko is DPI operation ke liye aapki image apne server par upload karne ki zarurat nahi hoti.",
              ],
              [
                "Kya DPI change karne se image resolution badhta hai?",
                "Nahi. DPI metadata aur pixel dimensions alag cheezein hain. Sirf DPI change karne se naye pixels ya additional image detail create nahi hoti.",
              ],
              [
                "Kya DPI change karne se photo ki quality improve hoti hai?",
                "Sirf DPI change karne se nahi. DPI metadata change karne se missing image detail create nahi hoti. Print quality image ke pixel dimensions aur physical print size par bhi depend karti hai.",
              ],
              [
                "Kya JPG supported hai?",
                "Haan. JPG aur JPEG images supported hain.",
              ],
              [
                "Kya PNG supported hai?",
                "Haan. PNG images supported hain aur unka physical pixel density metadata update kiya ja sakta hai.",
              ],
              [
                "Kya HEIC supported hai?",
                "Haan. HEIC aur HEIF images browser mein JPG mein convert ki ja sakti hain aur uske baad DPI metadata process hota hai.",
              ],
              [
                "Kya iPhone par Image DPI Changer use kar sakte hain?",
                "Haan. Tool modern mobile browsers ke liye designed hai aur supported iPhone aur Android browsers par use kiya ja sakta hai.",
              ],
              [
                "Kya downloaded image par watermark hota hai?",
                "Nahi. Tool downloaded result mein intentional NEXORA watermark add nahi karta.",
              ],
              [
                "Kya DPI change karne se image dimensions change hote hain?",
                "Nahi. Jab sirf DPI metadata change hota hai, image ki pixel width aur height same rehti hai.",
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

        {/* RELATED LINKS */}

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
            href="/image-dpi-changer"
            style={{
              textDecoration:
                "none",
              padding: 12,
              border:
                "1px solid #bfdbfe",
              borderRadius: 11,
              background:
                "#eff6ff",
              color:
                "#1d4ed8",
              fontWeight: 700,
              fontSize: 12,
              textAlign:
                "center",
            }}
          >
            English Image DPI Changer →
          </a>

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
            NEXORA Ke Saare Tools →
          </a>
        </div>
      </main>
    </div>
  );
}
