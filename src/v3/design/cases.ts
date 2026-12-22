// The applicants behind the Decision and Activation list rows. The design
// only draws Felix's customer page (a resubmission), so every other row opens
// the same page with its own details; only rows the design marks as
// Resubmission get the old/new document compare.

export interface Applicant {
  name: string;
  idNumber: string;
  phone: string;
  email: string;
  buyOn: string;
  resub: boolean;
  submitted: string;
  notes: number;
  // Where the customer page starts, matching the row's stage.
  start: Record<string, unknown>;
}

const NEW = {};
const SCORING = { kycDone: true };
const CALL = { phase: 2, kycDone: true };
const DECISION = { phase: 3, kycDone: true };
const APPROVED = { phase: 6, kycDone: true };
const ACTIVATE = { phase: 6, kycDone: true, actOpen: true };
const ACTIVATED = { phase: 7, kycDone: true, actDone: true, pm: 'y_loan' };
const DECLINED = { phase: 4, kycDone: true, decision: 'reject' };

function applicant(name: string, idNumber: string, phone: string, buyOn: string, start: Record<string, unknown>, resub = false): Applicant {
  const [first, , last] = name.toLowerCase().split(' ');
  return { name, idNumber, phone, email: `${first}.${last}@gmail.com`, buyOn, resub, submitted: '9 Nov 2026', notes: resub ? 6 : 5, start };
}

export const FELIX: Applicant = {
  name: 'Felix Okoth Ochieng',
  idNumber: '34174499',
  phone: '254700288057',
  email: 'felixokoth848@gmail.com',
  buyOn: 'FIRST LOAN',
  resub: true,
  submitted: '9 Nov 2026',
  notes: 6,
  start: NEW,
};

// Keyed by application reference (Decision list) or customer ID (Activation list).
export const APPLICANTS: Record<string, Applicant> = {
  'APP-20418': applicant('Grace Wanjiru Mwangi', '30218874', '254712604318', 'FIRST LOAN', CALL),
  'APP-20377': applicant('Wilson Njoroge Kamau', '28841207', '254722381904', 'SECOND LOAN', DECISION),
  'APP-20431': applicant('Samson Achieng Odhiambo', '33092615', '254700288057', 'FIRST LOAN', { ...CALL, callOpen: true }),
  'APP-20390': applicant('Cosmas Kiprotich Rono', '36650982', '254733519620', 'FIRST LOAN', NEW, true),
  'APP-20455': applicant('Weldon Mutua Kilonzo', '37026717', '254711470263', 'SECOND LOAN', NEW, true),
  'APP-20470': applicant('Diana Muthoni Karanja', '31525131', '254798106435', 'CASH', DECISION),
  'APP-20402': applicant('Alex Omondi Ouma', '39562129', '254726915748', 'FIRST LOAN', NEW),
  'APP-20444': applicant('Brian Otieno Wekesa', '35571036', '254745302871', 'FIRST LOAN', SCORING),
  'APP-20461': applicant('Mercy Chebet Langat', '34408819', '254707663192', 'CASH', SCORING),
  'APP-20412': applicant('Kevin Ouma Otieno', '32970154', '254790528416', 'FIRST LOAN', CALL),
  'APP-20398': applicant('Sylvia Kerubo Nyaboke', '29983340', '254718233069', 'SECOND LOAN', NEW, true),
  'APP-20385': applicant('Peter Njenga Mwangi', '30772846', '254729840157', 'FIRST LOAN', DECISION),
  'APP-20350': applicant('Lucy Akinyi Otieno', '33815570', '254701377624', 'FIRST LOAN', ACTIVATED),
  'APP-20366': applicant('John Mwangi Kariuki', '31140928', '254768941305', 'CASH', DECLINED),

  '39274461': applicant('Alex Omondi Ouma', '39274461', '254750298754', 'FIRST LOAN', ACTIVATE),
  '22456213': applicant('Sylvia Kerubo Nyaboke', '22456213', '254725846520', 'FIRST LOAN', APPROVED, true),
  '37841570': applicant('Samson Achieng Odhiambo', '37841570', '254767390467', 'FIRST LOAN', APPROVED),
  '39648195': applicant('Wilson Njoroge Kamau', '39648195', '254770825377', 'FIRST LOAN', ACTIVATE),
  '31525131': applicant('Diana Muthoni Karanja', '31525131', '254770241505', 'CASH', APPROVED),
  '21999883': applicant('Weldon Mutua Kilonzo', '21999883', '254793082061', 'CASH', APPROVED, true),
  '39515263': applicant('Cosmas Kiprotich Rono', '39515263', '254786665755', 'SECOND LOAN', APPROVED, true),
  '28335812': applicant('Mercy Chebet Langat', '28335812', '254734127884', 'SECOND LOAN', APPROVED),
  '30350932': applicant('Brian Otieno Wekesa', '30350932', '254785196458', 'FIRST LOAN', APPROVED),
  '23269227': applicant('Grace Wanjiru Mwangi', '23269227', '254783517017', 'FIRST LOAN', ACTIVATE),
};

// The design's own Felix variants, kept so its links still land where it meant.
export const FELIX_START: Record<string, Record<string, unknown>> = {
  '': NEW,
  call: { ...CALL, callOpen: true },
  act: APPROVED,
  actpop: ACTIVATE,
};
