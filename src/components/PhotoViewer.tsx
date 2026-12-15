import { useEffect, useRef, useState } from "react";
import type { Photo } from "../types/photos";

/** Shows the photo, or a placeholder box if the file is missing. */
export function PhotoImg({ photo, className }: { photo: Photo; className: string }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [photo.src]);
  if (failed) return <div className={`ph ${className}`}>Photo coming soon</div>;
  return <img className={className} src={photo.src} alt={photo.alt} onError={() => setFailed(true)} />;
}

/**
 * Pop-up photo viewer. `index` is the photo being shown, or null when closed;
 * `onChange` is called with the new index (or null to close).
 */
export default function PhotoViewer({
  photos,
  index,
  onChange,
}: {
  photos: Photo[];
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open and close the native dialog in step with `index`.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const step = (dir: 1 | -1) => {
    if (index !== null) onChange((index + dir + photos.length) % photos.length);
  };

  const current = index !== null ? photos[index] : null;

  return (
    <dialog
      ref={dialogRef}
      className="photo-viewer"
      aria-label="Photo viewer"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      // Clicking the dark backdrop (the dialog itself, outside the inner frame) closes it.
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
    >
      {current && (
        <div className="photo-viewer-frame">
          <div className="photo-viewer-head">
            <p className="photo-viewer-title">{current.caption ?? current.alt}</p>
            <button type="button" className="photo-viewer-close" aria-label="Close" onClick={() => onChange(null)}>
              ×
            </button>
          </div>
          <PhotoImg photo={current} className="photo-viewer-img" />
          <div className="photo-viewer-bar">
            <button type="button" className="photo-viewer-nav" aria-label="Previous photo" onClick={() => step(-1)}>
              ←
            </button>
            <span className="photo-viewer-count">
              {index! + 1} / {photos.length}
            </span>
            <button type="button" className="photo-viewer-nav" aria-label="Next photo" onClick={() => step(1)}>
              →
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
