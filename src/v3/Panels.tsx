import { ChevronLeft, ChevronRight, RefreshCw, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import { useRef, useState, type PointerEvent } from 'react';
import { DocumentImage } from '../components/SampleDocs';
import { Button } from '../components/ui';
import { navigate } from '../navigation';
import {
  ACTIVATION,
  CASH_OFFER_TYPES,
  customer,
  DECISIONS,
  DOCS,
  FATE_GUIDE,
  KYC_TAGS,
  kes,
  ORIGINAL_PLAN,
  OUTCOMES,
  PLAN_OPTIONS,
  planOf,
  REJECT_REASONS,
  type DocKey,
  type PlanKey,
  idHolder,
} from './data';
import { useV3, withNote, type DocStatus } from './state';
import { Drawer, Kv, SectionTitle, Select, StatusPill } from './ui';

function close() {
  navigate('customer');
}

// ---------- KYC ----------

function ImagePane({ doc, era, status, onStatus, label }: { doc: DocKey; era: 'old' | 'new'; status: DocStatus; onStatus?: (v: DocStatus) => void; label: string }) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const name = DOCS.find((d) => d.key === doc)!.name;

  const onDown = (e: PointerEvent) => {
    if (zoom <= 1) return;
    drag.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
    (e.target as Element).setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (drag.current) setOffset({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y });
  };

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <div
        className={`relative h-72 overflow-hidden rounded-lg border bg-gray-50 ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''} ${era === 'old' ? 'border-red-200' : 'border-gray-200'}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => (drag.current = null)}
      >
        <div className="flex h-full items-center justify-center p-3" style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom}) rotate(${rotation}deg)` }}>
          <div className="w-full max-w-sm select-none">
            <DocumentImage id={doc} variant="full" holder={idHolder} />
          </div>
        </div>
        <div className="absolute right-2 top-2 flex gap-1 rounded-lg bg-white/90 p-1 shadow">
          <button type="button" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(z + 0.5, 4))} className="rounded p-1.5 hover:bg-gray-100"><ZoomIn className="h-4 w-4" /></button>
          <button type="button" aria-label="Zoom out" onClick={() => { setZoom((z) => Math.max(z - 0.5, 1)); setOffset({ x: 0, y: 0 }); }} className="rounded p-1.5 hover:bg-gray-100"><ZoomOut className="h-4 w-4" /></button>
          <button type="button" aria-label="Rotate" onClick={() => setRotation((r) => (r + 90) % 360)} className="rounded p-1.5 hover:bg-gray-100"><RotateCw className="h-4 w-4" /></button>
          <button type="button" onClick={() => { setZoom(1); setRotation(0); setOffset({ x: 0, y: 0 }); }} className="rounded px-2 text-xs font-semibold hover:bg-gray-100">Reset</button>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 text-sm">
        {era === 'old' ? (
          <span>
            <b>{name}</b> · OLD 9 Nov 2026 <StatusPill tone="red">Not valid</StatusPill>
          </span>
        ) : (
          <>
            <span>
              <b>{name}</b> · NEW Resubmitted {customer.resubmitted}
            </span>
            <select aria-label={`${label} status`} value={status ?? ''} onChange={(e) => onStatus?.((e.target.value || null) as DocStatus)} className="min-h-9 rounded-lg border border-gray-300 px-2 text-sm">
              <option value="">Set status…</option>
              <option value="valid">Valid</option>
              <option value="invalid">Not valid</option>
            </select>
          </>
        )}
      </div>
    </div>
  );
}

