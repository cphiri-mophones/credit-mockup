import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { CopyButton } from '../components/ui';

export function Drawer({
  title,
  subtitle,
  onClose,
  width = 'max-w-2xl',
  headerExtra,
  footer,
  children,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  onClose: () => void;
  width?: string;
  headerExtra?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-slate-900/40" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        className={`flex h-full w-full ${width} flex-col bg-white shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-3 border-b border-gray-200 px-5 py-4">
          <div className="flex min-w-0 flex-col gap-0.5">
            <h2 className="text-lg font-bold">{title}</h2>
            {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2">
            {headerExtra}
            <button ref={closeRef} type="button" aria-label="Close" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-gray-100">
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        {footer && <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-gray-200 py-3 pl-5 pr-20">{footer}</footer>}
      </div>
    </div>
  );
}

export function Kv({ label, value, copy }: { label: string; value: ReactNode; copy?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1 text-sm">
      <dt className="text-gray-600">{label}</dt>
      <dd className="flex items-center gap-1 text-right font-semibold text-gray-900">
        {value}
        {copy && <CopyButton value={copy} label={label} size="sm" />}
      </dd>
    </div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500">{children}</h3>;
}

// Single-choice answer buttons, as on the credit call form.
export function Choices({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: string[]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value === o;
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(on ? '' : o)}
            className={`min-h-9 rounded-lg border px-3 text-sm font-semibold ${on ? 'border-indigo-600 bg-indigo-50 text-indigo-800' : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50'}`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

export function Select({ value, onChange, options, label, placeholder = 'Select…' }: { value: string; onChange: (v: string) => void; options: readonly string[]; label: string; placeholder?: string }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="min-h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm">
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}

export function StatusPill({ tone, children }: { tone: 'green' | 'red' | 'amber' | 'gray' | 'indigo'; children: ReactNode }) {
  const cls = {
    green: 'bg-green-50 text-green-800 border-green-200',
    red: 'bg-red-50 text-red-800 border-red-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    gray: 'bg-gray-100 text-gray-700 border-gray-200',
    indigo: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  }[tone];
  return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-bold ${cls}`}>{children}</span>;
}
