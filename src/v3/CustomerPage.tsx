import { ArrowLeftRight, ChevronRight, ExternalLink, NotebookPen, ShieldOff } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { MoosShell } from '../components/MoosShell';
import { DocumentImage } from '../components/SampleDocs';
import { Button, CheckCircle, MockPanel } from '../components/ui';
import { navigate } from '../navigation';
import { CallScript, CallSummary } from './CallScript';
import { CRB_REPORT, customer, idHolder, DECISIONS, DOCS, FATE_GUIDE, kes, OUTCOMES, planOf, VALIDATIONS } from './data';
import { ActivationPanel, DecisionPanel, KycPanel, NotesList, PlansDrawer, ScoringPanel } from './Panels';
import { PRESETS, useV3, withNote, type V3State } from './state';
import { Drawer, Kv, SectionTitle, StatusPill } from './ui';

type StepId = 'kyc' | 'scoring' | 'call' | 'decision' | 'activation';
type StepState = 'done' | 'current' | 'locked';

function steps(s: V3State): { id: StepId; label: string; doneLabel: string; state: StepState }[] {
  const p = s.phase;
  const after = (phases: V3State['phase'][]) => phases.includes(p);
  const decided = s.decision.choice === 'approvechg' ? 'Approved, new plan' : 'Approved';
  const list: { id: StepId; label: string; doneLabel: string; state: StepState }[] = [
    { id: 'kyc', label: 'Check KYC', doneLabel: 'KYC checked', state: s.kycDone ? 'done' : 'current' },
    { id: 'scoring', label: 'Complete scoring', doneLabel: 'Scoring completed', state: p !== 'scoring' ? 'done' : s.kycDone ? 'current' : 'locked' },
    { id: 'call', label: 'Screening call', doneLabel: 'Screening call made', state: after(['decision', 'closed', 'activation', 'activated']) ? 'done' : p === 'call' ? 'current' : 'locked' },
    { id: 'decision', label: 'Final decision', doneLabel: p === 'closed' ? 'Final decision made' : `Final decision · ${decided}`, state: after(['closed', 'activation', 'activated']) ? 'done' : p === 'decision' ? 'current' : 'locked' },
    { id: 'activation', label: p === 'activation' ? 'Activate device' : 'Activation', doneLabel: 'Device activated', state: p === 'activated' ? 'done' : p === 'activation' ? 'current' : 'locked' },
  ];
  if (p === 'scoring-ended') return list.slice(0, 2);
  if (p === 'closed') return list.slice(0, 4);
  return list;
}

function StatusLine({ s }: { s: V3State }) {
  const outcome = OUTCOMES.find((o) => o.id === s.scoring.outcome);
  const decision = DECISIONS.find((d) => d.id === s.decision.choice);
  switch (s.phase) {
    case 'scoring-ended':
      return <p>Scoring outcome: <b>{outcome?.label}</b>. {outcome?.result} No screening call or final decision needed.</p>;
    case 'closed':
      return <p>Final decision: <b>{decision?.label}</b>. {decision?.note}</p>;
    case 'activation':
      return (
        <p>
          Approved · next step is activation. The application is also in the Activation list.{' '}
          <a href="#/activation" className="font-semibold text-indigo-700 underline">Open Activation list</a>
        </p>
      );
    case 'activated':
      return (
        <p>
          Device activated · status <b>{s.activation.method || 'y_loan'}</b>. First payment due Fri 18 Dec.{' '}
          <a href="#/activation" className="font-semibold text-indigo-700 underline">Back to Activation</a>
        </p>
      );
    case 'call':
      return <p>Scoring outcome: <b>{outcome?.label}</b>. Call the customer and work through the script.</p>;
    case 'decision':
      return <p>Call submitted with status <b>{s.call.status}</b>. Read the notes, then decide.</p>;
    default:
      return <p>{s.kycDone ? 'KYC checked. Pick the plan and the scoring outcome.' : 'Start by checking the resubmitted KYC documents against the old ones.'}</p>;
  }
}

