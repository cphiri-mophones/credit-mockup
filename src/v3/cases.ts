// Illustrative Decision-list rows, taken from the V3 design. Only the first
// row's customer has a working customer page in this mockup.

export type View = 'ready' | 'callbacks' | 'waiting' | 'exceptions' | 'closed';

export interface Case {
  ref: string;
  name: string;
  idNumber: string;
  phone: string;
  waitAge: string;
  caseAge: string;
  plan: string;
  assignee: string;
  stage: string;
  next: string;
  blocking: string;
  due: string;
  dueSub: string;
  overdue?: boolean;
  lastCall: string;
  lastCallSub: string;
  buyOn: 'FIRST LOAN' | 'SECOND LOAN' | 'CASH';
  channel: 'Shop' | 'Agent' | 'Online' | 'Referral';
  view: View;
  // Which page state the row opens: the design links each row to a preset.
  opens: 'start' | 'call' | 'decision';
}

export const CASES: Case[] = [
  { ref: 'APP-20418', name: 'Grace Wanjiru Mwangi', idNumber: '30218874', phone: '254712604318', waitAge: '3h 05m', caseAge: '2d 4h', plan: 'MoStandard 35', assignee: 'Teresia W.', stage: 'Screening call', next: 'Call back', blocking: 'Customer asked for a callback', due: 'Overdue 1h 20m', dueSub: 'Callback was 13:10', overdue: true, lastCall: 'Attempt 2 · Callback requested', lastCallSub: 'Asked for 13:10 today', buyOn: 'FIRST LOAN', channel: 'Shop', view: 'callbacks', opens: 'call' },
  { ref: 'APP-20377', name: 'Wilson Njoroge Kamau', idNumber: '28841207', phone: '254722381904', waitAge: '2h 10m', caseAge: '1d 6h', plan: 'MoSaver', assignee: 'Joseph M.', stage: 'Final decision', next: 'Make final decision', blocking: '–', due: 'Overdue 25m', dueSub: 'Target was 14:05', overdue: true, lastCall: 'Attempt 1 · Reached', lastCallSub: 'Call completed', buyOn: 'SECOND LOAN', channel: 'Agent', view: 'ready', opens: 'decision' },
  { ref: 'APP-20431', name: 'Samson Achieng Odhiambo', idNumber: '33092615', phone: '254700288057', waitAge: '4h 30m', caseAge: '1d 2h', plan: 'MoStandard 25', assignee: 'You', stage: 'Screening call', next: 'Call again', blocking: 'Not reached · no answer', due: 'Callback due', dueSub: 'Retry at 14:30', lastCall: 'Attempt 2 · No answer', lastCallSub: 'Next retry 14:30', buyOn: 'FIRST LOAN', channel: 'Shop', view: 'callbacks', opens: 'call' },
  { ref: 'APP-20390', name: 'Cosmas Kiprotich Rono', idNumber: '36650982', phone: '254733519620', waitAge: '1h 15m', caseAge: '3d 1h', plan: 'MoSaver', assignee: 'Joseph M.', stage: 'Resubmission', next: 'Review resubmission', blocking: '–', due: 'in 45m', dueSub: '15:17', lastCall: '–', lastCallSub: '', buyOn: 'FIRST LOAN', channel: 'Online', view: 'ready', opens: 'start' },
  { ref: 'APP-20455', name: 'Weldon Mutua Kilonzo', idNumber: '37026717', phone: '254711470263', waitAge: '50m', caseAge: '2d 5h', plan: 'MoStandard 35', assignee: 'Unassigned', stage: 'Resubmission', next: 'Claim and review resubmission', blocking: '–', due: 'in 1h 30m', dueSub: '16:02', lastCall: '–', lastCallSub: '', buyOn: 'SECOND LOAN', channel: 'Agent', view: 'ready', opens: 'start' },
  { ref: 'APP-20470', name: 'Diana Muthoni Karanja', idNumber: '31525131', phone: '254798106435', waitAge: '40m', caseAge: '1d 1h', plan: 'MoStandard 25', assignee: 'You', stage: 'Final decision', next: 'Make final decision', blocking: '–', due: 'in 3h 30m', dueSub: '18:02', lastCall: 'Attempt 1 · Reached', lastCallSub: 'Call completed', buyOn: 'CASH', channel: 'Shop', view: 'ready', opens: 'decision' },
  { ref: 'APP-20402', name: 'Alex Omondi Ouma', idNumber: '39562129', phone: '254726915748', waitAge: '9h 12m', caseAge: '9h 12m', plan: 'MoSaver', assignee: 'Unassigned', stage: 'New', next: 'Claim and check KYC', blocking: '–', due: 'in 2h', dueSub: '16:32', lastCall: '–', lastCallSub: '', buyOn: 'FIRST LOAN', channel: 'Shop', view: 'ready', opens: 'start' },
  { ref: 'APP-20444', name: 'Brian Otieno Wekesa', idNumber: '35571036', phone: '254745302871', waitAge: '5h 40m', caseAge: '6h 02m', plan: 'MoStandard 25', assignee: 'You', stage: 'KYC & scoring', next: 'Complete scoring', blocking: '–', due: 'in 2h 30m', dueSub: '17:02', lastCall: '–', lastCallSub: '', buyOn: 'FIRST LOAN', channel: 'Agent', view: 'ready', opens: 'start' },
  { ref: 'APP-20461', name: 'Mercy Chebet Langat', idNumber: '34408819', phone: '254734127884', waitAge: '2h 00m', caseAge: '2h 40m', plan: 'MoStandard 25', assignee: 'Teresia W.', stage: 'KYC & scoring', next: 'Complete scoring', blocking: '–', due: 'in 3h', dueSub: '17:32', lastCall: '–', lastCallSub: '', buyOn: 'CASH', channel: 'Online', view: 'ready', opens: 'start' },
  { ref: 'APP-20412', name: 'Kevin Ouma Otieno', idNumber: '32970154', phone: '254718203946', waitAge: '6h 20m', caseAge: '1d 8h', plan: 'MoStandard 35', assignee: 'You', stage: 'Screening call', next: 'Call again', blocking: 'Not reached · phone off', due: 'Sat 09:00', dueSub: 'Next retry window', lastCall: 'Attempt 3 · Phone off', lastCallSub: 'Next retry Sat 09:00', buyOn: 'FIRST LOAN', channel: 'Agent', view: 'waiting', opens: 'call' },
  { ref: 'APP-20398', name: 'Sylvia Kerubo Nyaboke', idNumber: '29983340', phone: '254725846520', waitAge: '1d 2h', caseAge: '4d 3h', plan: 'MoStandard 35', assignee: 'Joseph M.', stage: 'Resubmission · awaiting corrected evidence', next: 'Wait for corrected evidence', blocking: 'ID back unclear · sent to seller', due: 'Seller by 17:00', dueSub: 'Not actionable yet', lastCall: '–', lastCallSub: '', buyOn: 'SECOND LOAN', channel: 'Referral', view: 'waiting', opens: 'start' },
  { ref: 'APP-20385', name: 'Peter Njenga Mwangi', idNumber: '30772846', phone: '254790118352', waitAge: '2h 01m', caseAge: '2d 7h', plan: 'MoStandard 25', assignee: 'You', stage: 'Final decision', next: 'Recover or escalate', blocking: 'M-PESA statement fetch failed', due: 'Overdue 2h', dueSub: 'Since 12:31', overdue: true, lastCall: 'Attempt 1 · Reached', lastCallSub: 'Call completed', buyOn: 'FIRST LOAN', channel: 'Online', view: 'exceptions', opens: 'decision' },
  { ref: 'APP-20350', name: 'Lucy Akinyi Otieno', idNumber: '33815570', phone: '254708664129', waitAge: '–', caseAge: '3d 2h', plan: 'MoSaver', assignee: 'You', stage: 'Approved', next: 'View outcome', blocking: '–', due: 'Closed', dueSub: 'Activated Thu 10 Dec', lastCall: 'Attempt 1 · Reached', lastCallSub: 'Call completed', buyOn: 'FIRST LOAN', channel: 'Shop', view: 'closed', opens: 'decision' },
  { ref: 'APP-20366', name: 'John Mwangi Kariuki', idNumber: '31140928', phone: '254741597203', waitAge: '–', caseAge: '2d 1h', plan: 'MoStandard 25', assignee: 'Joseph M.', stage: 'Declined', next: 'View outcome', blocking: '–', due: 'Closed', dueSub: 'Rejected Thu 10 Dec', lastCall: 'Attempt 2 · Reached', lastCallSub: 'Call completed', buyOn: 'CASH', channel: 'Agent', view: 'closed', opens: 'decision' },
];

