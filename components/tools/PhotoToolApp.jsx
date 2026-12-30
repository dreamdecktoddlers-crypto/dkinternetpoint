"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./photo-tool.css";

const MAX_PHOTOS = 3;
const MAX_QTY = 300;
const DPI = 300;
const DEFAULT_GAP = 1;

const DEFAULTS = {
  zoom: 1,
  brightness: 1.2,
  contrast: 1,
  sharpness: 0,
  cx: 0.5,
  cy: 0.5,
  qty: 2,
};

const PAPERS = {
  a4: { w: 210, h: 297, margin: 4, autoRotate: false },
  "4x6": { w: 101.6, h: 152.4, margin: 3, autoRotate: true },
  "5x7": { w: 127, h: 177.8, margin: 3, autoRotate: true },
};

const PHOTO_SIZES = [
  { value: "32x41", label: "Passport 3.2 × 4.1 cm (A4: 6 in a row)" },
  { value: "33x43", label: "Passport 3.3 × 4.3 cm (A4: 6 in a row)", gap: 0.5 },
  { value: "35x45", label: "Passport 3.5 × 4.5 cm (A4: 5 in a row)" },
  { value: "35x40", label: "3.5 × 4.0 cm" },
  { value: "32x37", label: "3.2 × 3.7 cm (old print size)" },
  { value: "25x35", label: "PAN 2.5 × 3.5 cm" },
  { value: "20x25", label: "Stamp 2.0 × 2.5 cm" },
  { value: "51x51", label: "Visa 2 × 2 inch" },
  { value: "custom", label: "Custom size" },
];

const SLIDERS = [
  { key: "zoom", label: "Zoom", min: 1, max: 4, step: 0.05 },
  { key: "brightness", label: "Brightness", min: 0.5, max: 2, step: 0.05 },
  { key: "contrast", label: "Contrast", min: 0.5, max: 2, step: 0.05 },
  { key: "sharpness", label: "Sharpness", min: 0, max: 2, step: 0.1 },
];

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function gridFor(w, h, margin, size) {
  const fit = (space, item) =>
    Math.max(0, Math.floor((space - 2 * margin + size.gap) / (item + size.gap) + 1e-6));
  const cols = fit(w, size.w);
  const rows = fit(h, size.h);
  return { w, h, cols, rows, count: cols * rows };
}

function cropBox(img, s, size) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const ratio = size.w / size.h;
  const w = Math.min(iw, ih * ratio) / s.zoom;
  const h = w / ratio;
  const cx = clamp(s.cx, w / 2 / iw, 1 - w / 2 / iw);
  const cy = clamp(s.cy, h / 2 / ih, 1 - h / 2 / ih);
  return { x: cx * iw - w / 2, y: cy * ih - h / 2, w, h, cx, cy };
}

function drawPhoto(canvas, img, s, size, border) {
  const W = (canvas.width = Math.round((size.w / 25.4) * DPI));
  const H = (canvas.height = Math.round((size.h / 25.4) * DPI));

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const crop = cropBox(img, s, size);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, H);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, W, H);

  const image = ctx.getImageData(0, 0, W, H);
  const d = image.data;

  const table = new Uint8ClampedArray(256);
  for (let i = 0; i < 256; i++) {
    table[i] = (Math.min(255, i * s.brightness) - 127.5) * s.contrast + 127.5;
  }
  for (let i = 0; i < d.length; i += 4) {
    d[i] = table[d[i]];
    d[i + 1] = table[d[i + 1]];
    d[i + 2] = table[d[i + 2]];
  }

  if (s.sharpness > 0) {
    const src = new Uint8ClampedArray(d);
    const a = s.sharpness / 2;
    const row = W * 4;
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const p = y * row + x * 4;
        for (let i = p; i < p + 3; i++) {
          d[i] =
            src[i] * (1 + 4 * a) -
            a * (src[i - 4] + src[i + 4] + src[i - row] + src[i + row]);
        }
      }
    }
  }
  ctx.putImageData(image, 0, 0);

  if (border) {
    const b = 4;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, W, b);
    ctx.fillRect(0, H - b, W, b);
    ctx.fillRect(0, 0, b, H);
    ctx.fillRect(W - b, 0, b, H);
  }
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(file.name));
    img.src = URL.createObjectURL(file);
  });
}

