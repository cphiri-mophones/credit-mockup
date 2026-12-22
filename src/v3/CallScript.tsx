import type { ReactNode } from 'react';
import { useState } from 'react';
import { Button } from '../components/ui';
import {
  AGENT_RATINGS,
  CALL_STATUSES,
  CALLBACK_WHEN,
  COUNTIES,
  customer,
  DELIVERY_SLOTS,
  DELIVERY_TYPES,
  INCOME_SOURCES,
  kes,
  MPESA_PASS_MARK,
  MPESA_QUESTIONS,
  ORIGINAL_PLAN,
  PAYER,
  planOf,
  PRIMARY_USE,
} from './data';
import { stamp, useV3, withNote, type Grade } from './state';
import { Choices, Kv, SectionTitle, Select } from './ui';

const CONSENT = ['Yes – proceed', 'Call back', 'Not ready for a loan', 'Customer not reached'];

// Required answers, in script order. Call status (17) gates submission.
const REQUIRED = ['consent', 'idNumber', 'address', 'terms', 'battery', 'use', 'payer', 'income', 'contract', 'hospicash', 'mpesaOk', 'delivery', 'pickDate', 'pickSlot', 'rating', 'notes', 'status'] as const;

function Q({ n, text, hint, children }: { n: number; text: ReactNode; hint?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gray-100 text-xs font-bold">{n}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="text-sm font-semibold text-gray-900">{text}</p>
        {hint && <p className="text-xs text-gray-600">{hint}</p>}
        {children}
      </div>
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5 border-t border-gray-200 pt-4 first:border-0 first:pt-0">
      <h2 className="text-xs font-bold uppercase tracking-wide text-indigo-700">{title}</h2>
      {children}
    </section>
  );
}

export function CallSummary() {
  const { state } = useV3();
  const plan = planOf(state.scoring.planKey);
  return (
    <aside className="flex flex-col gap-4 text-sm">
      <section>
        <SectionTitle>Call status</SectionTitle>
        <Kv label="Status" value={state.call.status || 'Not set'} />
      </section>
      <section>
        <SectionTitle>Customer details</SectionTitle>
        <dl>
          <Kv label="Full name" value={customer.name} copy={customer.name} />
          <Kv label="ID number" value={customer.idNumber} copy={customer.idNumber} />
          <Kv label="Phone number" value={customer.mpesa} copy={customer.mpesa} />
          <Kv label="Email" value={customer.email} copy={customer.email} />
        </dl>
      </section>
      <section>
        <SectionTitle>Product selected</SectionTitle>
        <dl>
          <Kv label="Product" value={plan.device} copy={plan.device} />
          <Kv label="Price plan" value={plan.plan.toUpperCase().replace(/ /g, '')} />
          <Kv label="Initial deposit" value={kes(plan.deposit)} />
          <Kv label="Weekly instalment" value={kes(plan.weekly)} />
          <Kv label="Total loan" value={kes(plan.deposit + plan.weekly * plan.months * 4)} />
          <Kv label="Cash price" value={kes(plan.cashPrice)} />
        </dl>
      </section>
      <section>
        <SectionTitle>Credit details</SectionTitle>
        <dl>
          <Kv label="Credit process" value="Await Credit Call" />
          <Kv label="CRB score" value={customer.crbScore} />
          <Kv label="Past defaults" value={customer.pastDefaults} />
        </dl>
      </section>
      <section>
        <SectionTitle>NOK details</SectionTitle>
        <dl>
          <Kv label="Full name" value={customer.nok.name} copy={customer.nok.name} />
          <Kv label="ID number" value={customer.nok.idNumber} copy={customer.nok.idNumber} />
          <Kv label="Phone number" value={customer.nok.phone} copy={customer.nok.phone} />
          <Kv label="Relationship" value={customer.nok.relationship} />
        </dl>
      </section>
      <section>
        <SectionTitle>Additional information</SectionTitle>
        <dl>
          <Kv label="Calling agent" value={customer.callingAgent} />
          <Kv label="Sales person" value={customer.salesAgent} />
          <Kv label="Requested purchase date" value={customer.requestedPurchaseDate} />
        </dl>
      </section>
    </aside>
  );
}

