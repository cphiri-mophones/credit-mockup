import { MoosShell } from '../components/MoosShell';
import { activationListVals } from './design/activationListVals';
import { ActivationListView } from './design/ActivationListView';
import { creditCallVals } from './design/creditCallVals';
import { CreditCallView } from './design/CreditCallView';
import { customerVals } from './design/customerVals';
import { CustomerView } from './design/CustomerView';
import { decisionListVals } from './design/decisionListVals';
import { DecisionListView } from './design/DecisionListView';
import { useDC } from './design/useDC';
import { useV3 } from './state';

// Where a link into the customer page lands, matching the design's four
// variants of the board: start, screening call open, approved, activate pop-up open.
const CUSTOMER_START: Record<string, Record<string, unknown>> = {
  '': {},
  call: { phase: 2, kycDone: true, callOpen: true },
  act: { phase: 6, kycDone: true },
  actpop: { phase: 6, kycDone: true, actOpen: true },
};

const NONE = {};

export function CustomerPage({ variant }: { variant: string }) {
  const { resetCount } = useV3();
  const start = CUSTOMER_START[variant] ?? NONE;
  const v = useDC(customerVals, start, `${variant}:${resetCount}`);
  return (
    <MoosShell>
      <CustomerView v={v} />
    </MoosShell>
  );
}

export function DecisionList() {
  const { resetCount } = useV3();
  const v = useDC(decisionListVals, NONE, String(resetCount));
  return (
    <MoosShell>
      <DecisionListView v={v} />
    </MoosShell>
  );
}

export function ActivationList() {
  const { resetCount } = useV3();
  const v = useDC(activationListVals, NONE, String(resetCount));
  return (
    <MoosShell>
      <ActivationListView v={v} />
    </MoosShell>
  );
}

export function CreditCallPage() {
  const { resetCount } = useV3();
  const v = useDC(creditCallVals, NONE, String(resetCount));
  return (
    <MoosShell>
      <CreditCallView v={v} />
    </MoosShell>
  );
}