function isPhotoPending(p) {
  return Object.keys(DEFAULTS).some((key) => p.draft[key] !== p.applied[key]);
}

function PhotoCard({ photo, size, border, onUpdateDraft, onReset }) {
  const canvasRef = useRef(null);
  const lastPointerRef = useRef(null);
  const draft = photo.draft;
  const pending = isPhotoPending(photo);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.style.height = Math.min(220, (220 * size.h) / size.w) + "px";
    drawPhoto(canvas, photo.img, draft, size, border);
  }, [photo.img, draft, size, border]);

  const handlePointerDown = (e) => {
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!lastPointerRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const crop = cropBox(photo.img, draft, size);
    const dx =
      ((e.clientX - lastPointerRef.current.x) / canvas.clientWidth) *
      (crop.w / photo.img.naturalWidth);
    const dy =
      ((e.clientY - lastPointerRef.current.y) / canvas.clientHeight) *
      (crop.h / photo.img.naturalHeight);
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    onUpdateDraft(photo.id, {
      cx: clamp(draft.cx - dx, 0, 1),
      cy: clamp(draft.cy - dy, 0, 1),
    });
  };

  const stopPointer = () => {
    lastPointerRef.current = null;
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const nextZoom = clamp(draft.zoom * (e.deltaY < 0 ? 1.05 : 1 / 1.05), 1, 4);
    onUpdateDraft(photo.id, { zoom: nextZoom });
  };

  return (
    <div className={`card${pending ? " pending" : ""}`}>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopPointer}
        onPointerCancel={stopPointer}
        onWheel={handleWheel}
      />
      <p className="hint">Drag to move, scroll to zoom</p>

      {SLIDERS.map((s) => (
        <label key={s.key} className="slider">
          <span>
            {s.label}
            <b>{draft[s.key].toFixed(2)}</b>
          </span>
          <input
            type="range"
            min={s.min}
            max={s.max}
            step={s.step}
            value={draft[s.key]}
            onChange={(e) =>
              onUpdateDraft(photo.id, { [s.key]: parseFloat(e.target.value) })
            }
          />
        </label>
      ))}

      <div className="card-foot">
        <label className="field">
          Quantity
          <input
            type="number"
            min={1}
            max={MAX_QTY}
            value={draft.qty}
            onChange={(e) =>
              onUpdateDraft(
                photo.id,
                { qty: clamp(parseInt(e.target.value, 10) || 1, 1, MAX_QTY) },
                true
              )
            }
          />
        </label>
        <button type="button" className="btn light" onClick={() => onReset(photo.id)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default function PhotoToolApp() {
  const [photos, setPhotos] = useState([]);
  const [sizeVal, setSizeVal] = useState("33x43");
  const [customW, setCustomW] = useState(35);
  const [customH, setCustomH] = useState(45);
  const [paper, setPaper] = useState("a4");
  const [border, setBorder] = useState(true);
  const [isFull, setIsFull] = useState(false);
  const [message, setMessage] = useState("");

  const loadIdRef = useRef(0);
  const printAreaRef = useRef(null);
  const workCanvasRef = useRef(null);

  const photoSize = useMemo(() => {
    if (sizeVal === "custom") {
      return {
        w: clamp(parseFloat(customW) || 35, 10, 150),
        h: clamp(parseFloat(customH) || 45, 10, 150),
        gap: DEFAULT_GAP,
      };
    }
    const [w, h] = sizeVal.split("x").map(Number);
    const preset = PHOTO_SIZES.find((s) => s.value === sizeVal);
    return { w, h, gap: preset?.gap || DEFAULT_GAP };
  }, [sizeVal, customW, customH]);

  const grid = useMemo(() => {
    const p = PAPERS[paper];
    const portrait = gridFor(p.w, p.h, p.margin, photoSize);
    if (!p.autoRotate) return portrait;
    const landscape = gridFor(p.h, p.w, p.margin, photoSize);
    return landscape.count > portrait.count ? landscape : portrait;
  }, [paper, photoSize]);

  const handleFiles = async (e) => {
    const all = Array.from(e.target.files || []);
    e.target.value = "";
    if (!all.length) return;

    const id = ++loadIdRef.current;
    const results = await Promise.allSettled(all.slice(0, MAX_PHOTOS).map(loadImage));
    if (id !== loadIdRef.current) return;

    setPhotos((prev) => {
      prev.forEach((p) => URL.revokeObjectURL(p.img.src));
      return results
        .filter((r) => r.status === "fulfilled")
        .map((r, idx) => ({
          id: `${Date.now()}-${idx}`,
          img: r.value,
          draft: { ...DEFAULTS },
          applied: { ...DEFAULTS },
          beforeQty: null,
        }));
    });

    const notes = [];
    if (all.length > MAX_PHOTOS) {
      notes.push(
        `You can select only ${MAX_PHOTOS} photos at a time. The first ${MAX_PHOTOS} were used.`
      );
    }
    const failed = results
      .filter((r) => r.status === "rejected")
      .map((r) => r.reason.message);
    if (failed.length) {
      notes.push(`Could not open: ${failed.join(", ")}. Please use a JPG or PNG photo.`);
    }
    setMessage(notes.join(" "));
    setIsFull(false);
  };

  const updateDraft = useCallback((id, patch, endedFull = false) => {
    if (endedFull) setIsFull(false);
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, draft: { ...p.draft, ...patch } } : p))
    );
  }, []);

  const resetPhoto = useCallback((id) => {
    setPhotos((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, draft: { ...DEFAULTS, qty: p.draft.qty } } : p
      )
    );
  }, []);

  const submitChanges = () => {
    setPhotos((prev) =>
      prev.map((p) => (isPhotoPending(p) ? { ...p, applied: { ...p.draft } } : p))
    );
  };

  const toggleFullPage = () => {
    const nextFull = !isFull;
    setIsFull(nextFull);
    setPhotos((prev) =>
      prev.map((p, i) => {
        if (nextFull) {
          const share =
            Math.floor(grid.count / prev.length) + (i < grid.count % prev.length ? 1 : 0);
          const qty = Math.max(1, share);
          return {
            ...p,
            beforeQty: { draft: p.draft.qty, applied: p.applied.qty },
            draft: { ...p.draft, qty },
            applied: { ...p.applied, qty },
          };
        }
        const restored = p.beforeQty || { draft: DEFAULTS.qty, applied: DEFAULTS.qty };
        return {
          ...p,
          draft: { ...p.draft, qty: restored.draft },
          applied: { ...p.applied, qty: restored.applied },
        };
      })
    );
  };

  const resetAll = () => {
    if (photos.length && !confirm("Remove all photos and reset everything?")) return;
    loadIdRef.current += 1;
    photos.forEach((p) => URL.revokeObjectURL(p.img.src));
    setPhotos([]);
    setIsFull(false);
    setSizeVal("33x43");
    setCustomW(35);
    setCustomH(45);
    setPaper("a4");
    setBorder(true);
    setMessage("");
    window.scrollTo(0, 0);
  };

  const printSheet = async () => {
    if (printAreaRef.current) {
      const imgs = Array.from(printAreaRef.current.querySelectorAll("img"));
      await Promise.all(imgs.map((img) => img.decode().catch(() => {})));
    }
    window.print();
  };

  const pending = photos.some(isPhotoPending);
  const ready = photos.length > 0 && grid.count > 0;

  const sheetPages = useMemo(() => {
    if (!ready) return [];
    if (!workCanvasRef.current && typeof document !== "undefined") {
      workCanvasRef.current = document.createElement("canvas");
    }
    const workCanvas = workCanvasRef.current;
    if (!workCanvas) return [];

    const list = photos.flatMap((p) => {
      drawPhoto(workCanvas, p.img, p.applied, photoSize, border);
      const url = workCanvas.toDataURL("image/jpeg", 0.95);
      return Array(p.applied.qty).fill(url);
    });

    const usedWidth = grid.cols * photoSize.w + (grid.cols - 1) * photoSize.gap;
    const left = (grid.w - usedWidth) / 2;
    const usedHeight = grid.rows * photoSize.h + (grid.rows - 1) * photoSize.gap;
    const top = Math.min(6, (grid.h - usedHeight) / 2);

    const pages = [];
    for (let i = 0; i < list.length; i += grid.count) {
      const chunk = list.slice(i, i + grid.count).map((url, n) => ({
        url,
        x: left + (n % grid.cols) * (photoSize.w + photoSize.gap),
        y: top + Math.floor(n / grid.cols) * (photoSize.h + photoSize.gap),
      }));
      pages.push(chunk);
    }
    return pages;
  }, [ready, photos, photoSize, border, grid]);

  const totalPhotos = sheetPages.reduce((acc, pg) => acc + pg.length, 0);
  const summary = !ready
    ? photos.length
      ? "This photo size does not fit on the selected paper."
      : "No photos chosen yet."
    : `${totalPhotos} photos on ${sheetPages.length} ${
        sheetPages.length === 1 ? "page" : "pages"
      } (${grid.count} fit on one page)`;

  return (
    <div className="photo-tool-root">
      <style>{`@page { size: ${grid.w}mm ${grid.h}mm; margin: 0; }`}</style>

      <div className="no-print print:hidden">
        <Header />
      </div>

      <div className="photo-tool-main">
      <div className="bar">
        <div className="wrap tools">
          <div>
            <input
              type="file"
              id="file-input"
              accept="image/*"
              multiple
              onChange={handleFiles}
            />
            <label className="btn" htmlFor="file-input">
              Choose Photos (max 3)
            </label>
          </div>

          <label className="field">
            Photo size
            <select value={sizeVal} onChange={(e) => setSizeVal(e.target.value)}>
              {PHOTO_SIZES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>

          <label className="field custom" hidden={sizeVal !== "custom"}>
            Width (mm)
            <input
              type="number"
              min={10}
              max={150}
              value={customW}
              onChange={(e) => setCustomW(e.target.value)}
            />
          </label>

          <label className="field custom" hidden={sizeVal !== "custom"}>
            Height (mm)
            <input
              type="number"
              min={10}
              max={150}
              value={customH}
              onChange={(e) => setCustomH(e.target.value)}
            />
          </label>

          <label className="field">
            Paper
            <select value={paper} onChange={(e) => setPaper(e.target.value)}>
              <option value="a4">A4</option>
              <option value="4x6">4 × 6 inch</option>
              <option value="5x7">5 × 7 inch</option>
            </select>
          </label>

          <label className="check">
            <input
              type="checkbox"
              checked={border}
              onChange={(e) => setBorder(e.target.checked)}
            />{" "}
            Black border
          </label>

          <div className="actions">
            <button
              type="button"
              className="btn light"
              disabled={!ready}
              onClick={toggleFullPage}
            >
              {isFull ? "Undo full page" : "Full page"}
            </button>
            <button type="button" className="btn light" onClick={resetAll}>
              Reset all
            </button>
            <button
              type="button"
              className="btn submit"
              disabled={!pending}
              onClick={submitChanges}
            >
              Submit
            </button>
            <button
              type="button"
              className="btn"
              disabled={!ready || pending}
              onClick={printSheet}
            >
              Print
            </button>
          </div>
        </div>
        <p className={`wrap${pending ? " pending" : ""}`} id="status" role="status">
          {pending
            ? "Changes are not on the print sheet yet. Press Submit to apply them."
            : summary}
        </p>
      </div>

      <main className="wrap">
        <p id="message" role="alert">
          {message}
        </p>

        {photos.length === 0 && (
          <label id="empty" htmlFor="file-input">
            <b>Choose photos to start</b>
            You can select up to 3 photos at a time (JPG or PNG)
          </label>
        )}

        <div id="photo-row">
          {photos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              size={photoSize}
              border={border}
              onUpdateDraft={updateDraft}
              onReset={resetPhoto}
            />
          ))}
        </div>

        <h2 id="sheet-title" hidden={!ready}>
          Print sheet
        </h2>

        <div id="print-area" ref={printAreaRef}>
          {sheetPages.map((pg, pageIdx) => (
            <div
              key={pageIdx}
              className="page"
              style={{ "--w": grid.w, "--h": grid.h }}
            >
              {pg.map((item, imgIdx) => (
                <img
                  key={imgIdx}
                  src={item.url}
                  alt=""
                  style={{
                    "--x": item.x,
                    "--y": item.y,
                    "--pw": photoSize.w,
                    "--ph": photoSize.h,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </main>
      </div>

      <div className="no-print print:hidden">
        <Footer />
      </div>
    </div>
  );
}
