import { CalendarDays, Columns3, Filter, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { MoosShell } from '../components/MoosShell';
import { Button, CopyButton } from '../components/ui';
import { navigate } from '../navigation';
import { ACTIVATION_ROWS, type ActivationRow } from './cases';
import { customer, planOf } from './data';
import { PRESETS, useV3 } from './state';
import { StatusPill } from './ui';

type Tab = 'all' | 'ofd' | 'act';

export function ActivationList() {
  const { state, update } = useV3();
  const [tab, setTab] = useState<Tab>('all');

  // The worked example joins the list once it is approved.
  // Once activated it leaves the list.
  const felix: ActivationRow | null =
    state.phase === 'activation'
      ? {
          phase: 'Out for delivery',
          timeInQueue: 'Just now',
          status: 'Ready for delivery',
          name: customer.name,
          idNumber: customer.idNumber,
          buyOn: 'FIRST LOAN',
          plan: planOf(state.scoring.planKey).plan.toUpperCase().replace(/ /g, ''),
          phone: customer.mpesa,
          seller: '412_Mary',
          channel: 'Agent',
          callStatus: (state.call.status || 'ok reached').toUpperCase(),
        }
      : null;
  const all = felix ? [felix, ...ACTIVATION_ROWS] : ACTIVATION_ROWS;
  const rows = all.filter((r) => tab === 'all' || (tab === 'ofd' ? r.phase === 'Out for delivery' : r.phase === 'Needs activation'));
  const count = (t: Tab) => all.filter((r) => t === 'all' || (t === 'ofd' ? r.phase === 'Out for delivery' : r.phase === 'Needs activation')).length;

  // Every row opens the customer page; "Needs activation" rows open the activate panel.
  const open = (r: ActivationRow) => {
    if (r !== felix) update((s) => PRESETS.find((p) => p.id === 'activation')!.apply(s));
    navigate('customer', r.phase === 'Needs activation' ? 'activation' : '');
  };

  return (
    <MoosShell>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Activation</h1>
            <p className="text-sm text-gray-600">Last fetched 54 seconds ago</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" aria-label="Refresh"><RefreshCw className="h-4 w-4" /></Button>
            <Button variant="secondary"><CalendarDays className="h-4 w-4" />Pick a date</Button>
            <Button variant="secondary"><Filter className="h-4 w-4" />Filters</Button>
          </div>
        </div>

        {felix && (
          <p className="rounded-lg bg-green-50 p-3 text-sm text-green-900">
            <b>{customer.name}</b> is approved and now in Activation · Ready for delivery. Highlighted below.
          </p>
        )}

        <div className="flex items-center justify-between gap-2">
          <div role="tablist" className="flex rounded-lg border border-gray-300 p-0.5">
            {([['all', 'All'], ['ofd', 'Out for delivery'], ['act', 'Activation']] as [Tab, string][]).map(([id, label]) => (
              <button key={id} role="tab" type="button" aria-selected={tab === id} onClick={() => setTab(id)} className={`rounded-md px-3 py-1.5 text-sm font-semibold ${tab === id ? 'bg-indigo-600 text-white' : 'text-gray-700'}`}>
                {label}<span className="ml-1.5 text-xs opacity-80">{count(id)}</span>
              </button>
            ))}
          </div>
          <Button variant="secondary"><Columns3 className="h-4 w-4" />Columns</Button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[1300px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                {['Phase', 'Time in queue', 'Status', 'Customer name', 'Customer ID', 'Buy on', 'Price plan', 'Phone number', 'Seller', 'Channel type', 'Call status', 'FPM', 'Assignee'].map((h) => (
                  <th key={h} className="whitespace-nowrap px-3 py-2.5 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.idNumber} onClick={() => open(r)} className={`cursor-pointer border-t border-gray-100 hover:bg-indigo-50/40 ${r === felix ? 'bg-green-50' : ''}`}>
                  <td className="px-3 py-2.5"><StatusPill tone={r.phase === 'Needs activation' ? 'indigo' : 'amber'}>{r.phase}</StatusPill></td>
                  <td className="px-3 py-2.5">{r.timeInQueue}</td>
                  <td className="px-3 py-2.5">{r.status}</td>
                  <td className="px-3 py-2.5 font-semibold">{r.name}</td>
                  <td className="px-3 py-2.5" onClick={(e) => e.stopPropagation()}><span className="inline-flex items-center gap-1">{r.idNumber}<CopyButton value={r.idNumber} label="ID" size="sm" /></span></td>
                  <td className="px-3 py-2.5 text-xs font-bold">{r.buyOn}</td>
                  <td className="px-3 py-2.5">{r.plan}</td>
                  <td className="px-3 py-2.5" onClick={(e) => e.stopPropagation()}><span className="inline-flex items-center gap-1">{r.phone}<CopyButton value={r.phone} label="phone" size="sm" /></span></td>
                  <td className="px-3 py-2.5">{r.seller}</td>
                  <td className="px-3 py-2.5">{r.channel}</td>
                  <td className="px-3 py-2.5 text-xs font-semibold">{r.callStatus}</td>
                  <td className="px-3 py-2.5">–</td>
                  <td className="px-3 py-2.5">–</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-600">Showing 1–{rows.length} of {rows.length}</p>
      </div>
    </MoosShell>
  );
}
