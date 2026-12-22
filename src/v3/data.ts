// The V3 customer page's example application. Option lists marked "Mo.OS"
// are copied from the current Moos / mo-core code so the mockup doesn't
// invent values the system doesn't have.

export const customer = {
  name: 'Felix Okoth Ochieng',
  email: 'felixokoth848@gmail.com',
  idNumber: '34174499',
  idType: 'National ID',
  mpesa: '254700288057',
  mpesaOnWhatsApp: 'Yes',
  purchaseMode: 'Loan',
  saleType: '1P',
  loanType: 'FIRST LOAN',
  submitted: '9 Nov 2026',
  resubmitted: '2 Dec 2026',
  salesAgent: '657_Peter',
  callingAgent: 'You',
  requestedPurchaseDate: '2 Dec 2026, 10:54 AM',
  home: 'Gatina Road, Kawangware, Nairobi',
  preferredDelivery: 'Kawangware Stage, opposite Naivas, Nairobi',
  crbScore: '5_score',
  pastDefaults: 'No past defaults',
  nok: { name: 'Janet Chola', idNumber: '10833763', phone: '254722262284', relationship: 'Father_Mother' },
} as const;

export const idHolder = { name: customer.name, idNumber: customer.idNumber, dob: '14.03.1996', phone: customer.mpesa };

export type PlanKey = 'cur_s6' | 'cur_st25' | 'cur_lite' | 'a35_s6' | 'a35_st25' | 'a35_lite' | 'ip13_s6' | 'ip13_st35';

export interface PlanOption {
  key: PlanKey;
  device: string;
  cashPrice: number;
  plan: string;
  months: number;
  deposit: number;
  depositNote?: string;
  weekly: number;
  tag?: string;
}

// "Products and plans": plans per device this customer is eligible for.
export const PLAN_OPTIONS: PlanOption[] = [
  { key: 'cur_s6', device: 'Samsung Galaxy S24 Ultra 256GB', cashPrice: 24999, plan: 'MoSaver', months: 6, deposit: 12500, depositNote: '50%', weekly: 1590, tag: 'Lowest total' },
  { key: 'cur_st25', device: 'Samsung Galaxy S24 Ultra 256GB', cashPrice: 24999, plan: 'MoStandard 25', months: 12, deposit: 2999, weekly: 970, tag: 'Original selection' },
  { key: 'cur_lite', device: 'Samsung Galaxy S24 Ultra 256GB', cashPrice: 24999, plan: 'MoLite', months: 12, deposit: 2999, weekly: 890 },
  { key: 'a35_s6', device: 'Samsung Galaxy A35 128GB', cashPrice: 17499, plan: 'MoSaver', months: 6, deposit: 8750, depositNote: '50%', weekly: 1110, tag: 'Lowest total' },
  { key: 'a35_st25', device: 'Samsung Galaxy A35 128GB', cashPrice: 17499, plan: 'MoStandard 25', months: 12, deposit: 1999, weekly: 680 },
  { key: 'a35_lite', device: 'Samsung Galaxy A35 128GB', cashPrice: 17499, plan: 'MoLite', months: 12, deposit: 1999, weekly: 620 },
  { key: 'ip13_s6', device: 'iPhone 13 128GB', cashPrice: 32999, plan: 'MoSaver', months: 6, deposit: 16500, depositNote: '50%', weekly: 2100, tag: 'Lowest total' },
  { key: 'ip13_st35', device: 'iPhone 13 128GB', cashPrice: 32999, plan: 'MoStandard 35', months: 12, deposit: 4999, weekly: 1290 },
];

export const ORIGINAL_PLAN: PlanKey = 'cur_st25';

export function planOf(key: PlanKey): PlanOption {
  return PLAN_OPTIONS.find((p) => p.key === key) ?? PLAN_OPTIONS[1];
}

export function kes(n: number): string {
  return `KES ${n.toLocaleString('en-KE')}`;
}

export type DocKey = 'front' | 'back' | 'selfie' | 'mpesa';

export const DOCS: { key: DocKey; name: string }[] = [
  { key: 'front', name: 'ID front' },
  { key: 'back', name: 'ID back' },
  { key: 'selfie', name: 'Selfie' },
  { key: 'mpesa', name: 'M-Pesa statement' },
];

// Mo.OS: the outcomes a scorer can pick (credit-config resolver,
// SELECTABLE_CREDIT_STATUSES). `toCall` follows mapCreditStatusToStageAndLoanStatus.
export type OutcomeId = 'pnr' | 'ploan' | 'cash' | 'mpesa' | 'id' | 'kin' | 'zdemo' | 'zdup';