export function KycPanel() {
  const { state, update } = useV3();
  // The left pane compares; the right pane is always the new document being judged.
  const [left, setLeft] = useState<{ doc: DocKey; era: 'old' | 'new' }>({ doc: 'front', era: 'old' });
  const [right, setRight] = useState<DocKey>('front');
  const allSet = DOCS.every((d) => state.docs[d.key]);
  const idx = DOCS.findIndex((d) => d.key === right);
  const go = (delta: number) => {
    const next = DOCS[(idx + delta + DOCS.length) % DOCS.length].key;
    setRight(next);
    setLeft({ doc: next, era: 'old' });
  };

  const confirm = () => {
    update((s) => {
      const invalid = DOCS.filter((d) => s.docs[d.key] === 'invalid').map((d) => d.name);
      const next = withNote({ ...s, kycDone: true }, { kind: 'KYC check', text: invalid.length ? `Not valid: ${invalid.join(', ')}.` : 'All new documents valid.' });
      return next;
    });
    // Like the design: checking KYC on a fresh case opens scoring next.
    navigate('customer', state.phase === 'scoring' ? 'scoring' : '');
  };

  return (
    <Drawer
      title="KYC · resubmission · old and new"
      onClose={close}
      width="max-w-6xl"
      footer={
        <>
          <span className="mr-auto text-sm text-gray-600">Old documents are always Not valid. Set the status of each new document.</span>
          <Button onClick={confirm} disabled={!allSet}>KYC checked</Button>
        </>
      }
    >
      <div className="flex flex-col gap-5 p-5 lg:flex-row">
        <div className="flex min-w-0 flex-[3] flex-col gap-4">
          <div className="flex gap-4">
            <ImagePane key={`l-${left.doc}-${left.era}`} doc={left.doc} era={left.era} status={state.docs[left.doc]} label="Image 1" onStatus={(v) => update((s) => ({ ...s, docs: { ...s.docs, [left.doc]: v } }))} />
            <ImagePane key={`r-${right}`} doc={right} era="new" status={state.docs[right]} label="Image 2" onStatus={(v) => update((s) => ({ ...s, docs: { ...s.docs, [right]: v } }))} />
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous image" onClick={() => go(-1)} className="rounded-md border border-gray-300 p-2"><ChevronLeft className="h-4 w-4" /></button>
            <div className="flex flex-1 flex-col gap-2 text-xs">
              {(['old', 'new'] as const).map((era) => (
                <div key={era} className="flex flex-wrap items-center gap-2">
                  <span className="w-28 font-bold text-gray-500">{era === 'old' ? 'OLD · 9 NOV · NOT VALID' : 'NEW · 2 DEC'}</span>
                  {DOCS.map((d) => {
                    const on = left.doc === d.key && left.era === era;
                    const st = era === 'new' ? state.docs[d.key] : 'invalid';
                    return (
                      <button
                        key={d.key}
                        type="button"
                        aria-label={`Select ${era} ${d.name} to compare`}
                        aria-pressed={on}
                        onClick={() => setLeft({ doc: d.key, era })}
                        className={`rounded-md border px-2 py-1 font-semibold ${on ? 'border-indigo-600 bg-indigo-50 text-indigo-800' : 'border-gray-300'} ${st === 'valid' ? 'text-green-800' : st === 'invalid' ? 'text-red-800' : ''}`}
                      >
                        {d.name}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
            <button type="button" aria-label="Next image" onClick={() => go(1)} className="rounded-md border border-gray-300 p-2"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
        <aside className="flex flex-1 flex-col gap-2 rounded-lg border border-gray-200 p-4">
          <SectionTitle>Result run against</SectionTitle>
          <p className="text-sm font-semibold">IPRS via SPINMOBILE · ACTIVE</p>
          <StatusPill tone="green">Name and ID match submitted info</StatusPill>
          <dl className="mt-2">
            <Kv label="Full name" value={customer.name.toUpperCase()} />
            <Kv label="ID number" value={customer.idNumber} />
            <Kv label="ID type" value={customer.idType} />
            <Kv label="ID serial" value="241087553" />
            <Kv label="Gender" value="M" />
            <Kv label="Date of birth" value="14-03-1996" />
            <Kv label="Created at" value="2 Dec 2026, 14:06" />
          </dl>
        </aside>
      </div>
    </Drawer>
  );
}

// ---------- Scoring ----------

export function ScoringPanel() {
  const { state, update } = useV3();
  const sc = state.scoring;
  const [tagsOpen, setTagsOpen] = useState(false);
  const readOnly = state.phase !== 'scoring';
  const validCount = DOCS.filter((d) => state.docs[d.key] === 'valid').length + 1;
  const outcome = OUTCOMES.find((o) => o.id === sc.outcome);
  const set = (patch: Partial<typeof sc>) => update((s) => ({ ...s, scoring: { ...s.scoring, ...patch } }));

  const complete = () => {
    if (readOnly) return close();
    if (!outcome) return;
    update((s) => withNote({ ...s, phase: outcome.toCall ? 'call' : 'scoring-ended' }, { kind: 'Scoring', text: `Plan ${planOf(s.scoring.planKey).plan}, ${s.scoring.deposit || 'Normal'} deposit.`, flag: `Outcome: ${outcome.label}` }));
    navigate('customer', outcome.toCall ? 'call' : '');
  };

  return (
    <Drawer
      title="Complete scoring"
      subtitle={`${customer.name} · Resubmission`}
      onClose={close}
      headerExtra={<button type="button" aria-label="Refresh" className="rounded-md p-2 hover:bg-gray-100"><RefreshCw className="h-4 w-4" /></button>}
      footer={
        <>
          <Button variant="secondary" onClick={close}>Cancel</Button>
          <Button onClick={complete} disabled={!readOnly && !outcome}>{readOnly ? 'Close' : 'Complete scoring'}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-5 p-5">
        <div className="flex flex-wrap items-center gap-2 rounded-lg bg-gray-50 p-3 text-sm">
          <b>Validities</b>
          <StatusPill tone={validCount === 5 ? 'green' : 'amber'}>{validCount} of 5 valid</StatusPill>
          {[...DOCS.map((d) => ({ name: d.name, ok: state.docs[d.key] === 'valid' })), { name: 'Next of kin', ok: true }].map((v) => (
            <span key={v.name} className={v.ok ? 'text-green-800' : 'text-amber-800'}>{v.ok ? '✓' : '•'} {v.name}</span>
          ))}
          <span className="ml-auto">Score <b>{customer.crbScore}</b></span>
        </div>

        <section className="flex flex-col gap-2">
          <SectionTitle>Fate Guide</SectionTitle>
          <div className="rounded-lg border border-gray-200 p-3 text-sm">
            <div className="text-xs font-bold text-gray-500">FINAL</div>
            <p>SDI {FATE_GUIDE.sdi} is {FATE_GUIDE.band} (below {FATE_GUIDE.greenMax}). {kes(FATE_GUIDE.approved)} approved at normal deposit. On the following available plans: {FATE_GUIDE.plans.join(', ')}.</p>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <SectionTitle>Product selection</SectionTitle>
          <dl>
            <Kv label="Product" value={planOf(sc.planKey).device} />
            <Kv label="Loan term (customer)" value="MOSTANDARD" />
            <Kv label="Purchase method" value="LOAN" />
          </dl>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Price plan *
            <select disabled={readOnly} value={sc.planKey} onChange={(e) => set({ planKey: e.target.value as PlanKey })} className="min-h-10 rounded-lg border border-gray-300 px-3 font-normal">
              {PLAN_OPTIONS.filter((p) => p.device === planOf(ORIGINAL_PLAN).device).map((p) => (
                <option key={p.key} value={p.key}>{p.plan} — {p.months}mo (WEEKLY)</option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Normal / high deposit
              <select disabled={readOnly} value={sc.deposit} onChange={(e) => set({ deposit: e.target.value as typeof sc.deposit })} className="min-h-10 rounded-lg border border-gray-300 px-3 font-normal">
                <option value="">–</option>
                <option>Normal</option>
                <option>High</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-sm font-semibold">
              First payment made after *
              <select disabled={readOnly} value={sc.firstPaymentWeeks} onChange={(e) => set({ firstPaymentWeeks: Number(e.target.value) })} className="min-h-10 rounded-lg border border-gray-300 px-3 font-normal">
                {[1, 2, 3, 4].map((w) => (
                  <option key={w} value={w}>{w} week{w > 1 ? 's' : ''}</option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <SectionTitle>Scoring outcome *</SectionTitle>
          <div role="radiogroup" aria-label="Scoring outcome" className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {OUTCOMES.map((o) => (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={sc.outcome === o.id}
                disabled={readOnly}
                onClick={() => set({ outcome: o.id })}
                className={`rounded-lg border px-3 py-2 text-left text-sm font-semibold ${sc.outcome === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-800' : 'border-gray-300'}`}
              >
                {o.label}
              </button>
            ))}
          </div>
          {outcome && <p className="text-sm text-gray-700">{outcome.result}</p>}
        </section>

        <section className="flex flex-col gap-2">
          <SectionTitle>Pending KYC tags</SectionTitle>
          <div className="flex flex-wrap gap-1.5">
            {sc.kycTags.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
                {t}
                {!readOnly && <button type="button" aria-label={`Remove ${t}`} onClick={() => set({ kycTags: sc.kycTags.filter((x) => x !== t) })}>×</button>}
              </span>
            ))}
            {!readOnly && (
              <button type="button" aria-expanded={tagsOpen} onClick={() => setTagsOpen((o) => !o)} className="rounded-full border border-dashed border-gray-400 px-2.5 py-1 text-xs font-semibold">
                {sc.kycTags.length ? `${sc.kycTags.length} selected · edit` : 'Select pending KYC tags…'}
              </button>
            )}
          </div>
          {tagsOpen && (
            <div className="flex flex-col gap-1 rounded-lg border border-gray-200 p-2">
              {KYC_TAGS.map((t) => (
                <label key={t} className="flex items-center gap-2 rounded px-2 py-1 text-sm hover:bg-gray-50">
                  <input type="checkbox" checked={sc.kycTags.includes(t)} onChange={() => set({ kycTags: sc.kycTags.includes(t) ? sc.kycTags.filter((x) => x !== t) : [...sc.kycTags, t] })} />
                  {t}
                </label>
              ))}
              <Button variant="secondary" onClick={() => setTagsOpen(false)}>Done</Button>
            </div>
          )}
        </section>
      </div>
    </Drawer>
  );
}

// ---------- Final decision ----------

export function NotesList() {
  const { state } = useV3();
  return (
    <ol className="flex flex-col gap-3">
      {state.notes.map((n, i) => (
        <li key={i} className="rounded-lg border border-gray-200 p-3 text-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <b>{n.kind}</b>
            <span className="text-xs text-gray-500">{n.by} · {n.at}</span>
          </div>
          <p className="mt-1 text-gray-800">{n.text}</p>
          {n.flag && <p className="mt-1 text-xs font-semibold text-amber-800">{n.flag}</p>}
        </li>
      ))}
    </ol>
  );
}

export function DecisionPanel() {
  const { state, update } = useV3();
  const d = state.decision;
  const [cashType, setCashType] = useState('');
  const [reason, setReason] = useState('');
  const plan = planOf(state.scoring.planKey);
  const readOnly = state.phase !== 'decision';
  const choice = DECISIONS.find((x) => x.id === d.choice);
  const needsExtra = (d.choice === 'cash' && !cashType) || (d.choice === 'reject' && !reason);
  const graded = Object.values(state.call.mpesaGrades);

  const submit = () => {
    if (!choice) return;
    const approved = d.choice === 'approve' || d.choice === 'approvechg';
    const extra = d.choice === 'cash' ? ` (${cashType})` : d.choice === 'reject' ? ` (${reason})` : '';
    update((s) => {
      const noted = withNote(s, { kind: 'Final decision', text: d.comment || 'No comment.', flag: `Decision: ${choice.label}${extra}` });
      if (d.choice === 'backcall') return { ...noted, phase: 'call', call: { ...noted.call, started: false }, decision: { choice: '', comment: '' } };
      return { ...noted, phase: approved ? 'activation' : 'closed' };
    });
    navigate('customer', d.choice === 'backcall' ? 'call' : '');
  };

  return (
    <Drawer
      title={`Final decision – ${customer.name}`}
      subtitle="Read the notes on the left, then decide"
      onClose={close}
      width="max-w-5xl"
      footer={
        readOnly ? <Button variant="secondary" onClick={close}>Close</Button> : (
          <>
            <span className="mr-auto text-sm text-gray-600">On approval, the offer (device, plan and weekly instalment) is sent to the customer by SMS.</span>
            <Button onClick={submit} disabled={!choice || needsExtra}>Submit decision</Button>
          </>
        )
      }
    >
      <div className="grid gap-5 p-5 md:grid-cols-2">
        <section className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <SectionTitle>All notes</SectionTitle>
            <span className="text-xs text-gray-500">{state.notes.length} · oldest first</span>
          </div>
          <NotesList />
        </section>
        <section className="flex flex-col gap-4">
          <div className="rounded-lg border border-gray-200 p-3 text-sm">
            <div className="flex items-center justify-between">
              <SectionTitle>Fate Guide</SectionTitle>
              <button type="button" className="text-xs font-semibold text-indigo-700">Refetch</button>
            </div>
            {['PRESCREENING', 'FINAL'].map((k) => (
              <div key={k} className="mt-2">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                  {k} <StatusPill tone="green">{FATE_GUIDE.band}</StatusPill>
                  <button type="button" className="ml-auto font-semibold text-indigo-700">See why</button>
                  <button type="button" className="font-semibold text-indigo-700">Preview</button>
                </div>
                <p>SDI {FATE_GUIDE.sdi} is Green (below {FATE_GUIDE.greenMax}). {kes(FATE_GUIDE.approved)} approved at normal deposit. On the following available plans: {FATE_GUIDE.plans.join(', ')}.</p>
              </div>
            ))}
          </div>
          <dl className="rounded-lg border border-gray-200 p-3">
            <Kv label="Selected device" value={`${plan.device} · ${kes(plan.cashPrice)}`} />
            <Kv label="Selected plan" value={`${plan.plan} · ${plan.months} months`} />
            <Kv label="Weekly" value={`${kes(plan.weekly)} / week · first payment after ${state.scoring.firstPaymentWeeks} week${state.scoring.firstPaymentWeeks > 1 ? 's' : ''}`} />
            <Kv label="Risk assessment" value="Low risk" />
            <Kv label="Credit call" value={state.call.status ? `Submitted · ${state.call.status}` : 'Not submitted'} />
            <Kv label="M-PESA questions" value={`${graded.filter((g) => g === 'correct').length} of ${graded.filter(Boolean).length} correct`} />
          </dl>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Decision *
            <select disabled={readOnly} aria-label="Decision" value={d.choice} onChange={(e) => update((s) => ({ ...s, decision: { ...s.decision, choice: e.target.value as typeof d.choice } }))} className="min-h-10 rounded-lg border border-gray-300 px-3 font-normal">
              <option value="">Select a decision…</option>
              {DECISIONS.map((x) => (
                <option key={x.id} value={x.id}>{x.label}</option>
              ))}
            </select>
          </label>
          {d.choice === 'approvechg' && (
            <p className="rounded-lg bg-indigo-50 p-3 text-sm text-indigo-900">
              Change the plan in <button type="button" className="font-semibold underline" onClick={() => navigate('customer', 'plans-decision')}>Products and plans</button>. Current: {plan.plan} · {kes(plan.weekly)} / week.
            </p>
          )}
          {d.choice === 'cash' && (
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Cash offer type *
              <Select label="Cash offer type" value={cashType} onChange={setCashType} options={CASH_OFFER_TYPES} />
            </label>
          )}
          {d.choice === 'reject' && (
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Reason *
              <Select label="Reject reason" value={reason} onChange={setReason} options={REJECT_REASONS} />
            </label>
          )}
          {choice?.note && <p className="text-sm text-gray-700">{choice.note}</p>}
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Comment for the audit trail
            <textarea disabled={readOnly} value={d.comment} placeholder="All checks passed. Customer understood the terms." onChange={(e) => update((s) => ({ ...s, decision: { ...s.decision, comment: e.target.value } }))} className="min-h-20 rounded-lg border border-gray-300 p-3 font-normal" />
          </label>
        </section>
      </div>
    </Drawer>
  );
}

// ---------- Activation ----------

export function ActivationPanel() {
  const { state, update } = useV3();
  const a = state.activation;
  const plan = planOf(state.scoring.planKey);
  const done = state.phase === 'activated';

  return (
    <Drawer
      title="Loan activation"
      subtitle="Check payment, delivery, OTP and the device, then activate."
      onClose={close}
      width="max-w-4xl"
      headerExtra={<Button variant="secondary"><RefreshCw className="h-4 w-4" />Refresh</Button>}
      footer={
        <>
          <Button variant="secondary" onClick={close}>Go back</Button>
          {a.creating || done ? (
            <Button onClick={close} disabled={a.creating}>{a.creating ? 'Creating…' : 'Done'}</Button>
          ) : (
            <Button disabled={!a.method} onClick={() => update((s) => withNote({ ...s, activation: { ...s.activation, creating: true } }, { kind: 'Activation', text: `Approved as ${s.activation.method}.` }))}>Complete activation</Button>
          )}
        </>
      }
    >
      <div className="flex flex-col gap-5 p-5">
        {(a.creating || done) && (
          <div className={`rounded-lg p-3 text-sm ${done ? 'bg-green-50 text-green-900' : 'bg-indigo-50 text-indigo-900'}`}>
            <b>{done ? `Device activated · ${a.method}` : `Creating sale & loan · ${a.method}`}</b>
            <p>{done ? `First payment due ${ACTIVATION.firstPaymentDue}.` : 'The decision has been recorded. Sale and loan creation is running in the background. This page updates automatically.'}</p>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <b>{customer.name}</b>
          <span className="text-gray-600">ID {customer.idNumber} · {plan.device} · {plan.plan} · {kes(plan.weekly)} / week</span>
          <StatusPill tone="indigo">{customer.loanType}</StatusPill>
        </div>
        <section className="flex flex-col gap-2">
          <SectionTitle>Current credit process</SectionTitle>
          <ol className="flex flex-wrap gap-2 text-xs font-semibold">
            {ACTIVATION.stages.map((st, i) => {
              const cur = done ? ACTIVATION.stages.length : ACTIVATION.currentStage;
              return (
                <li key={st} className={`rounded-full px-3 py-1 ${i < cur ? 'bg-green-50 text-green-800' : i === cur ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                  {st}{i === cur ? ' · current' : ''}
                </li>
              );
            })}
          </ol>
        </section>
        <div className="grid gap-5 md:grid-cols-2">
          <section className="flex flex-col gap-1">
            <SectionTitle>Payment</SectionTitle>
            <dl>
              <Kv label="Initial pay" value={kes(ACTIVATION.payment.initial)} />
              <Kv label="Available balance" value={kes(ACTIVATION.payment.balance)} />
              <Kv label="Payment check" value={<StatusPill tone="green">{ACTIVATION.payment.check}</StatusPill>} />
              <Kv label="M-Pesa code" value={ACTIVATION.payment.code} copy={ACTIVATION.payment.code} />
              <Kv label="Payment time" value={ACTIVATION.payment.time} />
            </dl>
          </section>
          <section className="flex flex-col gap-1">
            <SectionTitle>Customer vs payer</SectionTitle>
            <table className="text-sm">
              <thead className="text-xs text-gray-500"><tr><th className="text-left">Field</th><th className="text-left">Customer</th><th className="text-left">Payer</th></tr></thead>
              <tbody>
                <tr><td>Name</td><td>{customer.name}</td><td>{customer.name}</td></tr>
                <tr><td>Phone</td><td>{customer.mpesa}</td><td>{customer.mpesa}</td></tr>
                <tr><td>ID number</td><td>{customer.idNumber}</td><td>{customer.idNumber}</td></tr>
              </tbody>
            </table>
          </section>
          <section className="flex flex-col gap-1">
            <SectionTitle>Delivery</SectionTitle>
            <dl>
              <Kv label="Delivery status" value={ACTIVATION.delivery.status} />
              <Kv label="Delivery location" value={<a className="text-indigo-700 underline" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ACTIVATION.delivery.location)}`}>{ACTIVATION.delivery.location}</a>} />
              <Kv label="Preferred delivery location" value={customer.preferredDelivery} copy={customer.preferredDelivery} />
              <Kv label="Home location" value={customer.home} copy={customer.home} />
            </dl>
          </section>
          <section className="flex flex-col gap-1">
            <SectionTitle>OTP & verification</SectionTitle>
            <dl>
              <Kv label="System OTP" value={ACTIVATION.otp.system} />
              <Kv label="Rider OTP" value={ACTIVATION.otp.rider} />
              <Kv label="OTP status" value={ACTIVATION.otp.status} />
              <Kv label="OTP match" value={<StatusPill tone="green">{ACTIVATION.otp.match}</StatusPill>} />
            </dl>
          </section>
          <section className="flex flex-col gap-2">
            <SectionTitle>ID documents</SectionTitle>
            <div className="flex gap-2">
              {(['front', 'back'] as const).map((k) => (
                <div key={k} className="w-1/2"><DocumentImage id={k} variant="full" holder={idHolder} /></div>
              ))}
            </div>
          </section>
          <section className="flex flex-col gap-2">
            <SectionTitle>Device</SectionTitle>
            <label className="flex flex-col gap-1 text-sm font-semibold">
              IMEI / Serial
              <input value={a.imei} onChange={(e) => update((s) => ({ ...s, activation: { ...s.activation, imei: e.target.value } }))} className="min-h-10 rounded-lg border border-gray-300 px-3 font-normal" />
              <span className="text-xs font-normal text-gray-500">Scan or type the IMEI on the box</span>
            </label>
            <Kv label="Device" value={plan.device} />
            <Kv label="Lock status" value={<StatusPill tone={done ? 'green' : 'red'}>{done ? 'Unlocked' : 'Locked'}</StatusPill>} />
          </section>
        </div>
        <section className="flex flex-col gap-2">
          <SectionTitle>Approve loan / cash sale</SectionTitle>
          <div className="grid gap-2 sm:grid-cols-2">
            {([['y_loan', 'Approve the loan and create the sale'], ['y_cash', 'Approve as cash sale']] as const).map(([id, help]) => (
              <button
                key={id}
                type="button"
                aria-pressed={a.method === id}
                disabled={a.creating || done}
                onClick={() => update((s) => ({ ...s, activation: { ...s.activation, method: id } }))}
                className={`flex flex-col items-start rounded-lg border-2 px-3 py-2 text-left ${a.method === id ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200'}`}
              >
                <b className="text-sm uppercase">{id}</b>
                <span className="text-xs text-gray-600">{help}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </Drawer>
  );
}

// ---------- Products and plans ----------

export function PlansDrawer({ onBack }: { onBack: () => void }) {
  const { state, update } = useV3();
  const current = state.call.pendingPlan ?? state.scoring.planKey;
  const devices = [...new Set(PLAN_OPTIONS.map((p) => p.device))];
  return (
    <Drawer title="Products and plans" subtitle={`${customer.name} · plans per device this customer is eligible for`} onClose={onBack} footer={<Button onClick={onBack}>Done</Button>}>
      <div className="flex flex-col gap-5 p-5">
        {devices.map((dev) => {
          const opts = PLAN_OPTIONS.filter((p) => p.device === dev);
          return (
            <section key={dev} className="flex flex-col gap-2">
              <div className="flex justify-between text-sm"><b>{dev}</b><span>{kes(opts[0].cashPrice)}</span></div>
              {opts.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  aria-pressed={current === p.key}
                  onClick={() => update((s) => ({ ...s, call: { ...s.call, pendingPlan: p.key === s.scoring.planKey ? null : p.key, planSaved: false } }))}
                  className={`flex flex-col items-start rounded-lg border-2 px-3 py-2 text-left text-sm ${current === p.key ? 'border-green-600 bg-green-50' : 'border-gray-200'}`}
                >
                  <span className="font-semibold">{p.plan} · {p.months} months {p.tag && <StatusPill tone={p.tag === 'Lowest total' ? 'green' : 'gray'}>{p.tag}</StatusPill>}</span>
                  <span className="text-gray-600">{kes(p.deposit)}{p.depositNote ? ` (${p.depositNote})` : ''} deposit · {kes(p.weekly)} / week</span>
                </button>
              ))}
            </section>
          );
        })}
      </div>
    </Drawer>
  );
}
