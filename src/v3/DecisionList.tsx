import { Eye, Filter, ListOrdered, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MoosShell } from '../components/MoosShell';
import { Button, CopyButton } from '../components/ui';
import { navigate } from '../navigation';
import { CASES, PRIORITY_RULES, type Case, type View } from './cases';
import { PRESETS, useV3 } from './state';
import { Drawer, Kv, StatusPill } from './ui';

const VIEWS: { id: View; label: string }[] = [
  { id: 'ready', label: 'Ready now' },
  { id: 'callbacks', label: 'Callbacks due' },
  { id: 'waiting', label: 'Waiting' },
  { id: 'exceptions', label: 'Exceptions' },
  { id: 'closed', label: 'Closed' },
];

type Owner = 'all' | 'mine' | 'open';

function attention(c: Case): { label: string; tone: 'red' | 'amber' | 'indigo' | 'gray' | 'green' } {
  if (c.overdue) return { label: 'Overdue', tone: 'red' };
  if (c.view === 'callbacks') return { label: 'Callback due', tone: 'amber' };
  if (c.view === 'waiting') return { label: 'Waiting', tone: 'gray' };
  if (c.view === 'exceptions') return { label: 'Exception', tone: 'red' };
  if (c.view === 'closed') return { label: 'Closed', tone: 'gray' };
  if (c.stage === 'Final decision') return { label: 'Decide', tone: 'indigo' };
  return { label: 'Start scoring', tone: 'green' };
}

// Mirrors the priority rules dialog: overdue, callbacks due, ready corrections,
// oldest case; cases that can't be worked yet go last; ties by application ID.
function rank(c: Case, rules: Record<string, boolean>): number {
  if (c.view === 'closed') return 6;
  if (c.view === 'waiting') return 5;
  if (rules.overdue && c.overdue) return 0;
  if (rules.callbacks && c.view === 'callbacks') return 1;
  if (rules.corrections && c.stage === 'Resubmission') return 2;
  return 3;
}

function ownerOf(c: Case, claimed: string[]): string {
  return claimed.includes(c.ref) ? 'You' : c.assignee;
}

function openCase(c: Case, update: ReturnType<typeof useV3>['update']) {
  const preset = c.opens === 'call' ? 'call' : c.opens === 'decision' ? 'activation' : 'start';
  if (c.opens === 'decision') {
    update((s) => ({ ...PRESETS.find((p) => p.id === 'activation')!.apply(s), phase: 'decision' }));
  } else {
    update((s) => PRESETS.find((p) => p.id === preset)!.apply(s));
  }
  navigate('customer', c.opens === 'call' ? 'call' : c.opens === 'decision' ? 'decision' : '');
}