export function CallScript({ onOpenPlans, onSubmitted }: { onOpenPlans: () => void; onSubmitted: () => void }) {
  const { state, update } = useV3();
  const c = state.call;
  const a = c.answers;
  const readOnly = state.phase !== 'call';
  const [shown, setShown] = useState<string[]>([]);
  const set = (k: string) => (v: string) => update((s) => ({ ...s, call: { ...s.call, answers: { ...s.call.answers, [k]: v } } }));
  const plan = planOf(state.scoring.planKey);
  const pending = c.pendingPlan ? planOf(c.pendingPlan) : null;
  const saver = planOf('cur_s6');

  const grades = MPESA_QUESTIONS.map((q) => c.mpesaGrades[q.id] ?? '');
  const correct = grades.filter((g) => g === 'correct').length;
  const asked = grades.filter(Boolean).length;
  const remaining = MPESA_QUESTIONS.length - asked;
  const tally =
    correct >= MPESA_PASS_MARK
      ? `Passes: ${correct} of ${asked} correct.`
      : correct + remaining < MPESA_PASS_MARK
        ? `${correct} of ${asked} correct and the customer can't reach ${MPESA_PASS_MARK}. Escalate with a callback or note it for the decision. This is not a decline on its own.`
        : `${correct} of ${asked} correct · ${MPESA_PASS_MARK} needed to pass.`;

  // Answers only count when their question is showing.
  const consent = a.consent ?? '';
  const stopsEarly = consent !== '' && consent !== 'Yes – proceed';
  const answered = REQUIRED.filter((k) => (a[k] ?? (k === 'hospicash' ? 'Yes' : '')) !== '' || (k === 'status' && c.status)).length;
  const ready = c.status !== '' && (stopsEarly ? consent !== 'Call back' || (a.cbWhen && a.cbTime) : answered === REQUIRED.length);

  const submit = () => {
    update((s) =>
      withNote(
        { ...s, phase: s.call.status === 'Not reached' ? 'call' : 'decision', call: { ...s.call, savedAt: stamp() } },
        {
          kind: 'Screening call',
          text: stopsEarly ? `Call stopped at question 1: ${consent}.` : `Call completed. M-PESA questions: ${correct} of ${asked} correct.`,
          flag: `Call status: ${s.call.status}`,
        },
      ),
    );
    onSubmitted();
  };

  if (!c.started) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-lg bg-indigo-50 p-5">
        <p className="text-sm">Start the call now and show the script.</p>
        <Button disabled={readOnly} onClick={() => update((s) => ({ ...s, call: { ...s.call, started: true } }))}>Start call</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <fieldset disabled={readOnly} className="flex flex-col gap-6">
        <Group title="Introduction & identity">
          <Q n={1} text="Hello, my name is [Agent] and I am calling you from MoPhones for the final step of your phone loan application. Am I speaking with [Customer name]? This call is recorded for future reference and takes about 5 minutes. May I proceed with your loan application? *">
            <Choices label="Proceed" value={consent} onChange={set('consent')} options={CONSENT} />
            {consent === 'Call back' && (
              <div className="grid gap-2 rounded-lg bg-gray-50 p-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-xs font-semibold">When should we call back?<Select label="When to call back" value={a.cbWhen ?? ''} onChange={set('cbWhen')} options={CALLBACK_WHEN} /></label>
                <label className="flex flex-col gap-1 text-xs font-semibold">Preferred time<Select label="Preferred time" value={a.cbTime ?? ''} onChange={set('cbTime')} options={DELIVERY_SLOTS} /></label>
                <p className="text-xs text-gray-600 sm:col-span-2">Callbacks appear in the Decision list under Callbacks due.</p>
              </div>
            )}
          </Q>
          {!stopsEarly && (
            <>
              <Q n={2} text="Kindly confirm your ID number. This will be your account number with MoPhones. *" hint="Let the customer tell the number.">
                <input aria-label="ID number answer" value={a.idNumber ?? ''} onChange={(e) => set('idNumber')(e.target.value)} className="min-h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                {a.idNumber && a.idNumber !== customer.idNumber && <span className="text-xs font-semibold text-red-700">Doesn't match the ID on the application.</span>}
              </Q>
              <Q n={3} text="Please confirm your detailed home location, including the town, estate, road, building or a nearby landmark such as a church, school, market, petrol station, police station or hospital. *">
                <textarea aria-label="Address" placeholder="Address" value={a.address ?? ''} onChange={(e) => set('address')(e.target.value)} className="min-h-16 rounded-lg border border-gray-300 p-3 text-sm" />
                <input aria-label="Map link" placeholder="Map link (optional)" value={a.map ?? ''} onChange={(e) => set('map')(e.target.value)} className="min-h-10 rounded-lg border border-gray-300 px-3 text-sm" />
              </Q>
            </>
          )}
        </Group>

        {!stopsEarly && (
          <>
            <Group title="Product & terms">
              <Q n={4} text={`Please confirm your understanding of the purchase details by stating your repayment tenure and weekly instalment amount for ${plan.device}.`}>
                <p className="text-sm text-gray-700">Duration: {plan.months} months · Weekly instalment: {kes(plan.weekly)}</p>
                <p className="text-xs font-semibold">Was this answered correctly? *</p>
                <Choices label="Terms answered" value={a.terms ?? ''} onChange={set('terms')} options={['Correct', 'Not correct']} />
                <div className="flex flex-col gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm">
                  <p>Check whether the customer is eligible for the MoSaver – 6 Months plan. If they are, offer to switch them to it, since it has the lowest total cost: {kes(saver.deposit)} deposit · {kes(saver.weekly)} / week.</p>
                  {(pending || c.planSaved) && (
                    <p className="font-semibold">{c.planSaved ? 'New plan saved' : 'New plan, not saved yet'}: {(pending ?? plan).device} · {(pending ?? plan).plan} · {kes((pending ?? plan).weekly)} / week</p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <Button variant="secondary" onClick={onOpenPlans}>{c.planSaved ? 'Change again' : 'Check out products and plans'}</Button>
                    {pending && (
                      <Button onClick={() => update((s) => withNote({ ...s, scoring: { ...s.scoring, planKey: pending.key }, call: { ...s.call, pendingPlan: null, planSaved: true } }, { kind: 'Plan change', text: `Changed to ${pending.plan} on ${pending.device}.` }))}>Save new plan</Button>
                    )}
                    {(pending || c.planSaved) && (
                      <Button variant="ghost" onClick={() => update((s) => ({ ...s, scoring: { ...s.scoring, planKey: ORIGINAL_PLAN }, call: { ...s.call, pendingPlan: null, planSaved: false } }))}>{c.planSaved ? 'Back to original' : 'Keep original'}</Button>
                    )}
                  </div>
                </div>
              </Q>
              <Q n={5} text="Your selected phone has a battery capacity of a minimum of 85%. Do you have any questions on this? *">
                <Choices label="Battery questions" value={a.battery ?? ''} onChange={set('battery')} options={['No questions', 'Has questions']} />
              </Q>
              <Q n={6} text="How do you intend to use the phone you are purchasing? *">
                <Select label="Primary use" value={a.use ?? ''} onChange={set('use')} options={PRIMARY_USE} />
              </Q>
              <Q n={7} text="Will you be the one paying for the phone? *">
                <Choices label="Payer" value={a.payer ?? ''} onChange={set('payer')} options={[...PAYER]} />
              </Q>
              <Q n={8} text="What is your main source of income? *" hint="Do not ask leading questions. Select the most appropriate option depending on the customer's response.">
                <Select label="Main source of income" value={a.income ?? ''} onChange={set('income')} options={INCOME_SOURCES} />
              </Q>
              <Q n={9} text="We would also like to remind you of some of our terms and conditions. Do you accept these contract terms? *" hint="Read the text to the customer.">
                <ul className="flex flex-col gap-1.5 rounded-lg bg-gray-50 p-3 text-xs text-gray-700">
                  <li><b>12-month warranty.</b> Manufacturing and software issues are covered for 12 months. Warranty and MoCare are cancelled if the device is repaired elsewhere or tampered with.</li>
                  <li><b>Refund policy.</b> Full deposit back, or an upgrade/downgrade, if the device is returned in the same condition within 2 working days.</li>
                  <li><b>Serviced or lost.</b> Instalments continue while the device is being serviced or if it is lost.</li>
                  <li><b>No tampering.</b> Removing or tampering with MoPhones software or hardware may lead to repossession or legal action.</li>
                  <li><b>Honesty of customer.</b> Buying for someone else without saying so may breach the financing agreement.</li>
                </ul>
                <Choices label="Contract terms" value={a.contract ?? ''} onChange={set('contract')} options={['I agree', 'Not on Terms']} />
              </Q>
              <Q n={10} text="Hospicash: do you allow us to share your personal information with JUBILEE so that you are enrolled? *">
                <p className="text-xs text-gray-700">If admitted overnight, Jubilee pays KES 1,000 a night, up to 30 nights over the loan term. SHA-accredited or Jubilee panel hospitals only; the second weekly instalment must have been paid.</p>
                <p className="text-xs font-semibold text-green-800">Answered in the mobile app: Yes · 28 Nov</p>
                <Choices label="Hospicash" value={a.hospicash ?? 'Yes'} onChange={set('hospicash')} options={['Yes', 'No']} />
              </Q>
            </Group>

            <Group title="M-PESA validation questions">
              <Q n={11} text="Before we continue, I just need to quickly confirm a few details from your recent M-PESA transactions for security. It will be very quick. Is that okay?" hint={`Get correct answers to ${MPESA_PASS_MARK} questions to move on.`}>
                <ol className="flex flex-col gap-3">
                  {MPESA_QUESTIONS.map((q) => {
                    const g = c.mpesaGrades[q.id] ?? '';
                    const open = shown.includes(q.id);
                    return (
                      <li key={q.id} className="flex flex-col gap-2 rounded-lg border border-gray-200 p-3">
                        <p className="text-sm">{q.text}</p>
                        <button type="button" className="self-start text-xs font-semibold text-indigo-700" onClick={() => setShown((s) => (open ? s.filter((x) => x !== q.id) : [...s, q.id]))}>
                          {open ? 'Hide possible answers' : 'Show possible answers'}
                        </button>
                        {open && (
                          <ul className="list-disc pl-5 text-xs text-gray-700">
                            {q.answers.map((ans) => <li key={ans}>{ans}</li>)}
                            <li className="list-none text-gray-500">Source: Statement analysis</li>
                          </ul>
                        )}
                        <Choices
                          label={`Grade ${q.id}`}
                          value={g === 'correct' ? 'Correct' : g === 'wrong' ? 'Not correct' : ''}
                          onChange={(v) => update((s) => ({ ...s, call: { ...s.call, mpesaGrades: { ...s.call.mpesaGrades, [q.id]: (v === 'Correct' ? 'correct' : v ? 'wrong' : '') as Grade } } }))}
                          options={['Correct', 'Not correct']}
                        />
                      </li>
                    );
                  })}
                </ol>
                <p className={`rounded-lg p-3 text-sm font-semibold ${correct >= MPESA_PASS_MARK ? 'bg-green-50 text-green-900' : 'bg-gray-50 text-gray-800'}`}>{tally}</p>
              </Q>
              <Q n={12} text="Did the customer answer the M-PESA validation questions in a satisfactory manner? *">
                <Choices label="M-PESA satisfactory" value={a.mpesaOk ?? ''} onChange={set('mpesaOk')} options={['Yes', 'No', 'Outage period', 'Did not ask']} />
              </Q>
            </Group>

            <Group title="Location & delivery">
              <Q n={13} text="I see you have selected to pick up / have your phone delivered at [delivery type]. Is this correct? *" hint="Delivery day defaults to the approval date. Ops confirms the actual delivery time with the customer.">
                <Choices label="Delivery type" value={a.delivery ?? ''} onChange={set('delivery')} options={[...DELIVERY_TYPES]} />
                {a.delivery === 'Work' && (
                  <div className="grid gap-2 rounded-lg bg-gray-50 p-3">
                    <Select label="Work county" value={a.workCounty ?? ''} onChange={set('workCounty')} options={COUNTIES} placeholder="Select county…" />
                    <input aria-label="Employer" placeholder="Company / employer name" value={a.employer ?? ''} onChange={(e) => set('employer')(e.target.value)} className="min-h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                    <textarea aria-label="Work address" placeholder="Building, road, floor or nearby landmark" value={a.workAddress ?? ''} onChange={(e) => set('workAddress')(e.target.value)} className="min-h-14 rounded-lg border border-gray-300 p-3 text-sm" />
                  </div>
                )}
                {a.delivery === 'Home' && <p className="text-xs text-gray-600">Home uses the address from question 3{a.address ? ` (${a.address})` : ''}. Nothing else to capture.</p>}
              </Q>
              <Q n={14} text="When will you pick / want to have the device delivered? *">
                <div className="grid gap-2 sm:grid-cols-2">
                  <Select label="Delivery date" value={a.pickDate ?? ''} onChange={set('pickDate')} options={['Tue 22 Dec', 'Wed 23 Dec', 'Thu 24 Dec', 'Sat 26 Dec', 'Mon 28 Dec']} />
                  <Select label="Delivery slot" value={a.pickSlot ?? ''} onChange={set('pickSlot')} options={DELIVERY_SLOTS} />
                </div>
              </Q>
            </Group>
          </>
        )}

        <Group title="Wrap-up">
          {!stopsEarly && (
            <>
              <Q n={15} text="Agent rating: the customer's level of understanding of the product, loan terms and pricing. This helps MoPhones improve the sales process, marketing and sales team training. *">
                <Select label="Agent rating" value={a.rating ?? ''} onChange={set('rating')} options={AGENT_RATINGS} />
              </Q>
              <Q n={16} text="Thank you for taking the time to answer these questions! You can expect a final decision on your credit application in the next few minutes. Have a great day ahead! *" hint="All other notes and questions after the call.">
                <textarea aria-label="Notes after the call" value={a.notes ?? ''} onChange={(e) => set('notes')(e.target.value)} className="min-h-16 rounded-lg border border-gray-300 p-3 text-sm" />
              </Q>
            </>
          )}
          <Q n={17} text="Call status *" hint="Select the outcome of the call before submitting. Every status except Not reached moves the application to the final decision.">
            <Select label="Call status" value={c.status} onChange={(v) => update((s) => ({ ...s, call: { ...s.call, status: v } }))} options={CALL_STATUSES} placeholder="Select call status" />
          </Q>
        </Group>
      </fieldset>

      {!readOnly && (
        <div className="sticky bottom-0 flex flex-wrap items-center justify-end gap-2 border-t border-gray-200 bg-white py-3 pr-16">
          <span className="mr-auto text-xs text-gray-600">
            {c.savedAt ? `Saved draft: ${c.savedAt} · ` : ''}
            {stopsEarly ? 'Call stopped at question 1' : `${answered} of ${REQUIRED.length} answered`}
          </span>
          <Button variant="secondary" onClick={() => update((s) => ({ ...s, call: { ...s.call, savedAt: stamp() } }))}>Save progress</Button>
          <Button onClick={submit} disabled={!ready}>Submit call</Button>
        </div>
      )}
    </div>
  );
}