function Actions() {
  const { state } = useV3();
  const list = steps(state);
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="text-xs font-bold uppercase tracking-wide text-gray-500">Actions</h2>
      <ol className="flex flex-wrap items-center gap-2">
        {list.map((st, i) => (
          <li key={st.id} className="flex items-center gap-2">
            {i > 0 && <ChevronRight aria-hidden="true" className="h-4 w-4 text-gray-400" />}
            <button
              type="button"
              disabled={st.state === 'locked'}
              aria-current={st.state === 'current' ? 'step' : undefined}
              onClick={() => navigate('customer', st.id)}
              className={`flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold disabled:cursor-not-allowed ${
                st.state === 'current' ? 'bg-indigo-600 text-white' : st.state === 'done' ? 'border border-green-200 bg-green-50 text-green-900' : 'border border-gray-200 text-gray-500'
              }`}
            >
              {st.state === 'done' ? <CheckCircle size="sm" /> : <span className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${st.state === 'current' ? 'bg-white text-indigo-700' : 'border border-gray-400'}`}>{i + 1}</span>}
              {st.state === 'done' ? st.doneLabel : st.label}
            </button>
          </li>
        ))}
      </ol>
      <div className="text-sm text-gray-700"><StatusLine s={state} /></div>
      {state.scoring.kycTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-semibold text-gray-600">Pending KYC tags</span>
          {state.scoring.kycTags.map((t) => (
            <span key={t} className="rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-900">{t}</span>
          ))}
        </div>
      )}
    </section>
  );
}

const TABS = ['Resubmission Summary', 'Validation Checks', 'KYC Documents', 'Pre-Screening Results', 'CRB', 'Product', 'Credit Call Details', 'Raw Details', 'Risk Assessment', 'Audit Trail'] as const;
type Tab = (typeof TABS)[number];

function CheckRows({ title, rows }: { title: string; rows: readonly { check: string; checked: string; result: string }[] }) {
  return (
    <section className="flex flex-col gap-2">
      <SectionTitle>{title}</SectionTitle>
      {rows.map((r) => (
        <div key={r.check} className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2 text-sm">
          <span><b>{r.check}</b> <span className="text-gray-500">Checked: {r.checked} · Action: No action required</span></span>
          <StatusPill tone={r.result === 'Passed' ? 'green' : r.result === 'Failed' ? 'red' : 'gray'}>{r.result}</StatusPill>
        </div>
      ))}
    </section>
  );
}

function TabBody({ tab }: { tab: Tab }) {
  const { state, update } = useV3();
  const plan = planOf(state.scoring.planKey);
  switch (tab) {
    case 'Resubmission Summary':
      return (
        <div className="grid gap-5 md:grid-cols-2">
          <dl>
            <SectionTitle>Previous submission</SectionTitle>
            <Kv label="Submitted" value={`${customer.submitted} · ${customer.salesAgent}`} />
            <Kv label="Outcome" value="Returned for resubmission" />
            <Kv label="Reason" value="Customer face in selfie unclear; ID in selfie unclear" />
            <Kv label="Reviewed by" value="Joseph M." />
          </dl>
          <dl>
            <SectionTitle>This resubmission</SectionTitle>
            <Kv label="Resubmitted" value={`${customer.resubmitted} · ${customer.salesAgent}`} />
            <Kv label="Documents replaced" value="ID front, ID back, Selfie, M-Pesa statement" />
            <Kv label="Details changed" value="None" />
            <Kv label="Attempt" value="2 of 3" />
          </dl>
        </div>
      );
    case 'Validation Checks':
      return (
        <div className="grid gap-5 md:grid-cols-2">
          <CheckRows title="Customer" rows={VALIDATIONS.customer} />
          <div className="flex flex-col gap-3">
            <CheckRows title="Next of KIN" rows={VALIDATIONS.nok} />
            <div className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2 text-sm"><b>NOK Consent</b><StatusPill tone="green">{VALIDATIONS.nokConsent}</StatusPill></div>
          </div>
          <CheckRows title="Prospects" rows={VALIDATIONS.prospect} />
        </div>
      );
    case 'KYC Documents':
      return (
        <div className="flex flex-col gap-5">
          {(['new', 'old'] as const).map((era) => (
            <section key={era} className="flex flex-col gap-2">
              <SectionTitle>{era === 'new' ? `New documents · Resubmitted ${customer.resubmitted}` : `Old documents · Submitted ${customer.submitted} · always Not valid`}</SectionTitle>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {DOCS.map((d) => {
                  const st = era === 'new' ? state.docs[d.key] : 'invalid';
                  return (
                    <div key={d.key} className="flex flex-col gap-2 rounded-lg border border-gray-200 p-2 text-sm">
                      <DocumentImage id={d.key} variant="full" holder={idHolder} />
                      <b>{d.name}</b>
                      <span className="text-xs text-gray-500">Uploaded {era === 'new' ? `${customer.resubmitted} · 14:05` : `${customer.submitted} · 10:31`}</span>
                      <div className="flex gap-1.5">
                        {(['valid', 'invalid'] as const).map((v) => (
                          <button
                            key={v}
                            type="button"
                            disabled={era === 'old'}
                            aria-pressed={st === v}
                            onClick={() => update((s) => ({ ...s, docs: { ...s.docs, [d.key]: v } }))}
                            className={`rounded-md border px-2 py-1 text-xs font-semibold ${st === v ? (v === 'valid' ? 'border-green-600 bg-green-50 text-green-800' : 'border-red-600 bg-red-50 text-red-800') : 'border-gray-300'}`}
                          >
                            {v === 'valid' ? 'Valid' : 'Not valid'}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      );
    case 'Pre-Screening Results':
      return (
        <dl className="max-w-xl">
          <Kv label="Fate Guide (prescreening)" value={<StatusPill tone="green">{FATE_GUIDE.band}</StatusPill>} />
          <Kv label="SDI %" value={FATE_GUIDE.sdi} />
          <Kv label="Device / max cash" value={kes(FATE_GUIDE.approved)} />
          <Kv label="Plans" value={FATE_GUIDE.plans.join(', ')} />
          <Kv label="CRB Score" value={customer.crbScore} />
          <Kv label="Big Loan Default" value="No" />
        </dl>
      );
    case 'CRB':
      return <dl className="max-w-xl">{CRB_REPORT.map((r) => <Kv key={r.label} label={r.label} value={r.value} />)}</dl>;
    case 'Product':
      return (
        <dl className="max-w-xl">
          <Kv label="Device" value={plan.device} />
          <Kv label="Cash price" value={kes(plan.cashPrice)} />
          <Kv label="Price plan" value={`${plan.plan} · ${plan.months} months`} />
          <Kv label="Deposit" value={kes(plan.deposit)} />
          <Kv label="Weekly instalment" value={kes(plan.weekly)} />
          <Kv label="First payment after" value={`${state.scoring.firstPaymentWeeks} week(s)`} />
        </dl>
      );
    case 'Credit Call Details': {
      const a = state.call.answers;
      if (!state.call.started) return <p className="text-sm text-gray-600">No credit call yet.</p>;
      return (
        <dl className="max-w-xl">
          <Kv label="Call status" value={state.call.status || '–'} />
          <Kv label="Proceed" value={a.consent || '–'} />
          <Kv label="Home location" value={a.address || '–'} />
          <Kv label="Primary use" value={a.use || '–'} />
          <Kv label="Main source of income" value={a.income || '–'} />
          <Kv label="Contract terms" value={a.contract || '–'} />
          <Kv label="M-PESA satisfactory" value={a.mpesaOk || '–'} />
          <Kv label="Delivery" value={[a.delivery, a.pickDate, a.pickSlot].filter(Boolean).join(' · ') || '–'} />
          <Kv label="Agent rating" value={a.rating || '–'} />
        </dl>
      );
    }
    case 'Raw Details':
      return <pre className="overflow-x-auto rounded-lg bg-gray-50 p-3 text-xs">{JSON.stringify({ phase: state.phase, docs: state.docs, scoring: state.scoring, callStatus: state.call.status, decision: state.decision }, null, 2)}</pre>;
    case 'Risk Assessment':
      return (
        <dl className="max-w-xl">
          <Kv label="Risk flag" value="Low risk" />
          <Kv label="Previous loans" value="First time loan" />
          <Kv label="Effective CRB score" value={customer.crbScore} />
        </dl>
      );
    case 'Audit Trail':
      return <NotesList />;
  }
}

function CustomerInfo() {
  const [tab, setTab] = useState<Tab>('Resubmission Summary');
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="text-xs font-bold uppercase tracking-wide text-gray-500">Customer information</h2>
      <div role="tablist" className="flex flex-wrap gap-1 border-b border-gray-200">
        {TABS.map((t) => (
          <button key={t} role="tab" type="button" aria-selected={tab === t} onClick={() => setTab(t)} className={`-mb-px border-b-2 px-3 py-2 text-sm font-semibold ${tab === t ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-gray-600'}`}>
            {t}
          </button>
        ))}
      </div>
      <div role="tabpanel"><TabBody tab={tab} /></div>
    </section>
  );
}

function NotesDrawer() {
  const { state, update } = useV3();
  const [text, setText] = useState('');
  return (
    <Drawer
      title="Notes"
      subtitle={`${customer.name} · ${state.notes.length} notes, oldest first`}
      onClose={() => navigate('customer')}
      width="max-w-lg"
      footer={
        <div className="flex w-full flex-col gap-2">
          <textarea aria-label="Add a note" value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a note for everyone working on this application…" className="min-h-20 rounded-lg border border-gray-300 p-3 text-sm" />
          <Button className="self-end" disabled={!text.trim()} onClick={() => { update((s) => withNote(s, { kind: 'Note', text: text.trim() })); setText(''); }}>Save note</Button>
        </div>
      }
    >
      <div className="p-5"><NotesList /></div>
    </Drawer>
  );
}

function CallDrawer() {
  const [plans, setPlans] = useState(false);
  if (plans) return <PlansDrawer onBack={() => setPlans(false)} />;
  return (
    <Drawer
      title={`Credit call – ${customer.name}`}
      subtitle={`Call to ${customer.mpesa}`}
      onClose={() => navigate('customer')}
      width="max-w-6xl"
      headerExtra={<Button variant="secondary" onClick={() => navigate('credit-call')}><ExternalLink className="h-4 w-4" />Full page</Button>}
    >
      <div className="grid gap-6 p-5 lg:grid-cols-[20rem_1fr]">
        <CallSummary />
        <CallScript onOpenPlans={() => setPlans(true)} onSubmitted={() => navigate('customer', 'decision')} />
      </div>
    </Drawer>
  );
}

export function CreditCallPage() {
  const [plans, setPlans] = useState(false);
  return (
    <MoosShell>
      <div className="flex flex-col gap-4 p-6">
        <nav className="flex items-center gap-1 text-sm text-gray-600">
          <a href="#/decision" className="hover:underline">Decision</a> › <a href="#/customer" className="hover:underline">{customer.name}</a> › <span className="font-semibold text-gray-900">Credit call</span>
        </nav>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Credit call – {customer.name}</h1>
            <p className="text-sm text-gray-600">Call to {customer.mpesa}</p>
          </div>
          <Button variant="secondary" onClick={() => navigate('customer')}>Back to application</Button>
        </div>
        <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
          <div className="rounded-xl border border-gray-200 p-4"><CallSummary /></div>
          <div className="rounded-xl border border-gray-200 p-5">
            <CallScript onOpenPlans={() => setPlans(true)} onSubmitted={() => navigate('customer', 'decision')} />
          </div>
        </div>
      </div>
      {plans && <PlansDrawer onBack={() => setPlans(false)} />}
    </MoosShell>
  );
}

function Header() {
  const { state } = useV3();
  const plan = planOf(state.scoring.planKey);
  const field = (label: string, value: ReactNode, wide = false) => (
    <div className={`flex min-w-0 flex-col ${wide ? 'col-span-2' : ''}`}>
      <dt className="text-xs text-gray-500">{label}</dt>
      <dd className="text-sm font-semibold">{value}</dd>
    </div>
  );
  return (
    <section className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold">{customer.name}</h1>
          <StatusPill tone="amber">Resubmission</StatusPill>
          <StatusPill tone="gray">{customer.saleType}</StatusPill>
          <StatusPill tone="indigo">{state.phase === 'activated' ? state.activation.method || 'y_loan' : 'Loan'}</StatusPill>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary"><ArrowLeftRight className="h-4 w-4" />Transfer application</Button>
          <Button variant="secondary"><ShieldOff className="h-4 w-4" />Apply exemption</Button>
          <Button variant="secondary" aria-label={`Notes, ${state.notes.length} notes`} onClick={() => navigate('customer', 'notes')}>
            <NotebookPen className="h-4 w-4" />Notes<span className="rounded-full bg-indigo-600 px-1.5 text-xs text-white">{state.notes.length}</span>
          </Button>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-bold uppercase tracking-wide text-gray-500">Customer</h2>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {field('Email', customer.email, true)}
            {field('ID number', customer.idNumber)}
            {field('ID type', customer.idType)}
            {field('M-Pesa', customer.mpesa)}
            {field('M-Pesa on WhatsApp', customer.mpesaOnWhatsApp)}
            {field('Purchase mode', customer.purchaseMode)}
          </dl>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-bold uppercase tracking-wide text-gray-500">Application</h2>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {field('Device', plan.device, true)}
            {field('Plan', `${plan.plan} · ${kes(plan.weekly)} / week`)}
            {field('Submitted', customer.submitted)}
            {field('Sales agent', customer.salesAgent)}
            {field('Buy on', customer.loanType)}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function CustomerPage({ panel }: { panel: string }) {
  const { update, reset } = useV3();
  return (
    <MoosShell>
      <div className="flex flex-col gap-4 p-6">
        <nav className="text-sm text-gray-600">
          <a href="#/decision" className="hover:underline">Decision</a> › <span className="font-semibold text-gray-900">{customer.name}</span>
        </nav>
        <Header />
        <Actions />
        <CustomerInfo />
        <MockPanel note="Jump to a stage the design shows, or start over.">
          {PRESETS.map((p) => (
            <Button key={p.id} variant="secondary" onClick={() => { update((s) => p.apply(s)); navigate('customer'); }}>{p.label}</Button>
          ))}
          <Button variant="ghost" onClick={() => { reset(); navigate('customer'); }}>Reset</Button>
        </MockPanel>
      </div>
      {panel === 'kyc' && <KycPanel />}
      {panel === 'scoring' && <ScoringPanel />}
      {panel === 'call' && <CallDrawer />}
      {panel === 'decision' && <DecisionPanel />}
      {panel === 'activation' && <ActivationPanel />}
      {panel === 'notes' && <NotesDrawer />}
      {panel === 'plans-decision' && (
        <PlansDrawer
          onBack={() => {
            update((s) => (s.call.pendingPlan ? withNote({ ...s, scoring: { ...s.scoring, planKey: s.call.pendingPlan }, call: { ...s.call, pendingPlan: null } }, { kind: 'Plan change', text: `Changed to ${planOf(s.call.pendingPlan).plan} at the decision.` }) : s));
            navigate('customer', 'decision');
          }}
        />
      )}
    </MoosShell>
  );
}