export const PRIORITY_RULES = [
  { id: 'overdue', title: 'Overdue actions', detail: 'Any next action past its due time' },
  { id: 'callbacks', title: 'Callbacks due', detail: 'Callback or retry time has been reached' },
  { id: 'corrections', title: 'Ready corrections', detail: 'Resubmission with corrected evidence committed' },
  { id: 'oldest', title: 'Oldest actionable case', detail: 'Longest case age among cases that can be worked now' },
] as const;

export interface ActivationRow {
  phase: 'Out for delivery' | 'Needs activation';
  timeInQueue: string;
  status: string;
  name: string;
  idNumber: string;
  buyOn: 'FIRST LOAN' | 'SECOND LOAN' | 'CASH';
  plan: string;
  phone: string;
  seller: string;
  channel: string;
  callStatus: string;
}

export const ACTIVATION_ROWS: ActivationRow[] = [
  { phase: 'Needs activation', timeInQueue: '8h 32m', status: 'Ready for activation', name: 'Alex Omondi Ouma', idNumber: '39562129', buyOn: 'FIRST LOAN', plan: 'MOSAVER 6M', phone: '254750298754', seller: '833_Syrine', channel: 'Shop', callStatus: '–' },
  { phase: 'Out for delivery', timeInQueue: '8h 27m', status: 'With rider for delivery', name: 'Sylvia Kerubo Nyaboke', idNumber: '29983340', buyOn: 'FIRST LOAN', plan: 'MOSTANDARD35', phone: '254725846520', seller: '519_John', channel: 'Referral', callStatus: 'REACHED, NOT READY FOR CALL NOW' },
  { phase: 'Out for delivery', timeInQueue: '5h 30m', status: 'With rider for delivery', name: 'Samson Achieng Odhiambo', idNumber: '33092615', buyOn: 'FIRST LOAN', plan: '–', phone: '254767390467', seller: '519_John', channel: 'Referral', callStatus: 'OK REACHED' },
  { phase: 'Needs activation', timeInQueue: '5h 20m', status: 'Ready for activation', name: 'Wilson Njoroge Kamau', idNumber: '28841207', buyOn: 'FIRST LOAN', plan: 'MOSTANDARD35', phone: '254770825377', seller: '225_Terry', channel: 'Agent', callStatus: 'REACHED, NOT READY FOR CALL NOW' },
  { phase: 'Out for delivery', timeInQueue: '4h 39m', status: 'Ready for delivery', name: 'Diana Muthoni Karanja', idNumber: '31525131', buyOn: 'CASH', plan: 'MOSTANDARD25', phone: '254770241505', seller: '412_Mary', channel: 'Agent', callStatus: 'OK REACHED' },
  { phase: 'Out for delivery', timeInQueue: '3h 32m', status: 'Ready for delivery', name: 'Weldon Mutua Kilonzo', idNumber: '37026717', buyOn: 'CASH', plan: 'MOSTANDARD25', phone: '254793082061', seller: '412_Mary', channel: 'Agent', callStatus: '–' },
  { phase: 'Out for delivery', timeInQueue: '3h 24m', status: 'With rider for delivery', name: 'Cosmas Kiprotich Rono', idNumber: '36650982', buyOn: 'SECOND LOAN', plan: 'MOSTANDARD35', phone: '254786665755', seller: '657_Peter', channel: 'Online', callStatus: 'REACHED, NOT READY FOR CALL NOW' },
  { phase: 'Out for delivery', timeInQueue: '3h 6m', status: 'With rider for delivery', name: 'Mercy Chebet Langat', idNumber: '34408819', buyOn: 'SECOND LOAN', plan: 'MOSTANDARD25', phone: '254734127884', seller: '657_Peter', channel: 'Online', callStatus: 'NOT READY TO PICK PRODUCT' },
  { phase: 'Out for delivery', timeInQueue: '2h 7m', status: 'Ready for delivery', name: 'Brian Otieno Wekesa', idNumber: '35571036', buyOn: 'FIRST LOAN', plan: 'MOSTANDARD25', phone: '254785196458', seller: '225_Terry', channel: 'Agent', callStatus: 'OK REACHED' },
  { phase: 'Needs activation', timeInQueue: '1h 37m', status: 'Ready for activation', name: 'Grace Wanjiru Mwangi', idNumber: '30218874', buyOn: 'FIRST LOAN', plan: 'MOSAVER 6M', phone: '254783517017', seller: '833_Syrine', channel: 'Shop', callStatus: 'NOT READY TO PICK PRODUCT' },
];