export const OUTCOMES: { id: OutcomeId; label: string; toCall: boolean; result: string }[] = [
  { id: 'pnr', label: 'Pre-approved - Not Reached/Not Ready', toCall: true, result: 'Stays in the call queue for another attempt.' },
  { id: 'ploan', label: 'Pre-approved Loan', toCall: true, result: 'Goes to the screening call.' },
  { id: 'cash', label: 'Approved Cash Offer - Credit', toCall: false, result: 'Decided as a cash offer. No call needed.' },
  { id: 'mpesa', label: 'MPESA Number Fail', toCall: false, result: 'Sent back to the sales agent to resubmit.' },
  { id: 'id', label: 'ID Fail', toCall: false, result: 'Sent back to the sales agent to resubmit.' },
  { id: 'kin', label: 'Kin Fail', toCall: false, result: 'Sent back to the sales agent to resubmit.' },
  { id: 'zdemo', label: 'Z Demo', toCall: false, result: 'Closed as a demo application.' },
  { id: 'zdup', label: 'Z Duplicate', toCall: false, result: 'Closed as a duplicate.' },
];

// Mo.OS: selectable pending KYC tags, in the order and spelling Moos shows.
export const KYC_TAGS = [
  'returned to caller view',
  'All fails corrected',
  'Customer ID FRONT image not provided',
  'Customer ID BACK image not provided',
  'Customer ID scan image unclear',
  'Customer face in selfie image unclear',
  'MPESA gaps RECENT 2mths, send new MPESA number 6 months',
  'MPESA gaps EARLIER 2mths, resend 12 mths or new MPESA number 6 months',
  'staff CASH full',
  'staff CASH 3mths',
  'Change to NEW NOK/ALT',
] as const;

// Mo.OS: credit call status options. Every status except "Not reached"
// moves the application to the decision.
export const CALL_STATUSES = [
  'ok reached',
  'Not reached',
  'Reached but Not ready for call now',
  'Not ready to pick product',
  'Not ready to accept price',
  'not reached 3X',
  'No data Consent',
  'impersonation',
  'Not on Terms',
  'Out of ZONE NO to CASH',
  'Out of ZONE YES to CASH',
] as const;

// Mo.OS: when to call back, from the screening-consent question.
export const CALLBACK_WHEN = [
  'No call later This hour',
  'No call later 1 to 2 pm',
  'No call later 4 to 5 pm',
  'Not ready now, ready later this week',
  'Not ready now, ready later this month',
] as const;

// Mo.OS option lists from the credit call form.
export const PRIMARY_USE = ['Income-generating use', 'Personal use', 'Work-required device', 'Household/shared', 'Gifting it to someone', 'Buying on behalf of someone else', 'Other'] as const;
export const INCOME_SOURCES = ['Salaried/formal employment', 'Business owner', 'Gig/platform work (such as Uber, Bolt, Delivery)', 'Casual labor', 'Student', 'Unemployed', 'Other'] as const;
export const PAYER = ['Yes the one paying for the full loan', 'Not the one paying for the loan'] as const;
export const DELIVERY_TYPES = ['Merchant Shop', 'Mophones Shop', 'Home', 'Work'] as const;
export const DELIVERY_SLOTS = ['Morning (10:00 AM – 1:00 PM)', 'Lunch (1:00 PM – 2:00 PM)', 'Afternoon (2:00 PM – 5:00 PM)', 'Evening (5:00 PM – 8:00 PM)', 'After Hours (8:00 PM – 10:00 PM)'] as const;
export const COUNTIES = ['Nairobi', 'Nakuru', 'Mombasa', 'Other'] as const;
export const AGENT_RATINGS = [
  'Bad_Had to be told almost everything afresh',
  'Low_Was aware of a few but had more questions',
  'Avg_Was aware of most but not exact on pricing or terms',
  'Good_Was fully aware of all pricing and products and loan terms',
  'Call was not concluded',
] as const;

// Mo.OS: the six M-PESA statement questions, in order; 3 correct to pass.
export const MPESA_PASS_MARK = 3;
export const MPESA_QUESTIONS: { id: string; text: string; answers: string[] }[] = [
  {
    id: 'recent',
    text: 'Could you share the specific details of any recent transaction from the last week? A payment or purchase you made, with an approximate amount and to whom or where the payment was made (for example, name of person, shop, business, or bill payment).',
    answers: ['KES 1,200 to Naivas Kawangware – 11 Dec', 'KES 450 to Kawangware Fresh Mart – 10 Dec', 'KES 2,000 to Grace W*** (07** *** 092) – 9 Dec'],
  },
  {
    id: 'highest',
    text: "What is the highest amount you've recently received from someone, and who did you receive it from?",
    answers: ['KES 12,500 from John K*** (07** *** 418) – 14 Nov', 'KES 8,000 from Grace W*** (07** *** 092) – 3 Nov', 'KES 6,200 from Equity Bank – 28 Oct', 'KES 5,000 from Peter M*** (07** *** 765) – 21 Oct'],
  },
  { id: 'fuel', text: 'Which petrol station or fuel brand do you commonly use?', answers: ['Rubis Kawangware – last paid 8 Dec (most recent)', 'Astrol Naivasha Road – last paid 22 Nov', 'TotalEnergies Ngong Road – last paid 2 Nov'] },
  { id: 'shops', text: 'Which shops or supermarkets do you frequently pay via M-Pesa?', answers: ['Naivas – 9 payments', 'Quickmart – 4 payments', 'Kawangware Fresh Mart – 3 payments'] },
  { id: 'kplc', text: 'What is the last amount you paid to KPLC?', answers: ['KES 1,000 – 1 Dec', 'KES 500 – 14 Nov'] },
  { id: 'sender', text: 'Could you share the name or last 3 digits of one of the people who sends you money frequently?', answers: ['John K*** (…418) – 6 times', 'Grace W*** (…092) – 4 times'] },
];