export function DecisionList() {
  const { state, update } = useV3();
  const [query, setQuery] = useState('');
  const [owner, setOwner] = useState<Owner>('all');
  const [views, setViews] = useState<View[]>(['ready', 'callbacks']);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [preview, setPreview] = useState<Case | null>(null);
  const [confirm, setConfirm] = useState<Case | null>(null);
  const [rulesOpen, setRulesOpen] = useState(false);

  const countFor = (pred: (c: Case) => boolean) => CASES.filter(pred).length;
  const ownerMatch = (c: Case) => {
    const o = ownerOf(c, state.claimed);
    return owner === 'all' || (owner === 'mine' ? o === 'You' : o === 'Unassigned');
  };

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CASES.filter((c) => {
      if (q) return [c.name, c.idNumber, c.phone, c.ref].some((v) => v.toLowerCase().includes(q));
      return ownerMatch(c) && views.includes(c.view);
    }).sort((a, b) => rank(a, state.rules) - rank(b, state.rules) || a.ref.localeCompare(b.ref));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, owner, views, state.rules, state.claimed]);

  // Opening someone else's live case is a take-over; an unassigned one is a claim.
  const act = (c: Case) => {
    const o = ownerOf(c, state.claimed);
    if (o === 'You' || c.view === 'closed') return openCase(c, update);
    setConfirm(c);
  };

  return (
    <MoosShell>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold">Decision</h1>
          <p className="text-sm text-gray-600">From prospect submission to approved decision · Last fetched 54 seconds ago</p>
        </div>

        <label className="relative flex max-w-xl flex-col gap-1">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search applications"
            placeholder="Search name, ID, phone or APP reference"
            className="min-h-10 rounded-lg border border-gray-300 pl-9 pr-3 text-sm"
          />
          <span className="text-xs text-gray-500">Searching and previewing never claim a case</span>
        </label>

        <div className="flex flex-wrap items-end gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wide text-gray-500">Assignee</span>
            <div className="flex rounded-lg border border-gray-300 p-0.5">
              {(['all', 'mine', 'open'] as Owner[]).map((o) => (
                <button
                  key={o}
                  type="button"
                  aria-pressed={owner === o}
                  onClick={() => setOwner(o)}
                  className={`rounded-md px-3 py-1.5 text-sm font-semibold ${owner === o ? 'bg-indigo-600 text-white' : 'text-gray-700'}`}
                >
                  {o === 'all' ? 'All' : o === 'mine' ? 'Mine' : 'Open'}
                  <span className="ml-1.5 text-xs opacity-80">
                    {countFor((c) => {
                      const ow = ownerOf(c, state.claimed);
                      return o === 'all' || (o === 'mine' ? ow === 'You' : ow === 'Unassigned');
                    })}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wide text-gray-500">Show</span>
            <div className="flex flex-wrap gap-1.5">
              {VIEWS.map((v) => {
                const on = views.includes(v.id);
                return (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setViews((vs) => (on ? vs.filter((x) => x !== v.id) : [...vs, v.id]))}
                    className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${on ? 'border-indigo-600 bg-indigo-50 text-indigo-800' : 'border-gray-300 text-gray-700'}`}
                  >
                    {v.label}
                    <span className="ml-1.5 text-xs opacity-80">{countFor((c) => c.view === v.id && ownerMatch(c))}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-gray-500">Turn views on or off to combine them</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={() => setFiltersOpen((f) => !f)} aria-expanded={filtersOpen}>
              <Filter className="h-4 w-4" />
              {filtersOpen ? 'Hide filters' : 'Filters'}
            </Button>
            <span className="text-sm text-gray-600">{rows.length} cases · sorted by priority, ties by application ID</span>
          </div>
          <Button variant="secondary" onClick={() => setRulesOpen(true)}>
            <ListOrdered className="h-4 w-4" />
            Priority rules
          </Button>
        </div>

        {filtersOpen && (
          <div className="flex flex-wrap gap-2 rounded-lg bg-gray-50 p-3 text-sm">
            {['Stage', 'Assignee', 'Channel', 'Buy on', 'Loan type'].map((f) => (
              <span key={f} className="rounded-md border border-gray-300 bg-white px-3 py-1.5">
                {f}: <b>All</b>
              </span>
            ))}
            <button type="button" className="px-2 font-semibold text-indigo-700">
              Clear filters
            </button>
          </div>
        )}

        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[1500px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                {['Attention', 'Customer name', 'ID number', 'Phone number', 'Time in queue', 'Price plan', 'Assignee', 'Stage', 'Next action', 'Blocking reason', 'Due', 'Last call attempt', 'Buy on', 'Channel', 'Application', ''].map((h) => (
                  <th key={h} className="whitespace-nowrap px-3 py-2.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const att = attention(c);
                const o = ownerOf(c, state.claimed);
                return (
                  <tr key={c.ref} onClick={() => act(c)} className="cursor-pointer border-t border-gray-100 hover:bg-indigo-50/40">
                    <td className="px-3 py-2.5">
                      <StatusPill tone={att.tone}>{att.label}</StatusPill>
                    </td>
                    <td className="px-3 py-2.5 font-semibold">{c.name}</td>
                    <td className="px-3 py-2.5" onClick={(e) => e.stopPropagation()}>
                      <span className="inline-flex items-center gap-1">
                        {c.idNumber}
                        <CopyButton value={c.idNumber} label="ID number" size="sm" />
                      </span>
                    </td>
                    <td className="px-3 py-2.5" onClick={(e) => e.stopPropagation()}>
                      <span className="inline-flex items-center gap-1">
                        {c.phone}
                        <CopyButton value={c.phone} label="phone number" size="sm" />
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      {c.waitAge}
                      <div className="text-xs text-gray-500">Case age {c.caseAge}</div>
                    </td>
                    <td className="px-3 py-2.5">{c.plan}</td>
                    <td className="px-3 py-2.5">{o}</td>
                    <td className="px-3 py-2.5">{c.stage}</td>
                    <td className="px-3 py-2.5 font-semibold text-indigo-700">{o === 'Unassigned' && !c.next.startsWith('Claim') ? `Claim and ${c.next.toLowerCase()}` : c.next}</td>
                    <td className="px-3 py-2.5">{c.blocking}</td>
                    <td className={`px-3 py-2.5 ${c.overdue ? 'font-semibold text-red-700' : ''}`}>
                      {c.due}
                      {c.dueSub && <div className="text-xs font-normal text-gray-500">{c.dueSub}</div>}
                    </td>
                    <td className="px-3 py-2.5">
                      {c.lastCall}
                      {c.lastCallSub && <div className="text-xs text-gray-500">{c.lastCallSub}</div>}
                    </td>
                    <td className="px-3 py-2.5 text-xs font-bold">{c.buyOn}</td>
                    <td className="px-3 py-2.5">{c.channel}</td>
                    <td className="px-3 py-2.5" onClick={(e) => e.stopPropagation()}>
                      <span className="inline-flex items-center gap-1">
                        {c.ref}
                        <CopyButton value={c.ref} label="application reference" size="sm" />
                      </span>
                    </td>
                    <td className="px-3 py-2.5" onClick={(e) => e.stopPropagation()}>
                      <button type="button" aria-label={`Preview ${c.name} (does not claim)`} onClick={() => setPreview(c)} className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-gray-100">
                        <Eye className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={16} className="px-3 py-8 text-center text-gray-500">
                    No cases match. Turn on more views or clear the search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {preview && (
        <Drawer title={preview.name} subtitle={`ID ${preview.idNumber} · ${preview.ref} · Preview, read-only`} onClose={() => setPreview(null)} width="max-w-md"
          footer={
            ownerOf(preview, state.claimed) === 'You' || preview.view === 'closed' ? (
              <Button onClick={() => openCase(preview, update)}>Open application</Button>
            ) : (
              <Button onClick={() => { setConfirm(preview); setPreview(null); }}>{ownerOf(preview, state.claimed) === 'Unassigned' ? 'Claim and start' : 'Take over'}</Button>
            )
          }>
          <div className="flex flex-col gap-3 p-5">
            <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-700">Previewing doesn't claim this case. The owner and queue stay the same.</p>
            <dl>
              <Kv label="Assignee" value={ownerOf(preview, state.claimed)} />
              <Kv label="Stage" value={preview.stage} />
              <Kv label="Next action" value={preview.next} />
              <Kv label="Blocking reason" value={preview.blocking} />
              <Kv label="Due" value={`${preview.due}${preview.dueSub ? ` · ${preview.dueSub}` : ''}`} />
              <Kv label="Wait age" value={preview.waitAge} />
              <Kv label="Case age" value={preview.caseAge} />
              <Kv label="Last call attempt" value={preview.lastCallSub ? `${preview.lastCall} · ${preview.lastCallSub}` : preview.lastCall} />
              <Kv label="Buy on" value={preview.buyOn} />
            </dl>
          </div>
        </Drawer>
      )}

      {confirm && <ClaimDialog c={confirm} owner={ownerOf(confirm, state.claimed)} onCancel={() => setConfirm(null)} onConfirm={() => {
        update((s) => ({ ...s, claimed: [...s.claimed, confirm.ref] }));
        openCase(confirm, update);
      }} />}

      {rulesOpen && <RulesDialog onClose={() => setRulesOpen(false)} />}
    </MoosShell>
  );
}

function Modal({ title, children, footer, onClose }: { title: string; children: React.ReactNode; footer: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="flex w-full max-w-md flex-col gap-4 rounded-xl bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-lg font-bold">{title}</h2>
        {children}
        <div className="flex justify-end gap-2">{footer}</div>
      </div>
    </div>
  );
}

function ClaimDialog({ c, owner, onCancel, onConfirm }: { c: Case; owner: string; onCancel: () => void; onConfirm: () => void }) {
  const takeOver = owner !== 'Unassigned';
  const title = takeOver ? 'Take over overdue application?' : c.stage === 'Resubmission' ? 'Review resubmission?' : 'Start scoring?';
  return (
    <Modal title={title} onClose={onCancel} footer={<><Button variant="secondary" onClick={onCancel}>Cancel</Button><Button onClick={onConfirm}>{takeOver ? 'Take over and open' : 'Claim and start'}</Button></>}>
      <p className="text-sm text-gray-700">
        {takeOver
          ? `This application is owned by ${owner}${c.overdue ? ` and is ${c.due.toLowerCase()}` : ''}. If you take it over, you become the owner and ${owner} can no longer work on it. ${owner} will be notified.`
          : "You'll own this application until it is decided. Nobody else can work on it while it's yours."}
      </p>
      <div className="rounded-lg bg-gray-50 p-3 text-sm">
        <div className="font-semibold">{c.name}</div>
        <div className="text-gray-600">ID {c.idNumber} · {c.ref}{takeOver ? ` · ${c.stage}` : ''}</div>
        <div className="mt-1 text-xs font-bold">{c.buyOn}</div>
      </div>
    </Modal>
  );
}

function RulesDialog({ onClose }: { onClose: () => void }) {
  const { state, update } = useV3();
  const [draft, setDraft] = useState(state.rules);
  return (
    <Modal title="Priority rules" onClose={onClose} footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button onClick={() => { update((s) => ({ ...s, rules: draft })); onClose(); }}>Save rules</Button></>}>
      <p className="text-sm text-gray-700">The list is ordered by these rules, top to bottom. Cases that can't be worked yet go last.</p>
      <ol className="flex flex-col gap-2">
        {PRIORITY_RULES.map((r, i) => (
          <li key={r.id} className="flex items-center gap-3 rounded-lg border border-gray-200 p-3">
            <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-800">{i + 1}</span>
            <span className="flex-1 text-sm">
              <b>{r.title}</b>
              <span className="block text-gray-600">{r.detail}</span>
            </span>
            <label className="flex items-center gap-1.5 text-sm">
              <input type="checkbox" checked={draft[r.id]} onChange={(e) => setDraft((d) => ({ ...d, [r.id]: e.target.checked }))} />
              On
            </label>
          </li>
        ))}
        <li className="flex items-center gap-3 rounded-lg bg-gray-50 p-3 text-sm">
          <span className="w-6 text-center">·</span>
          <span>
            <b>Tiebreaker: application ID</b>
            <span className="block text-gray-600">Lowest ID first, so the order never jumps around. Always on.</span>
          </span>
        </li>
      </ol>
      <p className="text-xs text-gray-500">Only credit leads can change the rules. Changes apply to everyone's list.</p>
    </Modal>
  );
}
