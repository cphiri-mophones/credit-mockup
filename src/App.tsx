import { Feedback } from './components/Feedback';
import { useLocation } from './navigation';
import { Activate } from './screens/Activate';
import { Admin } from './screens/Admin';
import { Call } from './screens/Call';
import { CashActivate, CashDetails, CashDevice } from './screens/Cash';
import { Decide } from './screens/Decide';
import { Details } from './screens/Details';
import { Offer } from './screens/Offer';
import { Queue } from './screens/Queue';
import { Verify } from './screens/Verify';
import { ReviewProvider } from './state/ReviewProvider';
import { ActivationList } from './v3/ActivationList';
import { CreditCallPage, CustomerPage } from './v3/CustomerPage';
import { DecisionList } from './v3/DecisionList';
import { V3Provider } from './v3/V3Provider';

function Screen() {
  const { route, sub } = useLocation();
  switch (route) {
    case 'customer':
      return <CustomerPage panel={sub} />;
    case 'credit-call':
      return <CreditCallPage />;
    case 'activation':
      return <ActivationList />;
    case 'queue':
      return <Queue />;
    case 'details':
      return <Details tab={sub} />;
    case 'verify':
      return <Verify />;
    case 'offer':
      return <Offer />;
    case 'call':
      return <Call />;
    case 'decide':
      return <Decide />;
    case 'activate':
      return <Activate />;
    case 'cash-device':
      return <CashDevice />;
    case 'cash-activate':
      return <CashActivate />;
    case 'cash-details':
      return <CashDetails tab={sub} />;
    case 'admin':
      return <Admin />;
    default:
      return <DecisionList />;
  }
}

export default function App() {
  const { route } = useLocation();
  return (
    <ReviewProvider>
      <V3Provider>
        <Screen />
        {route !== 'admin' && <Feedback />}
      </V3Provider>
    </ReviewProvider>
  );
}