// Design: the decision options for the unified page. Mo.OS today has no
// "Return for resubmission" or "Drop off" at this point; resubmission comes
// from the scoring fails.
export type DecisionId = 'approve' | 'approvechg' | 'cash' | 'resub' | 'backcall' | 'reject' | 'drop';

export const DECISIONS: { id: DecisionId; label: string; note?: string }[] = [
  { id: 'approve', label: 'Approve' },
  { id: 'approvechg', label: 'Approve with a different price plan' },
  { id: 'cash', label: 'Cash offer', note: 'The customer gets a cash offer instead of a loan.' },
  { id: 'resub', label: 'Return for resubmission', note: 'The application goes back to the sales agent to fix and resubmit.' },
  { id: 'backcall', label: 'Back to call' },
  { id: 'reject', label: 'Reject', note: 'The application is closed.' },
  { id: 'drop', label: 'Drop off', note: 'The customer dropped off. The application is closed.' },
];

// Mo.OS: the cash-offer variants in the decision's "Credit Process" step.
export const CASH_OFFER_TYPES = ['Approved Cash Offer', 'Approved Cash - Wants Cash', 'Approved Cash - No Consent', 'Approved Cash - Out of Zone', 'Approved Cash - Not on Terms', 'Approved Cash - Credit'] as const;

// Mo.OS: decline tags (DECISION_OUTCOME_TAGS), used here as reject reasons.
export const REJECT_REASONS = ['2_NOT ON TERMS', '2_pre approved NOT ON TERMS', '7_NOT READY', '7_pre approved and replied NOT READY', '6_Other Suitable Credit', 'Y_LOST'] as const;

// Mo.OS: fate guide seed default puts the green band below 10% SDI.
export const FATE_GUIDE = {
  sdi: '6.71%',
  band: 'GREEN',
  greenMax: '10.0%',
  approved: 24999,
  plans: ['MoSaver', 'MoStandard 25', 'MoStandard 35'],
};

export const VALIDATIONS = {
  customer: [
    { check: 'DUPLICATE', checked: '18/11/2026', result: 'Passed' },
    { check: 'IPRS', checked: '18/11/2026', result: 'Passed' },
    { check: 'MPESA', checked: '18/11/2026', result: 'Passed' },
  ],
  nok: [
    { check: 'DUPLICATE', checked: '19/11/2026', result: 'Passed' },
    { check: 'IPRS', checked: '19/11/2026', result: 'Passed' },
    { check: 'MPESA', checked: '19/11/2026', result: 'Passed' },
  ],
  prospect: [
    { check: 'M-PESA STATEMENT', checked: '2/12/2026', result: 'Passed' },
    { check: 'KRA', checked: '2/12/2026', result: 'Not checked' },
    { check: 'LIVENESS', checked: '2/12/2026', result: 'Passed' },
    { check: 'RISK', checked: '2/12/2026', result: 'Passed' },
    { check: 'CRB', checked: '2/12/2026', result: 'Passed' },
  ],
  nokConsent: 'Verified',
};

export const CRB_REPORT = [
  { label: 'CRB score', value: '5_score' },
  { label: 'Past defaults', value: 'No past defaults' },
  { label: 'Open loans', value: 'Up to KES 20,000, no overdues' },
  { label: 'Recent loans', value: 'Paid a recent loan over 5k' },
  { label: 'Big loan default', value: 'No' },
];

export const ACTIVATION = {
  payment: { initial: 12500, balance: 12500, check: 'Verified', code: 'ULFE5XPRJ', time: '14 Dec, 09:41' },
  delivery: { status: 'With rider · Kevin Mwangi · picked up 09:12', location: 'Kawangware, Nairobi' },
  otp: { system: '333297', rider: '333297', status: 'OTP Submitted', match: 'Matched' },
  stages: ['1_Deposit & Delivery location', '2_Delivery', '3_Device lock', '4_Activation'],
  currentStage: 1,
  firstPaymentDue: 'Fri 18 Dec',
};
