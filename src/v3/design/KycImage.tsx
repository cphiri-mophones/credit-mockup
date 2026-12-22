import { useRef, type PointerEvent } from 'react';
import { DocumentImage } from '../../components/SampleDocs';
import type { DocId } from '../../data/application';
import type { Applicant } from './cases';

export interface ImageView {
  z: number;
  r: number;
  x: number;
  y: number;
}

const DOC_IDS: Record<string, DocId> = { 'ID front': 'front', 'ID back': 'back', Selfie: 'selfie', 'M-Pesa statement': 'mpesa' };

const holderOf = (c: Applicant) => ({ name: c.name, idNumber: c.idNumber, dob: '14.03.1996', phone: c.phone });

// Sample document in place of the design's placeholder. Zoom, rotate and drag
// to move once zoomed in, as in the Moos KYC check modal.
export function KycImage({ c, name, view, onPan }: { c: Applicant; name: string; view: ImageView; onPan: (x: number, y: number) => void }) {
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ px: number; py: number; x: number; y: number } | null>(null);

  const clamp = (x: number, y: number) => {
    const el = frame.current;
    if (!el) return { x, y };
    const maxX = (el.clientWidth * (view.z - 1)) / 2;
    const maxY = (el.clientHeight * (view.z - 1)) / 2;
    return { x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)) };
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (view.z <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { px: e.clientX, py: e.clientY, x: view.x, y: view.y };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const next = clamp(d.x + e.clientX - d.px, d.y + e.clientY - d.py);
    onPan(next.x, next.y);
  };
  const onUp = () => {
    drag.current = null;
  };

  return (
    <div
      ref={frame}
      role="img"
      aria-label={`${name} image`}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      style={{ width: '100%', maxHeight: '100%', overflow: 'hidden', borderRadius: '8px', cursor: view.z > 1 ? (drag.current ? 'grabbing' : 'grab') : 'default', touchAction: view.z > 1 ? 'none' : 'auto' }}
    >
      <div style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.z}) rotate(${view.r}deg)`, transition: drag.current ? 'none' : 'transform .15s', pointerEvents: 'none' }}>
        <DocumentImage id={DOC_IDS[name] ?? 'front'} variant="full" holder={holderOf(c)} />
      </div>
    </div>
  );
}

// ID photos on the activation pop-up and its enlarged view.
export function ActivationDoc({ c, name }: { c: Applicant; name: string }) {
  return (
    <div style={{ width: '100%', alignSelf: 'center' }}>
      <DocumentImage id={DOC_IDS[name] ?? 'front'} variant="full" holder={holderOf(c)} />
    </div>
  );
}
