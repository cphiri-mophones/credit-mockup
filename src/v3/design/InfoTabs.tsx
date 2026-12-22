import type { CSSProperties, ReactNode } from 'react';

// The design only draws Resubmission Summary, Validation Checks and KYC
// Documents; the other tabs are filled with what the Moos tabs show today,
// drawn in the design's row style.
export const INFO_TABS = [
  { id: 'res', label: 'Resubmission Summary' },
  { id: 'val', label: 'Validation Checks' },
  { id: 'kyc', label: 'KYC Documents' },
  { id: 'pre', label: 'Pre-Screening Results' },
  { id: 'crb', label: 'CRB' },
  { id: 'prod', label: 'Product' },
  { id: 'raw', label: 'Raw Details' },
  { id: 'risk', label: 'Risk Assessment' },
  { id: 'audit', label: 'Audit Trail' },
] as const;

const tabOn: CSSProperties = { border: 'none', background: 'none', padding: '15px 11px', fontSize: '12px', fontWeight: '600', color: '#4F46E5', borderBottom: '2px solid #4F46E5', whiteSpace: 'nowrap' };
const tabOff: CSSProperties = { border: 'none', background: 'none', padding: '15px 11px', fontSize: '12px', color: '#6B7280', whiteSpace: 'nowrap' };

export function InfoTabBar({ tab, setTab, resub }: { tab: string; setTab: (id: string) => void; resub: boolean }) {
  return (
    <div role="tablist" style={{ display: 'flex', gap: '3px', background: '#F5F6FA', borderBottom: '1px solid #E5E7EB', padding: '0 13px', overflowX: 'auto' }}>
      {INFO_TABS.filter((t) => resub || t.id !== 'res').map((t) => (
        <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} style={tab === t.id ? tabOn : tabOff} onClick={() => setTab(t.id)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', padding: '8px 0', borderBottom: '1px solid #F3F4F6', fontSize: '13px' }}>
      <span style={{ color: '#6B7280' }}>{label}</span>
      <span style={{ fontWeight: '600', color: '#111827', textAlign: 'right' }}>{children}</span>
    </div>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 style={{ margin: '0 0 8px', fontSize: '14px', fontWeight: '700' }}>{title}</h3>
      {children}
    </div>
  );
}

const green: CSSProperties = { fontSize: '11px', fontWeight: '700', color: '#15803D', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '6px', padding: '2px 8px' };

function Body({ children, columns = 2 }: { children: ReactNode; columns?: number }) {
  return <div style={{ padding: '20px 26px 24px', display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: '28px' }}>{children}</div>;
}

const AUDIT = [
  { at: '9 Nov 2026, 10:31', by: '657_Peter', text: 'Application submitted' },
  { at: '9 Nov 2026, 10:33', by: 'System', text: 'Next of kin consent verified' },
  { at: '12 Nov 2026, 15:20', by: 'Joseph M.', text: 'Credit status set to ID Fail · returned for resubmission' },
  { at: '2 Dec 2026, 14:05', by: '657_Peter', text: 'Resubmitted: ID front, ID back, Selfie, M-Pesa statement' },
  { at: '2 Dec 2026, 14:06', by: 'System', text: 'IPRS check passed via SPINMOBILE' },
  { at: '2 Dec 2026, 14:09', by: 'System', text: 'Fate Guide prescreening: Green, SDI 6.71%' },
];

export function ExtraTabBody({ tab }: { tab: string }) {
  switch (tab) {
    case 'pre':
      return (
        <Body>
          <Column title="Fate Guide · prescreening">
            <Row label="Band"><span style={green}>GREEN</span></Row>
            <Row label="SDI">6.71%</Row>
            <Row label="Approved amount">KES 24,999 at normal deposit</Row>
            <Row label="Available plans">MoSaver, MoStandard 25, MoStandard 35</Row>
          </Column>
          <Column title="Statement">
            <Row label="M-Pesa statement">Passed · no gaps</Row>
            <Row label="Months covered">6</Row>
            <Row label="Average monthly inflow">KES 18,200</Row>
            <Row label="CRB score">5_score</Row>
          </Column>
        </Body>
      );
    case 'crb':
      return (
        <Body>
          <Column title="CRB report · TransUnion">
            <Row label="CRB score">5_score</Row>
            <Row label="Past defaults">No past defaults</Row>
            <Row label="Open loans">Up to KES 20,000, no overdues</Row>
            <Row label="Recent loans">Paid a recent loan over 5k</Row>
            <Row label="Big loan default">No</Row>
          </Column>
          <Column title="Identity">
            <Row label="Full name">Felix Okoth Ochieng</Row>
            <Row label="ID number">34174499</Row>
            <Row label="Date of birth">14 Mar 1996</Row>
            <Row label="Checked">2 Dec 2026, 14:07</Row>
          </Column>
        </Body>
      );
    case 'prod':
      return (
        <Body>
          <Column title="Product">
            <Row label="Device">Samsung Galaxy A15 128GB</Row>
            <Row label="Seller">Mophones</Row>
            <Row label="Purchase mode">Loan</Row>
            <Row label="Buy on">FIRST LOAN</Row>
          </Column>
          <Column title="Price plan">
            <Row label="Price plan">MOSTANDARD25</Row>
            <Row label="Initial deposit">KES 7,499</Row>
            <Row label="Weekly instalment">KES 970</Row>
            <Row label="Total loan">KES 57,000</Row>
          </Column>
        </Body>
      );
    case 'raw':
      return (
        <Body>
          <Column title="Submitted by the agent">
            <Row label="Channel">Agent</Row>
            <Row label="Sales agent">657_Peter</Row>
            <Row label="Employment">Self-employed / own business</Row>
            <Row label="Device needed by">9 Nov 2026</Row>
          </Column>
          <Column title="History">
            <Row label="Most recent phone">Tecno</Row>
            <Row label="Previous loans">No</Row>
            <Row label="Open loans">No</Row>
            <Row label="Defaulted loan">No</Row>
          </Column>
        </Body>
      );
    case 'risk':
      return (
        <Body>
          <Column title="Risk assessment">
            <Row label="Risk flag"><span style={green}>Low risk</span></Row>
            <Row label="Previous loans">First time loan</Row>
            <Row label="Effective CRB score">5_score</Row>
            <Row label="High deposit override">None</Row>
          </Column>
        </Body>
      );
    case 'audit':
      return (
        <Body columns={1}>
          <Column title="Audit trail">
            {AUDIT.map((e) => (
              <Row key={e.at + e.text} label={`${e.at} · ${e.by}`}>
                {e.text}
              </Row>
            ))}
          </Column>
        </Body>
      );
    default:
      return null;
  }
}
