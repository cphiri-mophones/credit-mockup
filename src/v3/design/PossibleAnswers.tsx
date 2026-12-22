import { useState } from 'react';

// Sample statement answers for each M-PESA question; Moos lists every match
// from the customer's statement, most recent first.
const ANSWERS: Record<string, string[]> = {
  recent: ['KES 1,200 to Naivas Kawangware – 11 Dec', 'KES 450 to Kawangware Fresh Mart – 10 Dec', 'KES 2,000 to Grace W*** (07** *** 092) – 9 Dec'],
  highest: ['KES 12,500 from John K*** (07** *** 418) – 14 Nov', 'KES 8,000 from Grace W*** (07** *** 092) – 3 Nov', 'KES 6,200 from Equity Bank – 28 Oct', 'KES 5,000 from Peter M*** (07** *** 765) – 21 Oct'],
  fuel: ['Rubis Kawangware – last paid 8 Dec (most recent)', 'Astrol Naivasha Road – last paid 22 Nov', 'TotalEnergies Ngong Road – last paid 2 Nov'],
  shops: ['Naivas – 9 payments', 'Quickmart – 4 payments', 'Kawangware Fresh Mart – 3 payments'],
  kplc: ['KES 1,000 – 1 Dec', 'KES 500 – 14 Nov'],
};

export function PossibleAnswers({ q }: { q: keyof typeof ANSWERS }) {
  const [open, setOpen] = useState(q === 'highest');
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        style={{ marginTop: '4px', border: 'none', background: 'none', padding: '0', fontSize: '12px', fontWeight: '600', color: '#6B7280', display: 'flex', alignItems: 'center', gap: '4px' }}
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d={open ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} />
        </svg>
        {open ? 'Hide' : 'Show'} possible answers
      </button>
      {open && (
        <div style={{ marginTop: '6px', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '8px 12px', fontSize: '12px', color: '#374151' }}>
          <ul style={{ margin: '0', paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '3px', listStyle: 'disc' }}>
            {ANSWERS[q].map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
