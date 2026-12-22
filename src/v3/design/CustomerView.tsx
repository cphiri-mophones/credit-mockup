// Generated from the design canvas board, then edited by hand.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { css } from './css';
import { PossibleAnswers } from './PossibleAnswers';
import { ExtraTabBody, InfoTabBar } from './InfoTabs';
import { ActivationDoc, KycImage } from './KycImage';

export function CustomerView({ v }: { v: Record<string, any> }) {
  return (
    <>
      <div className="dc-root" style={{ fontFamily: "'Manrope', sans-serif", color: "#1F2937", display: "flex" }}>
        <main style={{ flex: "1", minWidth: "0", background: "#FFFFFF", borderRadius: "11px", padding: "33px 39px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "20px" }}>
          <section aria-label="Application header" style={{ border: "1px solid #E5E7EB", borderRadius: "11px", padding: "23px 26px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <a href="#/decision" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#4B5563", textDecoration: "none" }}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              Decision
            </a>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
                <h1 style={{ margin: "0", fontSize: "24px", fontWeight: "700", color: "#111827" }}>{v.c.name}</h1>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  {v.c.resub && <span style={{ fontSize: "12px", fontWeight: "600", color: "#166534", background: "#F0FDF4", borderRadius: "999px", padding: "4px 12px" }}>Resubmission</span>}
                  <span style={{ fontSize: "12px", fontWeight: "600", color: "#3730A3", background: "#EEF2FF", borderRadius: "999px", padding: "4px 12px" }}>1P</span>
                  <span style={{ fontSize: "12px", fontWeight: "600", color: "#374151", background: "#F3F4F6", borderRadius: "999px", padding: "4px 12px" }}>{v.hdrMode}</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <button style={{ height: "39px", padding: "0 16px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "12px", fontWeight: "600", color: "#374151" }}>Transfer application</button>
                <button style={{ height: "39px", padding: "0 16px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "12px", fontWeight: "600", color: "#374151" }}>Apply exemption</button>
                <button onClick={v.openNotes} aria-label={`Notes, ${v.c.notes} notes`} style={{ height: "39px", padding: "0 14px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "12px", fontWeight: "600", color: "#374151", display: "flex", alignItems: "center", gap: "7px", cursor: "pointer" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16v12H8l-4 4z" />
                  </svg>
                  Notes
                  <span style={{ minWidth: "18px", height: "18px", borderRadius: "9px", background: "#4F46E5", color: "#FFFFFF", fontSize: "11px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "0 5px" }}>{v.c.notes}</span>
                </button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", border: "1px solid #E5E7EB", borderRadius: "10px" }}>
              <div style={{ padding: "16px 20px" }}>
                <h2 style={{ margin: "0 0 12px", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>CUSTOMER</h2>
                <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", columnGap: "24px", rowGap: "14px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                    <dt style={{ fontSize: "12px", color: "#6B7280" }}>Email</dt>
                    <dd style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#111827", overflowWrap: "anywhere" }}>{v.c.email}</dd>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                    <dt style={{ fontSize: "12px", color: "#6B7280" }}>ID number</dt>
                    <dd style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#111827", overflowWrap: "anywhere" }}>{v.c.idNumber}</dd>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                    <dt style={{ fontSize: "12px", color: "#6B7280" }}>ID type</dt>
                    <dd style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#111827", overflowWrap: "anywhere" }}>National ID</dd>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                    <dt style={{ fontSize: "12px", color: "#6B7280" }}>M-Pesa</dt>
                    <dd style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#111827", overflowWrap: "anywhere" }}>{v.c.phone}</dd>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                    <dt style={{ fontSize: "12px", color: "#6B7280" }}>M-Pesa on WhatsApp</dt>
                    <dd style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#111827", overflowWrap: "anywhere" }}>Yes</dd>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                    <dt style={{ fontSize: "12px", color: "#6B7280" }}>Purchase mode</dt>
                    <dd style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#111827", overflowWrap: "anywhere" }}>Loan</dd>
                  </div>
                </dl>
              </div>
              <div style={{ padding: "16px 20px", borderLeft: "1px solid #E5E7EB" }}>
                <h2 style={{ margin: "0 0 12px", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>APPLICATION</h2>
                <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "1fr", rowGap: "14px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                    <dt style={{ fontSize: "12px", color: "#6B7280" }}>Device</dt>
                    <dd style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#111827", overflowWrap: "anywhere" }}>Samsung Galaxy A15 128GB</dd>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: "24px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <dt style={{ fontSize: "12px", color: "#6B7280" }}>Submitted</dt>
                      <dd style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#111827", overflowWrap: "anywhere" }}>9 Nov 2026</dd>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <dt style={{ fontSize: "12px", color: "#6B7280" }}>Sales agent</dt>
                      <dd style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#111827", overflowWrap: "anywhere" }}>657_Peter</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </section>
          <section aria-labelledby="actions-title" style={{ border: "1px solid #E5E7EB", borderRadius: "11px", padding: "16px 26px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 id="actions-title" style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>ACTIONS</h2>
            {v.p1Kyc && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <button onClick={v.openKyc} style={{ height: "39px", padding: "0 16px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#FFFFFF", color: "#4F46E5", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>1</span>
                    Check KYC
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F9FAFB", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#F3F4F6", color: "#9CA3AF", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
                    Complete scoring
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F9FAFB", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#F3F4F6", color: "#9CA3AF", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
                    Screening call
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F9FAFB", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#F3F4F6", color: "#9CA3AF", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
                    Final decision
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F9FAFB", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#F3F4F6", color: "#9CA3AF", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>5</span>
                    Activation
                  </button>
                </div>
              </>
            )}
            {v.p1Score && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <button onClick={v.openKyc} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    KYC checked
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openScore} style={{ height: "39px", padding: "0 16px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#FFFFFF", color: "#4F46E5", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
                    Complete scoring
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F9FAFB", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#F3F4F6", color: "#9CA3AF", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
                    Screening call
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F9FAFB", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#F3F4F6", color: "#9CA3AF", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
                    Final decision
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F9FAFB", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#F3F4F6", color: "#9CA3AF", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>5</span>
                    Activation
                  </button>
                </div>
              </>
            )}
            {v.isP2 && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <button onClick={v.openKyc} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    KYC checked
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openScore} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Scoring completed
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openCall} style={{ height: "39px", padding: "0 16px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#FFFFFF", color: "#4F46E5", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
                    Screening call
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F9FAFB", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#F3F4F6", color: "#9CA3AF", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
                    Final decision
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F9FAFB", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#F3F4F6", color: "#9CA3AF", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>5</span>
                    Activation
                  </button>
                </div>
              </>
            )}
            {v.isP3 && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <button onClick={v.openKyc} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    KYC checked
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openScore} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Scoring completed
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openCall} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Screening call made
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openDecision} style={{ height: "39px", padding: "0 16px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#FFFFFF", color: "#4F46E5", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
                    Final decision
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F9FAFB", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#F3F4F6", color: "#9CA3AF", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>5</span>
                    Activation
                  </button>
                </div>
              </>
            )}
            {v.isP5 && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <button onClick={v.openKyc} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    KYC checked
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openScore} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Scoring completed
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 16px", fontSize: "13px", color: "#374151" }}>
                  Scoring outcome:{' '}
                  <b>{v.outcomeLabel}</b>
                  . No screening call or final decision needed.
                </div>
              </>
            )}
            {v.isP6 && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <button onClick={v.openKyc} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    KYC checked
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openScore} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Scoring completed
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openCall} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Screening call made
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openDecision} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Final decision · Approved
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openAct} style={{ height: "39px", padding: "0 16px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#FFFFFF", color: "#4F46E5", fontSize: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>5</span>
                    Activate device
                  </button>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "10px", padding: "12px 16px" }}>
                  <span style={{ fontSize: "13px", color: "#15803D", fontWeight: "600" }}>
                    Approved · next step is activation. The application is also in the Activation list.
                  </span>
                  <a href="#/activation" style={{ fontSize: "13px", fontWeight: "700", color: "#4F46E5" }}>Open Activation list</a>
                </div>
              </>
            )}
            {v.isP7 && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <button onClick={v.openKyc} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    KYC checked
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openScore} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Scoring completed
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openCall} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Screening call made
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openDecision} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Final decision · Approved
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openKyc} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Device activated
                  </button>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "10px", padding: "12px 16px" }}>
                  <span style={{ fontSize: "13px", color: "#15803D", fontWeight: "600" }}>Device activated · status {v.hdrMode}. First payment due Fri 18 Dec.</span>
                  <a href="#/activation" style={{ fontSize: "13px", fontWeight: "700", color: "#4F46E5" }}>Back to Activation</a>
                </div>
              </>
            )}
            {v.isP4 && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <button aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    KYC checked
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openScore} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Scoring completed
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openCall} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Screening call made
                  </button>
                  <span aria-hidden="true" style={{ color: "#D1D5DB" }}>›</span>
                  <button onClick={v.openDecision} title="Open again" style={{ height: "39px", padding: "0 16px", border: "1px solid #BBF7D0", background: "#F0FDF4", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#15803D", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "10px", background: "#15803D", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    Final decision made
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 16px", fontSize: "13px", color: "#374151" }}>
                  Final decision:{' '}
                  <b>{v.decisionLabel}</b>
                  . {v.decisionNote}
                </div>
              </>
            )}
            {v.c.resub && <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12px" }}>
              <span style={{ color: "#4B5563" }}>Pending KYC tags</span>
              <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "11px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "5px", padding: "3px 8px" }}>Customer face in selfie image unclear</span>
                {' '}
                <span style={{ fontSize: "11px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "5px", padding: "3px 8px" }}>Hold up ID image in selfie unclear</span>
                {' '}
                <span style={{ fontSize: "11px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "5px", padding: "3px 8px" }}>All fails corrected</span>
                {' '}
                <span style={{ fontSize: "11px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "5px", padding: "3px 8px" }}>returned to caller view</span>
              </div>
            </div>}
          </section>
          {v.showCall && (
            <>
              <div style={{ position: "fixed", inset: "0", zIndex: "50", background: "rgba(17, 24, 39, .45)", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "clamp(24px, calc(100vh - 780px), 148px) 24px 24px" }}>
                <section role="dialog" aria-modal="true" aria-labelledby="call-title" className="script" style={{ width: "100%", maxWidth: "1480px", height: "calc(100vh - clamp(24px, calc(100vh - 780px), 148px) - 24px)", maxHeight: "calc(100vh - clamp(24px, calc(100vh - 780px), 148px) - 24px)", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 48px rgba(17,24,39,.25)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "18px 28px", borderBottom: "1px solid #E5E7EB" }}>
                    <div>
                      <h2 id="call-title" style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Credit call – {v.c.name}</h2>
                      <div style={{ fontSize: "12px", color: "#6B7280", marginTop: "3px" }}>Call to {v.c.phone} · 03:12</div>
                    </div>
                    <button aria-label="Close credit call" onClick={v.closeCall} style={{ border: "none", background: "none", padding: "6px", color: "#6B7280", display: "flex", cursor: "pointer" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </div>
                  <div style={{ flex: "1", minHeight: "0", display: "flex" }}>
                    <aside aria-label="Customer information" style={{ width: "400px", flexShrink: "0", overflowY: "auto", background: "#F9FAFB", borderRight: "1px solid #E5E7EB", padding: "18px 22px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
                      <section style={{  }}>
                        <h3 style={{ margin: "0 0 6px", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>CALL STATUS</h3>
                        <dl style={{ margin: "0" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Status</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              <span style={{ fontSize: "11px", fontWeight: "700", borderRadius: "5px", padding: "2px 8px", color: "#FFFFFF", background: "#15803D" }}>ok reached</span>
                            </dd>
                          </div>
                        </dl>
                      </section>
                      <section style={{ borderTop: "1px solid #E5E7EB", paddingTop: "14px" }}>
                        <h3 style={{ margin: "0 0 6px", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>CUSTOMER DETAILS</h3>
                        <dl style={{ margin: "0" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Full name</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              {v.c.name}
                              <button aria-label="Copy" style={{ border: "none", background: "none", padding: "2px", color: "#6B7280", display: "inline-flex", verticalAlign: "middle", marginLeft: "4px" }}>
                                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                  <rect x="9" y="9" width="11" height="11" rx="2" />
                                  <path d="M5 15V6a2 2 0 012-2h9" />
                                </svg>
                              </button>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>ID number</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              {v.c.idNumber}
                              <button aria-label="Copy" style={{ border: "none", background: "none", padding: "2px", color: "#6B7280", display: "inline-flex", verticalAlign: "middle", marginLeft: "4px" }}>
                                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                  <rect x="9" y="9" width="11" height="11" rx="2" />
                                  <path d="M5 15V6a2 2 0 012-2h9" />
                                </svg>
                              </button>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Phone number</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              {v.c.phone}
                              <button aria-label="Copy" style={{ border: "none", background: "none", padding: "2px", color: "#6B7280", display: "inline-flex", verticalAlign: "middle", marginLeft: "4px" }}>
                                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                  <rect x="9" y="9" width="11" height="11" rx="2" />
                                  <path d="M5 15V6a2 2 0 012-2h9" />
                                </svg>
                              </button>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Email</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              {v.c.email}
                              <button aria-label="Copy" style={{ border: "none", background: "none", padding: "2px", color: "#6B7280", display: "inline-flex", verticalAlign: "middle", marginLeft: "4px" }}>
                                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                  <rect x="9" y="9" width="11" height="11" rx="2" />
                                  <path d="M5 15V6a2 2 0 012-2h9" />
                                </svg>
                              </button>
                            </dd>
                          </div>
                        </dl>
                      </section>
                      <section style={{ borderTop: "1px solid #E5E7EB", paddingTop: "14px" }}>
                        <h3 style={{ margin: "0 0 6px", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PRODUCT SELECTED</h3>
                        <dl style={{ margin: "0" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Product</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              <span>Samsung Galaxy S24 Ultra 256GB</span>
                              <button aria-label="Copy" style={{ border: "none", background: "none", padding: "2px", color: "#6B7280", display: "inline-flex", verticalAlign: "middle", marginLeft: "4px" }}>
                                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                  <rect x="9" y="9" width="11" height="11" rx="2" />
                                  <path d="M5 15V6a2 2 0 012-2h9" />
                                </svg>
                              </button>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Price plan</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              <span style={{ fontSize: "11px", fontWeight: "700", borderRadius: "5px", padding: "2px 8px", color: "#374151", background: "#F3F4F6" }}>MOSTANDARD25</span>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Initial deposit</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>KES 7,499</dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Total loan</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>KES 57,000</dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Weekly instalment</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              <span style={{ fontSize: "11px", fontWeight: "700", borderRadius: "5px", padding: "2px 8px", color: "#3730A3", background: "#EEF2FF" }}>KES 970</span>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Price plan status</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              <span style={{ fontSize: "11px", fontWeight: "700", borderRadius: "5px", padding: "2px 8px", color: "#FFFFFF", background: "#4F46E5" }}>ACTIVE</span>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Deposit tier</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              <span style={{ fontSize: "11px", fontWeight: "700", borderRadius: "5px", padding: "2px 8px", color: "#374151", background: "#F3F4F6" }}>MoStandard</span>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Credit loan</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              <span style={{ fontSize: "11px", fontWeight: "700", borderRadius: "5px", padding: "2px 8px", color: "#374151", background: "#F3F4F6" }}>MoStandard 25</span>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Cash price</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>KES 30,000</dd>
                          </div>
                        </dl>
                      </section>
                      <section style={{ borderTop: "1px solid #E5E7EB", paddingTop: "14px" }}>
                        <h3 style={{ margin: "0 0 6px", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>CREDIT DETAILS</h3>
                        <dl style={{ margin: "0" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Credit process</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              <span style={{ fontSize: "11px", fontWeight: "700", borderRadius: "5px", padding: "2px 8px", color: "#3730A3", background: "#EEF2FF" }}>5_await credit call</span>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>CRB score</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>5_score</dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Past defaults</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>No past defaults</dd>
                          </div>
                        </dl>
                      </section>
                      <section style={{ borderTop: "1px solid #E5E7EB", paddingTop: "14px" }}>
                        <h3 style={{ margin: "0 0 6px", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>NOK DETAILS</h3>
                        <dl style={{ margin: "0" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Full name</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              Mary Akinyi Ochieng
                              <button aria-label="Copy" style={{ border: "none", background: "none", padding: "2px", color: "#6B7280", display: "inline-flex", verticalAlign: "middle", marginLeft: "4px" }}>
                                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                  <rect x="9" y="9" width="11" height="11" rx="2" />
                                  <path d="M5 15V6a2 2 0 012-2h9" />
                                </svg>
                              </button>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>ID number</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              28451967
                              <button aria-label="Copy" style={{ border: "none", background: "none", padding: "2px", color: "#6B7280", display: "inline-flex", verticalAlign: "middle", marginLeft: "4px" }}>
                                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                  <rect x="9" y="9" width="11" height="11" rx="2" />
                                  <path d="M5 15V6a2 2 0 012-2h9" />
                                </svg>
                              </button>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Phone number</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>
                              254711502384
                              <button aria-label="Copy" style={{ border: "none", background: "none", padding: "2px", color: "#6B7280", display: "inline-flex", verticalAlign: "middle", marginLeft: "4px" }}>
                                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                  <rect x="9" y="9" width="11" height="11" rx="2" />
                                  <path d="M5 15V6a2 2 0 012-2h9" />
                                </svg>
                              </button>
                            </dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Relationship</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>Father_Mother</dd>
                          </div>
                        </dl>
                      </section>
                      <section style={{ borderTop: "1px solid #E5E7EB", paddingTop: "14px" }}>
                        <h3 style={{ margin: "0 0 6px", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>ADDITIONAL INFORMATION</h3>
                        <dl style={{ margin: "0" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Calling agent</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>Unknown User</dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Sales person</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>833_Syrine</dd>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "10px", padding: "5px 0", fontSize: "12px", alignItems: "center" }}>
                            <dt style={{ color: "#6B7280" }}>Requested purchase date</dt>
                            <dd style={{ margin: "0", fontWeight: "700", color: "#1F2937" }}>May 31, 2026, 10:54 AM</dd>
                          </div>
                        </dl>
                      </section>
                    </aside>
                    <div style={{ flex: "1", minWidth: "0", overflowY: "auto", padding: "4px 28px 16px" }}>
                      {v.callNotStarted && (
                        <>
                          <div style={{ marginTop: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "10px", padding: "16px 18px" }}>
                            <span style={{ fontSize: "14px", fontWeight: "600", color: "#1F2937" }}>Start the call now and show the script.</span>
                            <button onClick={v.startCall} style={{ height: "40px", padding: "0 18px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "13px", fontWeight: "700", color: "#FFFFFF", display: "inline-flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
                              </svg>
                              Start call
                            </button>
                          </div>
                        </>
                      )}
                      {v.callStarted && (
                        <>
                          <div style={{ marginTop: "18px", padding: "12px 16px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px" }}>
                            <h2 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>INTRODUCTION & IDENTITY</h2>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb1)}>1</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              Hello, my name is [Agent] and I am calling you from MoPhones for the final step of your phone loan application. Am I speaking with [Customer name]?{' '}
                              <br />
                              This call is recorded for future reference and takes about 5 minutes.{' '}
                              <br />
                              May I proceed with your loan application?
                              <span style={{ color: "rgb(220, 38, 38)" }}>*</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div role="group" aria-label="Proceed" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                <button aria-pressed={v.g0b0P} onClick={v.g0b0} style={css(v.g0b0S)}>Yes – proceed</button>
                                <button aria-pressed={v.g0b1P} onClick={v.g0b1} style={css(v.g0b1S)}>Call back</button>
                                <button aria-pressed={v.g0b2P} onClick={v.g0b2} style={css(v.g0b2S)}>Not ready for a loan</button>
                                <button aria-pressed={v.g0b3P} onClick={v.g0b3} style={css(v.g0b3S)}>Customer not reached</button>
                              </div>
                              <div style={{ background: "#F9FAFB", border: "1px dashed #D1D5DB", borderRadius: "8px", padding: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                                <span style={{ fontSize: "11px", fontWeight: "600", color: "#6B7280" }}>Shown only when Call back is selected</span>
                                <span style={{ fontSize: "11px", fontWeight: "600", color: "#6B7280" }}>When should we call back?</span>
                                <div style={{ position: "relative", width: "100%" }}>
                                  <select defaultValue="" onChange={v.f0} aria-label="When to call back" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
                                    <option value="" disabled>Select…</option>
                                    <option>Later today</option>
                                    <option>Later this week</option>
                                    <option>Later this month</option>
                                  </select>
                                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "12px", top: "10px", pointerEvents: "none" }}>
                                    <path d="M6 9l6 6 6-6" />
                                  </svg>
                                </div>
                                <span style={{ fontSize: "11px", fontWeight: "600", color: "#6B7280" }}>Preferred time</span>
                                <div style={{ position: "relative", width: "100%" }}>
                                  <select defaultValue="" onChange={v.f1} aria-label="Preferred time" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
                                    <option value="" disabled>Select…</option>
                                    <option>Within the next hour</option>
                                    <option>1 to 2 pm</option>
                                    <option>4 to 5 pm</option>
                                  </select>
                                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "12px", top: "10px", pointerEvents: "none" }}>
                                    <path d="M6 9l6 6 6-6" />
                                  </svg>
                                </div>
                                <span style={{ fontSize: "11px", color: "#6B7280" }}>
                                  <i>Callbacks later today appear in the agent's call queue.</i>
                                </span>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb2)}>2</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              Kindly confirm your ID number. This will be your account number with MoPhones.
                              <span style={{ color: "rgb(220, 38, 38)" }}>*</span>
                              <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Let the customer tell the number.</div>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <input onChange={v.f8} type="text" defaultValue="" placeholder="" aria-label="Answer" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF" }} />
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb3)}>3</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              Please confirm your detailed home location, including the town, estate, road, building or
                              <br />
                              a nearby landmark such as a church, school, market, petrol station, police station or hospital.
                              <span style={{ color: "rgb(220, 38, 38)" }}>*</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <textarea onChange={v.f16} placeholder="Address" aria-label="Address" style={{ height: "54px", lineHeight: "1.5", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "8px 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", resize: "vertical" }} />
                              <div style={{ position: "relative", width: "100%" }}>
                                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: "10px", top: "10px", pointerEvents: "none" }}>
                                  <path d="M12 21s-6-5.3-6-10a6 6 0 0112 0c0 4.7-6 10-6 10z" />
                                  <circle cx="12" cy="11" r="2" />
                                </svg>
                                <input onChange={v.f9} type="text" defaultValue="" placeholder="Map link (optional)" aria-label="Map link" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 10px 0 30px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF" }} />
                              </div>
                            </div>
                          </div>
                          <div style={{ marginTop: "18px", padding: "12px 16px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px" }}>
                            <h2 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PRODUCT & TERMS</h2>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb4)}>4</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              <span>
                                Please confirm your understanding of the purchase details by stating your repayment tenure and weekly instalment amount for{' '}
                                <b>Samsung Galaxy S24 Ultra 256GB</b>
                                .
                                <br />
                              </span>
                              <ul>
                                <li>
                                  Duration:{' '}
                                  <b>12 months</b>
                                </li>
                                <li>
                                  Weekly instalment:{' '}
                                  <b>KES 970</b>
                                </li>
                              </ul>
                              <span>
                                Was this answered correctly?
                                <span style={{ color: "rgb(220, 38, 38)" }}>*</span>
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div role="group" aria-label="Device answered correctly" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                <button aria-pressed={v.g1b0P} onClick={v.g1b0} style={css(v.g1b0S)}>Correct</button>
                                <button aria-pressed={v.g1b1P} onClick={v.g1b1} style={css(v.g1b1S)}>Not correct</button>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span />
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              <span>
                                Check whether the customer is eligible for the MoSaver – 6 Months plan. If they are, offer to switch them to it, since it has the:{' '}
                                <b>Lowest total cost plan</b>
                                .
                              </span>
                              {v.planNew && (
                                <>
                                  <div style={css(v.nsBox)}>
                                    <div style={css(v.nsLab)}>{v.nsTitle}</div>
                                    <div style={{ fontSize: "13px", fontWeight: "700", color: "#111827", marginTop: "3px" }}>{v.npDevice} · {v.npName}</div>
                                    <div style={{ fontSize: "12px", color: "#4B5563", marginTop: "2px" }}>{v.npTerms}</div>
                                  </div>
                                </>
                              )}
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <button onClick={v.openPP} style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", fontSize: "12px", fontFamily: "inherit", fontWeight: "600", color: "#1F2937", background: "#FFFFFF", padding: "0 10px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
                                Check out products and plans
                                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M9 6l6 6-6 6" />
                                </svg>
                              </button>
                              {v.planPending && (
                                <>
                                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                    <button onClick={v.changePlan} style={{ height: "34px", padding: "0 14px", borderRadius: "7px", fontSize: "12px", border: "none", background: "#4F46E5", color: "#FFFFFF", fontWeight: "700", cursor: "pointer" }}>Save new plan</button>
                                    <button onClick={v.keepCurrent} style={{ height: "34px", padding: "0 12px", borderRadius: "7px", fontSize: "12px", border: "1px solid #D1D5DB", background: "#FFFFFF", color: "#374151", fontWeight: "600", cursor: "pointer" }}>Keep original</button>
                                  </div>
                                </>
                              )}
                              {v.planSaved && (
                                <>
                                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                    <button onClick={v.openPP} style={{ height: "34px", padding: "0 12px", borderRadius: "7px", fontSize: "12px", border: "1px solid #D1D5DB", background: "#FFFFFF", color: "#374151", fontWeight: "600", cursor: "pointer" }}>Change again</button>
                                    <button onClick={v.keepCurrent} style={{ height: "34px", padding: "0 12px", borderRadius: "7px", fontSize: "12px", border: "1px solid #D1D5DB", background: "#FFFFFF", color: "#374151", fontWeight: "600", cursor: "pointer" }}>Back to original</button>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb5)}>5</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              Your selected phone has a battery capacity of a minimum of 85%.{' '}
                              <br />
                              Do you have any questions on this?
                              <span style={{ color: "rgb(220, 38, 38)" }}>*</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div role="group" aria-label="Battery" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                <button aria-pressed={v.g2b0P} onClick={v.g2b0} style={css(v.g2b0S)}>No questions</button>
                                <button aria-pressed={v.g2b1P} onClick={v.g2b1} style={css(v.g2b1S)}>Has questions</button>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb6)}>6</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              How do you intend to use the phone you are purchasing?
                              <span style={{ color: "#DC2626" }}>*</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div style={{ position: "relative", width: "100%" }}>
                                <select defaultValue="" onChange={v.f2} aria-label="Answer" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
                                  <option value="" disabled>Select…</option>
                                  <option>Income-generating use</option>
                                  <option>Personal use</option>
                                  <option>Work-required device</option>
                                  <option>Household/shared</option>
                                  <option>Gifting it to someone</option>
                                  <option>Buying on behalf of someone else</option>
                                  <option>Other</option>
                                </select>
                                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "12px", top: "10px", pointerEvents: "none" }}>
                                  <path d="M6 9l6 6 6-6" />
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb7)}>7</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              Who will be paying for the instalments of the device?
                              <span style={{ color: "rgb(220, 38, 38)" }}>*</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div role="group" aria-label="Paying" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                <button aria-pressed={v.g3b0P} onClick={v.g3b0} style={css(v.g3b0S)}>Me</button>
                                <button aria-pressed={v.g3b1P} onClick={v.g3b1} style={css(v.g3b1S)}>Someone else</button>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb8)}>8</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              What is your main source of income?
                              <span style={{ color: "#DC2626" }}>*</span>
                              <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>
                                Do not ask leading questions. Select the most appropriate option depending on the customer's response.
                              </div>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div style={{ position: "relative", width: "100%" }}>
                                <select defaultValue="" onChange={v.f3} aria-label="Main source of income" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
                                  <option value="" disabled>Select…</option>
                                  <option>Employed – salaried</option>
                                  <option>Self-employed / own business</option>
                                  <option>Casual or daily wage work</option>
                                  <option>Farming</option>
                                  <option>Support from family / remittances</option>
                                  <option>Pension</option>
                                  <option>Student</option>
                                  <option>Other</option>
                                </select>
                                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "12px", top: "10px", pointerEvents: "none" }}>
                                  <path d="M6 9l6 6 6-6" />
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb9)}>9</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              <span>
                                We would also like to remind you of some of our terms and conditions . Do you accept these contract terms?
                                <span style={{ color: "rgb(220, 38, 38)" }}>*</span>
                              </span>
                              <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Read the text to the customer.</div>
                              <div style={{ marginTop: "8px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", lineHeight: "1.5", color: "#4B5563" }}>
                                <ul style={{ margin: "0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px" }}>
                                  <li>
                                    <strong style={{ display: "block", color: "#1F2937" }}>12-month warranty</strong>
                                    The device comes with a 12-month warranty for manufacturing and software issues. Should you require any repairs during the first 12 months after your purchase, please bring your phone to the MoPhones shop. Your warranty and MoCare will be cancelled if your device is taken elsewhere for repair or if there are signs of tampering.
                                  </li>
                                  <li>
                                    <strong style={{ display: "block", color: "#1F2937" }}>Refund policy</strong>
                                    We have a Refund Policy that allows you to get your full deposit back or a phone upgrade/downgrade if you return your device within 2 working days from the purchase date. The device has to be in the same condition as it was sold to you.
                                  </li>
                                  <li>
                                    <strong style={{ display: "block", color: "#1F2937" }}>Serviced or lost</strong>
                                    If approved for credit, you must continue to repay your loan instalments on time, even if the device is being serviced or lost.
                                  </li>
                                  <li>
                                    <strong style={{ display: "block", color: "#1F2937" }}>No tampering</strong>
                                    Accepting our terms also means that you will not remove or tamper with any of the MoPhones software and hardware. Consequences may include repossession, legal or criminal recourse.
                                  </li>
                                  <li>
                                    <strong style={{ display: "block", color: "#1F2937" }}>Honesty of customer</strong>
                                    Purchasing a device on behalf of another person without disclosing this information may constitute a breach of our financing agreement. If this is found to be the case, the matter may be subject to further action in accordance with the contract and applicable law.
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch", alignSelf: "end" }}>
                              <div role="group" aria-label="Terms" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                <button aria-pressed={v.g4b0P} onClick={v.g4b0} style={css(v.g4b0S)}>I agree</button>
                                <button aria-pressed={v.g4b1P} onClick={v.g4b1} style={css(v.g4b1S)}>Not on terms</button>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb10)}>10</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              <b>Hospicash</b>
                              <br />
                              We would like to remind you of the Hospicash product. Do you allow us to share your personal information with JUBILEE so that you are enrolled?
                              <span style={{ color: "#DC2626" }}>*</span>
                              <button aria-expanded="true" style={{ marginTop: "4px", border: "none", background: "none", padding: "0", fontSize: "12px", fontWeight: "600", color: "#6B7280", display: "flex", alignItems: "center", gap: "4px" }}>
                                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                  <path d="M6 15l6-6 6 6" />
                                </svg>
                                Hide Hospicash information
                              </button>
                              <div style={{ marginTop: "6px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", lineHeight: "1.5", color: "#374151" }}>
                                If you are admitted and spend a night in hospital, Jubilee insurance will send you KES 1000 up to a maximum of 30 nights over your 12 months loan term. Hospitals must be SHA accredited or on Jubilee hospital panel, and you will have to have made at least the second week's loan instalment. To make a claim, you will be required to share with Jubilee a copy of your ID, discharge/admission letter, and a hospital receipt.
                              </div>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "7px", padding: "6px 10px" }}>
                                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <rect x="7" y="2" width="10" height="20" rx="2" />
                                  <path d="M11 18h2" />
                                </svg>
                                Answered in the mobile app:{' '}
                                <b>Yes</b>
                                {' '}· 28 Nov
                              </div>
                              <div role="group" aria-label="Hospicash consent" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                <button aria-pressed={v.g5b0P} onClick={v.g5b0} style={css(v.g5b0S)}>Yes</button>
                                <button aria-pressed={v.g5b1P} onClick={v.g5b1} style={css(v.g5b1S)}>No</button>
                              </div>
                              <div style={{ fontSize: "11px", color: "#6B7280" }}>Not answered in the app yet? Ask the customer and select the answer here.</div>
                            </div>
                          </div>
                          <div style={{ marginTop: "18px", padding: "12px 16px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px" }}>
                            <h2 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>M-PESA VALIDATION QUESTIONS</h2>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb11)}>11</span>
                            <div>
                              <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                                Before we continue, I just need to quickly confirm a few details from your recent M-PESA transactions for security. It will be very quick. Is that okay?
                              </p>
                              <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Get correct answers to 3 questions to move on.</div>
                            </div>
                            <span />
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span />
                            <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              <input onChange={v.f10} type="checkbox" aria-label="Asked" style={{ width: "16px", height: "16px", margin: "2px 0 0 0", flexShrink: "0", accentColor: "#4F46E5" }} />
                              <div style={{ minWidth: "0" }}>
                                <span>
                                  Could you share the specific details of any recent transaction from the last week? A payment or purchase you made, with an approximate amount and to whom or where the payment was made (for example, name of person, shop, business, or bill payment).
                                </span>
                                <PossibleAnswers q="recent" />
                              </div>
                            </div>
                            <div role="group" aria-label="Spin check" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                              <button aria-pressed={v.g6b0P} onClick={v.g6b0} style={css(v.g6b0S)}>Correct</button>
                              <button aria-pressed={v.g6b1P} onClick={v.g6b1} style={css(v.g6b1S)}>Not correct</button>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span />
                            <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              <input onChange={v.f11} type="checkbox" aria-label="Asked" style={{ width: "16px", height: "16px", margin: "2px 0 0 0", flexShrink: "0", accentColor: "#4F46E5" }} />
                              <div style={{ minWidth: "0" }}>
                                <span>
                                  What is the highest amount you've recently received from someone, and who did you receive it from?
                                </span>
                                <PossibleAnswers q="highest" />
                              </div>
                            </div>
                            <div role="group" aria-label="Spin check" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                              <button aria-pressed={v.g7b0P} onClick={v.g7b0} style={css(v.g7b0S)}>Correct</button>
                              <button aria-pressed={v.g7b1P} onClick={v.g7b1} style={css(v.g7b1S)}>Not correct</button>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span />
                            <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              <input onChange={v.f12} type="checkbox" aria-label="Asked" style={{ width: "16px", height: "16px", margin: "2px 0 0 0", flexShrink: "0", accentColor: "#4F46E5" }} />
                              <div style={{ minWidth: "0" }}>
                                <span>Which petrol station or fuel brand do you commonly use?</span>
                                <PossibleAnswers q="fuel" />
                              </div>
                            </div>
                            <div role="group" aria-label="Spin check" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                              <button aria-pressed={v.g8b0P} onClick={v.g8b0} style={css(v.g8b0S)}>Correct</button>
                              <button aria-pressed={v.g8b1P} onClick={v.g8b1} style={css(v.g8b1S)}>Not correct</button>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span />
                            <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              <input onChange={v.f13} type="checkbox" aria-label="Asked" style={{ width: "16px", height: "16px", margin: "2px 0 0 0", flexShrink: "0", accentColor: "#4F46E5" }} />
                              <div style={{ minWidth: "0" }}>
                                <span>Which shops or supermarkets do you frequently pay via M-Pesa?</span>
                                <PossibleAnswers q="shops" />
                              </div>
                            </div>
                            <div role="group" aria-label="Spin check" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                              <button aria-pressed={v.g9b0P} onClick={v.g9b0} style={css(v.g9b0S)}>Correct</button>
                              <button aria-pressed={v.g9b1P} onClick={v.g9b1} style={css(v.g9b1S)}>Not correct</button>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span />
                            <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              <input onChange={v.f14} type="checkbox" aria-label="Asked" style={{ width: "16px", height: "16px", margin: "2px 0 0 0", flexShrink: "0", accentColor: "#4F46E5" }} />
                              <div style={{ minWidth: "0" }}>
                                <span>What is the last amount you paid to KPLC?</span>
                                <PossibleAnswers q="kplc" />
                              </div>
                            </div>
                            <div role="group" aria-label="Spin check" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                              <button aria-pressed={v.g10b0P} onClick={v.g10b0} style={css(v.g10b0S)}>Correct</button>
                              <button aria-pressed={v.g10b1P} onClick={v.g10b1} style={css(v.g10b1S)}>Not correct</button>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb12)}>12</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              Did the customer answer the M-PESA validation questions in a satisfactory manner?
                              <span style={{ color: "#DC2626" }}>*</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div role="group" aria-label="Satisfactory" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                <button aria-pressed={v.g11b0P} onClick={v.g11b0} style={css(v.g11b0S)}>Yes</button>
                                <button aria-pressed={v.g11b1P} onClick={v.g11b1} style={css(v.g11b1S)}>No</button>
                                <button aria-pressed={v.g11b2P} onClick={v.g11b2} style={css(v.g11b2S)}>Outage period</button>
                                <button aria-pressed={v.g11b3P} onClick={v.g11b3} style={css(v.g11b3S)}>Did not ask</button>
                              </div>
                            </div>
                          </div>
                          <div style={{ marginTop: "18px", padding: "12px 16px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px" }}>
                            <h2 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>LOCATION & DELIVERY</h2>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb13)}>13</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              I see you have selected to pick up / have your phone delivered at [delivery type]. Is this correct?
                              <span style={{ color: "#DC2626" }}>*</span>
                              <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>
                                Delivery day defaults to the approval date. Ops confirms the actual delivery time with the customer.
                              </div>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div role="group" aria-label="Delivery location" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                <button aria-pressed={v.g12b0P} onClick={v.g12b0} style={css(v.g12b0S)}>Shop pick-up</button>
                                <button aria-pressed={v.g12b1P} onClick={v.g12b1} style={css(v.g12b1S)}>Home address</button>
                                <button aria-pressed={v.g12b2P} onClick={v.g12b2} style={css(v.g12b2S)}>At work</button>
                              </div>
                              <div style={{ display: "flex", flexDirection: "column", gap: "6px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px" }}>
                                <div style={{ fontSize: "11px", fontWeight: "600", color: "#6B7280" }}>Work address</div>
                                <div style={{ position: "relative", width: "100%" }}>
                                  <select defaultValue="" onChange={v.f4} aria-label="Work county" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none", padding: "0 36px 0 10px" }}>
                                    <option value="" disabled>Select county…</option>
                                    <option>Nairobi</option>
                                    <option>Nakuru</option>
                                    <option>Mombasa</option>
                                  </select>
                                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "12px", top: "10px", pointerEvents: "none" }}>
                                    <path d="M6 9l6 6 6-6" />
                                  </svg>
                                </div>
                                <input onChange={v.f15} type="text" placeholder="Company / employer name" aria-label="Employer" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", padding: "0 10px" }} />
                                <textarea onChange={v.f17} placeholder="Building, road, floor or nearby landmark" aria-label="Work address" style={{ height: "54px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", lineHeight: "1.5", padding: "8px 10px", resize: "vertical" }} />
                              </div>
                              <div style={{ fontSize: "11px", color: "#6B7280", lineHeight: "1.45" }}>
                                <b>Home address</b>
                                {' '}shows the address from question 3 (Nairobi · 123 Homz) – nothing to capture.
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb14)}>14</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              When will you pick/want to have the device delivered?
                              <span style={{ color: "rgb(220, 38, 38)" }}>*</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div style={{ display: "flex", gap: "8px" }}>
                                <div style={{ position: "relative", flex: "1", minWidth: "0" }}>
                                  <select defaultValue="" onChange={v.f5} aria-label="Pick-up date" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
                                    <option value="" disabled>Select…</option>
                                    <option>Mon 9 Nov</option>
                                    <option>Tue 10 Nov</option>
                                    <option>Wed 11 Nov</option>
                                    <option>Thu 12 Nov</option>
                                    <option>Fri 13 Nov</option>
                                    <option>Sat 14 Nov</option>
                                  </select>
                                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "12px", top: "10px", pointerEvents: "none" }}>
                                    <path d="M6 9l6 6 6-6" />
                                  </svg>
                                </div>
                                <div style={{ position: "relative", flex: "1", minWidth: "0" }}>
                                  <select defaultValue="" onChange={v.f6} aria-label="Pick-up time" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
                                    <option value="" disabled>Select…</option>
                                    <option>Morning</option>
                                    <option>Afternoon</option>
                                    <option>Evening</option>
                                  </select>
                                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "12px", top: "10px", pointerEvents: "none" }}>
                                    <path d="M6 9l6 6 6-6" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={{ marginTop: "18px", padding: "12px 16px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px" }}>
                            <h2 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>WRAP-UP</h2>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb15)}>15</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              Agent rating: the customer's level of understanding of the product, loan terms and pricing. This helps MoPhones improve the sales process, marketing and sales team training.
                              <span style={{ color: "#DC2626" }}>*</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <div style={{ position: "relative", width: "100%" }}>
                                <select defaultValue="" onChange={v.f7} aria-label="Answer" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
                                  <option value="" disabled>Select…</option>
                                  <option>Bad – had to be told almost everything afresh</option>
                                  <option>Low – was aware of a few but had more questions</option>
                                  <option>Avg – was aware of most but not exact on pricing or terms</option>
                                  <option>Good – fully aware of all pricing, products and loan terms</option>
                                  <option>Call was not concluded</option>
                                </select>
                                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "12px", top: "10px", pointerEvents: "none" }}>
                                  <path d="M6 9l6 6 6-6" />
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                            <span style={css(v.qb16)}>16</span>
                            <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                              Thank you for taking the time to answer these questions! You can expect a final decision on your credit application in the next few minutes. Have a great day ahead!
                              <span style={{ color: "#DC2626" }}>*</span>
                              <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>All other notes and questions after the call.</div>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                              <textarea onChange={v.f18} aria-label="Answer" style={{ height: "64px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "8px 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", resize: "vertical" }} />
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  {v.callStarted && (
                    <>
                      <div style={{ padding: "14px 28px", borderTop: "1px solid #E5E7EB", background: "#FFFFFF", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                        <span style={{ fontSize: "12px", color: "#6B7280", marginRight: "auto" }}>Saved draft: 10:52 · 12 of 17 answered</span>
                        <button style={{ height: "39px", padding: "0 16px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "12px", fontWeight: "600", color: "#374151" }}>Save progress</button>
                        <button onClick={v.submitCall} style={{ height: "39px", padding: "0 16px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "8px" }}>Submit call</button>
                      </div>
                    </>
                  )}
                </section>
              </div>
            </>
          )}
          {v.showDecision && (
            <>
              <div style={{ position: "fixed", inset: "0", zIndex: "50", background: "rgba(17, 24, 39, .45)", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "clamp(24px, calc(100vh - 780px), 148px) 24px 24px" }}>
                <section role="dialog" aria-modal="true" aria-labelledby="dec-title" style={{ width: "100%", maxWidth: "1180px", maxHeight: "calc(100vh - clamp(24px, calc(100vh - 780px), 148px) - 24px)", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 48px rgba(17,24,39,.25)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "18px 28px", borderBottom: "1px solid #E5E7EB" }}>
                    <div>
                      <h2 id="dec-title" style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Final decision – {v.c.name}</h2>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Read the notes on the left, then decide</div>
                    </div>
                    <button aria-label="Close" onClick={v.closeDecision} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex", cursor: "pointer" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0, 1fr)", minHeight: "0", flex: "1" }}>
                    <aside aria-labelledby="dec-notes" style={{ background: "#F9FAFB", borderRight: "1px solid #E5E7EB", padding: "20px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                        <h3 id="dec-notes" style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>ALL NOTES</h3>
                        <span style={{ fontSize: "11px", color: "#6B7280" }}>{v.c.notes} · oldest first</span>
                      </div>
                      <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
                        <li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                            <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>Sales agent</span>
                          </div>
                          <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>412_Mary · Wed 9 Dec, 10:14</div>
                          <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>Customer works at a hardware shop in Kawangware. Prefers to pay on Fridays.</p>
                        </li>
                        {v.c.resub && (
<li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                            <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>Resubmission</span>
                          </div>
                          <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>412_Mary · Thu 10 Dec, 16:40</div>
                          <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>Uploaded a new photo of the ID front.</p>
                        </li>
                        )}
                        <li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                            <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>KYC check</span>
                          </div>
                          <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>You · Today, 11:02</div>
                          <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>ID front OK. Selfie slightly blurry but matches the ID.</p>
                          <div style={{ marginTop: "8px" }}>
                            <span style={{ fontSize: "11px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "5px", padding: "3px 8px" }}>Pending KYC tag: Customer face in selfie image unclear</span>
                          </div>
                        </li>
                        <li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                            <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>Scoring</span>
                          </div>
                          <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>You · Today, 11:20</div>
                          <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>M-PESA shows steady inflows of about KES 18k a month. No CRB listing. Low risk.</p>
                          <div style={{ marginTop: "8px" }}>
                            <span style={{ fontSize: "11px", fontWeight: "600", color: "#3730A3", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "5px", padding: "3px 8px" }}>Outcome: Continue to call</span>
                          </div>
                        </li>
                        <li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                            <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>Screening call</span>
                          </div>
                          <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>You · Today, 13:45</div>
                          <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>
                            Reached on first attempt. Confirmed home address and next of kin. Understands the weekly payment of KES 970.
                          </p>
                          <div style={{ marginTop: "8px" }}>
                            <span style={{ fontSize: "11px", fontWeight: "600", color: "#B91C1C", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "5px", padding: "3px 8px" }}>Flag: Q12 · KPLC: Outage period</span>
                          </div>
                        </li>
                        <li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                            <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>System</span>
                          </div>
                          <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>Today, 13:46</div>
                          <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>Call status set to OK reached.</p>
                        </li>
                      </ol>
                    </aside>
                    <div style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "14px", overflowY: "auto" }}>
                      <section aria-labelledby="fate-t" style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                          <h3 id="fate-t" style={{ margin: "0", fontSize: "14px", fontWeight: "700", color: "#111827" }}>Fate Guide</h3>
                          <button style={{ height: "28px", padding: "0 10px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "6px", fontSize: "12px", fontWeight: "600", color: "#374151", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20 11a8 8 0 00-14.9-4M4 4v4h4M4 13a8 8 0 0014.9 4M20 20v-4h-4" />
                            </svg>
                            Refetch
                          </button>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                              <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PRESCREENING</span>
                              <div style={{ display: "flex", gap: "6px" }}>
                                <button style={{ height: "28px", padding: "0 10px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "6px", fontSize: "12px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>See why</button>
                                <button style={{ height: "28px", padding: "0 10px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "6px", fontSize: "12px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>Preview</button>
                              </div>
                            </div>
                            <div style={{ background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", fontSize: "13px", lineHeight: "1.5", color: "#1F2937" }}>
                              SDI 6.71% is Green (below 35.0%). KES 24,999 approved at normal deposit. On the following available plans: MoSaver, MoStandard 25 and MoStandard 35.
                            </div>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                              <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>FINAL</span>
                              <div style={{ display: "flex", gap: "6px" }}>
                                <button style={{ height: "28px", padding: "0 10px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "6px", fontSize: "12px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>See why</button>
                                <button style={{ height: "28px", padding: "0 10px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "6px", fontSize: "12px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>Preview</button>
                              </div>
                            </div>
                            <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "13px", lineHeight: "1.5", color: "#1F2937" }}>
                              SDI 6.71% is Green (below 35.0%). KES 24,999 approved at normal deposit. On the following available plans: MoSaver, MoStandard 25 and MoStandard 35.
                            </div>
                          </div>
                        </div>
                      </section>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px", fontSize: "12px" }}>
                        <div style={{ background: "#F9FAFB", borderRadius: "8px", padding: "10px 12px" }}>
                          <div style={{ color: "#6B7280" }}>Selected device</div>
                          <div style={{ fontWeight: "700", color: "#111827", marginTop: "2px" }}>Samsung Galaxy S24 Ultra 256GB</div>
                          <div style={{ color: "#4B5563", marginTop: "2px" }}>Cash price KES 24,999 · First loan</div>
                        </div>
                        <div style={{ background: "#F9FAFB", borderRadius: "8px", padding: "10px 12px" }}>
                          <div style={{ color: "#6B7280" }}>Selected plan</div>
                          <div style={{ fontWeight: "700", color: "#111827", marginTop: "2px" }}>MoStandard 25 · 12 months</div>
                          <div style={{ color: "#4B5563", marginTop: "2px" }}>KES 970 / week · first payment after 1 week</div>
                        </div>
                        <div style={{ background: "#F9FAFB", borderRadius: "8px", padding: "10px 12px" }}>
                          <div style={{ color: "#6B7280" }}>Risk assessment</div>
                          <div style={{ fontWeight: "700", color: "#111827", marginTop: "2px" }}>Low risk</div>
                        </div>
                        <div style={{ background: "#F9FAFB", borderRadius: "8px", padding: "10px 12px" }}>
                          <div style={{ color: "#6B7280" }}>Credit call</div>
                          <div style={{ fontWeight: "700", color: "#111827", marginTop: "2px" }}>Submitted · all answers correct</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <span style={{ fontSize: "12px", fontWeight: "600", color: "#374151" }}>
                          Decision
                          <span style={{ color: "#DC2626" }}>*</span>
                        </span>
                        <span style={{ position: "relative", display: "block", maxWidth: "360px" }}>
                          <select defaultValue="" aria-label="Decision" onChange={v.pickDecSel} style={{ height: "39px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "8px", padding: "0 32px 0 12px", fontSize: "13px", fontFamily: "inherit", color: "#111827", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
                            <option value="" disabled>Select a decision…</option>
                            <option value="approve">Approve</option>
                            <option value="approvechg">Approve with a different price plan</option>
                            <option value="cash">Cash offer</option>
                            <option value="resub">Return for resubmission</option>
                            <option value="backcall">Back to call</option>
                            <option value="reject">Reject</option>
                            <option value="drop">Drop off</option>
                          </select>
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "10px", top: "12px", pointerEvents: "none" }}>
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </span>
                      </div>
                      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#374151" }}>
                        Comment for the audit trail
                        <textarea style={{ height: "64px", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "8px 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", resize: "vertical" }} defaultValue="All checks passed. Customer understood the terms." />
                      </label>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#4B5563" }}>
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                            <path d="M4 4h16v12H8l-4 4z" />
                          </svg>
                          On approval, the offer (device, plan and weekly instalment) is sent to the customer by SMS.
                        </span>
                        <div style={{ display: "flex", justifyContent: "flex-end" }}>
                          {v.noDec && (
                            <>
                              <button disabled aria-disabled="true" style={{ height: "39px", padding: "0 16px", border: "1px solid #E5E7EB", background: "#F3F4F6", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#9CA3AF", cursor: "not-allowed" }}>Submit decision</button>
                            </>
                          )}
                          {v.approved && (
                            <>
                              <button onClick={v.submitDecision} style={{ height: "39px", padding: "0 16px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>Submit decision</button>
                            </>
                          )}
                          {v.notApproved && (
                            <>
                              <button onClick={v.submitDecision} style={{ height: "39px", padding: "0 16px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "8px" }}>Submit decision</button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </>
          )}
          <section aria-labelledby="info-title" style={{ border: "1px solid #E5E7EB", borderRadius: "11px", overflow: "hidden" }}>
            <h2 id="info-title" style={{ margin: "0", padding: "16px 26px 12px", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>CUSTOMER INFORMATION</h2>
            <InfoTabBar tab={v.tab} setTab={v.setTab} resub={v.c.resub} />
            <ExtraTabBody tab={v.tab} />
            {v.tabRes && (
              <>
                <div style={{ padding: "20px 26px 24px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "28px" }}>
                  <div>
                    <h3 style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: "700" }}>Previous submission</h3>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "8px 0", borderBottom: "1px solid #F3F4F6", fontSize: "13px" }}>
                      <span style={{ color: "#6B7280" }}>Submitted</span>
                      <span style={{ fontWeight: "600", color: "#111827", textAlign: "right" }}>9 Nov 2026 · 657_Peter</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "8px 0", borderBottom: "1px solid #F3F4F6", fontSize: "13px" }}>
                      <span style={{ color: "#6B7280" }}>Outcome</span>
                      <span style={{ fontWeight: "600", color: "#111827", textAlign: "right" }}>
                        <span style={{ color: "#B91C1C" }}>Returned for resubmission</span>
                      </span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "8px 0", borderBottom: "1px solid #F3F4F6", fontSize: "13px" }}>
                      <span style={{ color: "#6B7280" }}>Reason</span>
                      <span style={{ fontWeight: "600", color: "#111827", textAlign: "right" }}>Customer face in selfie unclear; ID in selfie unclear</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "8px 0", borderBottom: "1px solid #F3F4F6", fontSize: "13px" }}>
                      <span style={{ color: "#6B7280" }}>Reviewed by</span>
                      <span style={{ fontWeight: "600", color: "#111827", textAlign: "right" }}>Joseph M.</span>
                    </div>
                  </div>
                  <div>
                    <h3 style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: "700" }}>This resubmission</h3>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "8px 0", borderBottom: "1px solid #F3F4F6", fontSize: "13px" }}>
                      <span style={{ color: "#6B7280" }}>Resubmitted</span>
                      <span style={{ fontWeight: "600", color: "#111827", textAlign: "right" }}>2 Dec 2026 · 657_Peter</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "8px 0", borderBottom: "1px solid #F3F4F6", fontSize: "13px" }}>
                      <span style={{ color: "#6B7280" }}>Documents replaced</span>
                      <span style={{ fontWeight: "600", color: "#111827", textAlign: "right" }}>ID front, ID back, Selfie, M-Pesa statement</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "8px 0", borderBottom: "1px solid #F3F4F6", fontSize: "13px" }}>
                      <span style={{ color: "#6B7280" }}>Details changed</span>
                      <span style={{ fontWeight: "600", color: "#111827", textAlign: "right" }}>None</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "8px 0", borderBottom: "1px solid #F3F4F6", fontSize: "13px" }}>
                      <span style={{ color: "#6B7280" }}>Attempt</span>
                      <span style={{ fontWeight: "600", color: "#111827", textAlign: "right" }}>2 of 3</span>
                    </div>
                  </div>
                </div>
              </>
            )}
            {v.tabKyc && (
              <>
                <div style={{ padding: "20px 26px 24px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginTop: "4px" }}>
                    <h3 style={{ margin: "0", fontSize: "14px", fontWeight: "700" }}>{v.c.resub ? "New documents" : "Documents"}</h3>
                    <span style={{ fontSize: "12px", color: "#6B7280" }}>{v.c.resub ? "Resubmitted 2 Dec 2026" : `Submitted ${v.c.submitted}`}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span role="img" aria-label="Document thumbnail" style={{ width: "104px", height: "66px", flexShrink: "0", borderRadius: "6px", background: "#E5E7EB", border: "1px solid #D1D5DB", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="9" cy="11" r="2" />
                        <path d="M21 17l-5-5-6 6" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>ID front</span>
                      <span style={{ fontSize: "11px", color: "#6B7280" }}>Uploaded 2 Dec 2026 · 14:05</span>
                    </div>
                    <div role="group" aria-label="ID front status" style={{ display: "flex", gap: "6px" }}>
                      <button aria-pressed="true" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", border: "1px solid #86EFAC", background: "#DCFCE7", color: "#15803D" }}>Valid</button>
                      <button aria-pressed="false" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", border: "1px solid #E5E7EB", background: "#FFFFFF", color: "#6B7280" }}>Not valid</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span role="img" aria-label="Document thumbnail" style={{ width: "104px", height: "66px", flexShrink: "0", borderRadius: "6px", background: "#E5E7EB", border: "1px solid #D1D5DB", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="9" cy="11" r="2" />
                        <path d="M21 17l-5-5-6 6" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>ID back</span>
                      <span style={{ fontSize: "11px", color: "#6B7280" }}>Uploaded 2 Dec 2026 · 14:05</span>
                    </div>
                    <div role="group" aria-label="ID back status" style={{ display: "flex", gap: "6px" }}>
                      <button aria-pressed="true" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", border: "1px solid #86EFAC", background: "#DCFCE7", color: "#15803D" }}>Valid</button>
                      <button aria-pressed="false" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", border: "1px solid #E5E7EB", background: "#FFFFFF", color: "#6B7280" }}>Not valid</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span role="img" aria-label="Document thumbnail" style={{ width: "50px", height: "66px", margin: "0 27px", flexShrink: "0", borderRadius: "6px", background: "#E5E7EB", border: "1px solid #D1D5DB", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="9" cy="11" r="2" />
                        <path d="M21 17l-5-5-6 6" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>Selfie</span>
                      <span style={{ fontSize: "11px", color: "#6B7280" }}>Uploaded 2 Dec 2026 · 14:05</span>
                    </div>
                    <div role="group" aria-label="Selfie status" style={{ display: "flex", gap: "6px" }}>
                      <button aria-pressed="false" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", border: "1px solid #E5E7EB", background: "#FFFFFF", color: "#6B7280" }}>Valid</button>
                      <button aria-pressed="true" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", border: "1px solid #FCA5A5", background: "#FEE2E2", color: "#B91C1C" }}>Not valid</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span role="img" aria-label="Document thumbnail" style={{ width: "104px", height: "66px", flexShrink: "0", borderRadius: "6px", background: "#E5E7EB", border: "1px solid #D1D5DB", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="9" cy="11" r="2" />
                        <path d="M21 17l-5-5-6 6" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>M-Pesa statement</span>
                      <span style={{ fontSize: "11px", color: "#6B7280" }}>Uploaded 2 Dec 2026 · 14:05</span>
                    </div>
                    <div role="group" aria-label="M-Pesa statement status" style={{ display: "flex", gap: "6px" }}>
                      <button aria-pressed="true" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", border: "1px solid #86EFAC", background: "#DCFCE7", color: "#15803D" }}>Valid</button>
                      <button aria-pressed="false" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", border: "1px solid #E5E7EB", background: "#FFFFFF", color: "#6B7280" }}>Not valid</button>
                    </div>
                  </div>
                  {v.c.resub && (
                  <>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginTop: "4px" }}>
                    <h3 style={{ margin: "0", fontSize: "14px", fontWeight: "700" }}>Old documents</h3>
                    <span style={{ fontSize: "12px", color: "#6B7280" }}>Submitted 9 Nov 2026 · always Not valid</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span role="img" aria-label="Document thumbnail" style={{ width: "104px", height: "66px", flexShrink: "0", borderRadius: "6px", background: "#E5E7EB", border: "1px solid #D1D5DB", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="9" cy="11" r="2" />
                        <path d="M21 17l-5-5-6 6" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#6B7280" }}>ID front</span>
                      <span style={{ fontSize: "11px", color: "#6B7280" }}>Uploaded 9 Nov 2026 · 10:31</span>
                    </div>
                    <div role="group" aria-label="ID front status" style={{ display: "flex", gap: "6px" }}>
                      <button disabled style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", border: "1px solid #E5E7EB", background: "#FFFFFF", color: "#6B7280", opacity: ".55", cursor: "not-allowed" }}>Valid</button>
                      <button disabled aria-pressed="true" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", border: "1px solid #FCA5A5", background: "#FEE2E2", color: "#B91C1C", cursor: "not-allowed" }}>Not valid</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span role="img" aria-label="Document thumbnail" style={{ width: "104px", height: "66px", flexShrink: "0", borderRadius: "6px", background: "#E5E7EB", border: "1px solid #D1D5DB", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="9" cy="11" r="2" />
                        <path d="M21 17l-5-5-6 6" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#6B7280" }}>ID back</span>
                      <span style={{ fontSize: "11px", color: "#6B7280" }}>Uploaded 9 Nov 2026 · 10:31</span>
                    </div>
                    <div role="group" aria-label="ID back status" style={{ display: "flex", gap: "6px" }}>
                      <button disabled style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", border: "1px solid #E5E7EB", background: "#FFFFFF", color: "#6B7280", opacity: ".55", cursor: "not-allowed" }}>Valid</button>
                      <button disabled aria-pressed="true" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", border: "1px solid #FCA5A5", background: "#FEE2E2", color: "#B91C1C", cursor: "not-allowed" }}>Not valid</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span role="img" aria-label="Document thumbnail" style={{ width: "50px", height: "66px", margin: "0 27px", flexShrink: "0", borderRadius: "6px", background: "#E5E7EB", border: "1px solid #D1D5DB", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="9" cy="11" r="2" />
                        <path d="M21 17l-5-5-6 6" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#6B7280" }}>Selfie</span>
                      <span style={{ fontSize: "11px", color: "#6B7280" }}>Uploaded 9 Nov 2026 · 10:31</span>
                    </div>
                    <div role="group" aria-label="Selfie status" style={{ display: "flex", gap: "6px" }}>
                      <button disabled style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", border: "1px solid #E5E7EB", background: "#FFFFFF", color: "#6B7280", opacity: ".55", cursor: "not-allowed" }}>Valid</button>
                      <button disabled aria-pressed="true" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", border: "1px solid #FCA5A5", background: "#FEE2E2", color: "#B91C1C", cursor: "not-allowed" }}>Not valid</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span role="img" aria-label="Document thumbnail" style={{ width: "104px", height: "66px", flexShrink: "0", borderRadius: "6px", background: "#E5E7EB", border: "1px solid #D1D5DB", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="9" cy="11" r="2" />
                        <path d="M21 17l-5-5-6 6" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#6B7280" }}>M-Pesa statement</span>
                      <span style={{ fontSize: "11px", color: "#6B7280" }}>Uploaded 9 Nov 2026 · 10:31</span>
                    </div>
                    <div role="group" aria-label="M-Pesa statement status" style={{ display: "flex", gap: "6px" }}>
                      <button disabled style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", border: "1px solid #E5E7EB", background: "#FFFFFF", color: "#6B7280", opacity: ".55", cursor: "not-allowed" }}>Valid</button>
                      <button disabled aria-pressed="true" style={{ height: "30px", padding: "0 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", border: "1px solid #FCA5A5", background: "#FEE2E2", color: "#B91C1C", cursor: "not-allowed" }}>Not valid</button>
                    </div>
                  </div>
                  </>
                  )}
                </div>
              </>
            )}
            {v.tabVal && (
              <>
                <div style={{ padding: "20px 26px 24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <h3 style={{ margin: "0", fontSize: "14px", fontWeight: "700" }}>Customer</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
                    <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", gap: "12px" }}>
                      <img src="/_blob/b2affbef9aa467f9af1a7797fff2e34b" alt="" width="36" height="36" style={{ width: "36px", height: "36px", flexShrink: "0", borderRadius: "18px", border: "1px solid #E5E7EB" }} />
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                        <strong style={{ fontSize: "13px" }}>DUPLICATE</strong>
                        <span style={{ fontSize: "11px", color: "#6B7280" }}>Checked: 18/11/2026</span>
                        <span style={{ fontSize: "11px", color: "#4B5563" }}>
                          <span style={{ color: "#6B7280" }}>Action:</span>
                          {' '}No action required
                        </span>
                      </div>
                      <span style={{ marginLeft: "auto", fontSize: "11px", fontWeight: "600", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "5px", padding: "3px 8px", display: "flex", alignItems: "center", gap: "5px" }}>
                        <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "2px", background: "#22C55E" }} />
                        Passed
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 340px", gap: "16px", alignItems: "start", padding: "12px 0", borderBottom: "1px solid #F3F4F6" }}>
                      <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#F3F4F6", color: "#4B5563", fontSize: "11px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px" }}>17</span>
                      <div style={{ fontSize: "13px", lineHeight: "1.45", color: "#1F2937" }}>
                        Call status
                        <span style={{ color: "#DC2626" }}>*</span>
                        <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Select the outcome of the call before submitting.</div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
                        <div style={{ position: "relative", width: "100%" }}>
                          <select defaultValue="" aria-label="Call status" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", fontSize: "12px", fontFamily: "inherit", color: "#6B7280", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none", padding: "0 36px 0 10px" }}>
                            <option value="">Select call status</option>
                            <option>OK reached</option>
                            <option>Reached, not ready for call now</option>
                            <option>Not reached – no answer</option>
                            <option>Not reached – phone off</option>
                            <option>Wrong number</option>
                            <option>Customer requested a callback</option>
                          </select>
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "12px", top: "10px", pointerEvents: "none" }}>
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", gap: "12px" }}>
                      <img src="/_blob/c350b59ca24b5255ef31c97ee14d6685" alt="" width="36" height="36" style={{ width: "36px", height: "36px", flexShrink: "0", borderRadius: "18px", border: "1px solid #E5E7EB" }} />
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                        <strong style={{ fontSize: "13px" }}>IPRS</strong>
                        <span style={{ fontSize: "11px", color: "#6B7280" }}>Checked: 18/11/2026</span>
                        <span style={{ fontSize: "11px", color: "#4B5563" }}>
                          <span style={{ color: "#6B7280" }}>Action:</span>
                          {' '}No action required
                        </span>
                      </div>
                      <span style={{ marginLeft: "auto", fontSize: "11px", fontWeight: "600", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "5px", padding: "3px 8px", display: "flex", alignItems: "center", gap: "5px" }}>
                        <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "2px", background: "#22C55E" }} />
                        Passed
                      </span>
                    </div>
                    <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", gap: "12px" }}>
                      <img src="/_blob/fa20fdd467d92d787d34e6de51b43845" alt="" width="36" height="36" style={{ width: "36px", height: "36px", flexShrink: "0", borderRadius: "18px", border: "1px solid #E5E7EB" }} />
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                        <strong style={{ fontSize: "13px" }}>MPESA</strong>
                        <span style={{ fontSize: "11px", color: "#6B7280" }}>Checked: 18/11/2026</span>
                        <span style={{ fontSize: "11px", color: "#4B5563" }}>
                          <span style={{ color: "#6B7280" }}>Action:</span>
                          {' '}No action required
                        </span>
                      </div>
                      <span style={{ marginLeft: "auto", fontSize: "11px", fontWeight: "600", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "5px", padding: "3px 8px", display: "flex", alignItems: "center", gap: "5px" }}>
                        <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "2px", background: "#22C55E" }} />
                        Passed
                      </span>
                    </div>
                  </div>
                  <h3 style={{ margin: "8px 0 0", fontSize: "14px", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px" }}>Next of KIN</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
                    <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", gap: "12px" }}>
                      <img src="/_blob/b2affbef9aa467f9af1a7797fff2e34b" alt="" width="36" height="36" style={{ width: "36px", height: "36px", flexShrink: "0", borderRadius: "18px", border: "1px solid #E5E7EB" }} />
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                        <strong style={{ fontSize: "13px" }}>DUPLICATE</strong>
                        <span style={{ fontSize: "11px", color: "#6B7280" }}>Checked: 19/11/2026</span>
                        <span style={{ fontSize: "11px", color: "#4B5563" }}>
                          <span style={{ color: "#6B7280" }}>Action:</span>
                          {' '}No action required
                        </span>
                      </div>
                      <span style={{ marginLeft: "auto", fontSize: "11px", fontWeight: "600", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "5px", padding: "3px 8px", display: "flex", alignItems: "center", gap: "5px" }}>
                        <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "2px", background: "#22C55E" }} />
                        Passed
                      </span>
                    </div>
                    <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", gap: "12px" }}>
                      <img src="/_blob/c350b59ca24b5255ef31c97ee14d6685" alt="" width="36" height="36" style={{ width: "36px", height: "36px", flexShrink: "0", borderRadius: "18px", border: "1px solid #E5E7EB" }} />
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                        <strong style={{ fontSize: "13px" }}>IPRS</strong>
                        <span style={{ fontSize: "11px", color: "#6B7280" }}>Checked: 19/11/2026</span>
                        <span style={{ fontSize: "11px", color: "#4B5563" }}>
                          <span style={{ color: "#6B7280" }}>Action:</span>
                          {' '}No action required
                        </span>
                      </div>
                      <span style={{ marginLeft: "auto", fontSize: "11px", fontWeight: "600", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "5px", padding: "3px 8px", display: "flex", alignItems: "center", gap: "5px" }}>
                        <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "2px", background: "#22C55E" }} />
                        Passed
                      </span>
                    </div>
                    <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", gap: "12px" }}>
                      <img src="/_blob/fa20fdd467d92d787d34e6de51b43845" alt="" width="36" height="36" style={{ width: "36px", height: "36px", flexShrink: "0", borderRadius: "18px", border: "1px solid #E5E7EB" }} />
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                        <strong style={{ fontSize: "13px" }}>MPESA</strong>
                        <span style={{ fontSize: "11px", color: "#6B7280" }}>Checked: 19/11/2026</span>
                        <span style={{ fontSize: "11px", color: "#4B5563" }}>
                          <span style={{ color: "#6B7280" }}>Action:</span>
                          {' '}No action required
                        </span>
                      </div>
                      <span style={{ marginLeft: "auto", fontSize: "11px", fontWeight: "600", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "5px", padding: "3px 8px", display: "flex", alignItems: "center", gap: "5px" }}>
                        <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "2px", background: "#22C55E" }} />
                        Passed
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
                    <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", gap: "12px", minHeight: "62px", boxSizing: "border-box" }}>
                      <strong style={{ fontSize: "13px" }}>NOK Consent</strong>
                      <span style={{ marginLeft: "auto", fontSize: "11px", fontWeight: "600", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "5px", padding: "3px 8px" }}>Verified</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </section>
          {v.showKyc && (
            <>
              <div style={{ position: "fixed", inset: "0", zIndex: "60", background: "rgba(17, 24, 39, .55)", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "clamp(24px, calc(100vh - 780px), 148px) 32px 24px" }}>
                <div role="dialog" aria-modal="true" aria-labelledby="kyc-title" style={{ width: "100%", maxWidth: "1320px", height: "calc(100vh - clamp(24px, calc(100vh - 780px), 148px) - 24px)", maxHeight: "900px", minHeight: "560px", boxSizing: "border-box", background: "#FFFFFF", borderRadius: "16px", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", padding: "16px 24px", borderBottom: "1px solid #E5E7EB" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <h2 id="kyc-title" style={{ margin: "0", fontSize: "20px", fontWeight: "700" }}>
                        KYC{' '}
                        <span style={{ fontWeight: "500", color: "#6B7280", fontSize: "15px" }}>{v.c.resub ? "· resubmission · old and new" : `· submitted ${v.c.submitted}`}</span>
                      </h2>
                    </div>
                    <button onClick={v.closeKyc} style={{ height: "40px", padding: "0 16px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", color: "#374151", fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                      Close
                    </button>
                  </div>
                  <div style={{ flex: "1", minHeight: "0", display: "flex" }}>
                    <div style={{ flex: "1", minWidth: "0", minHeight: "0", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px", padding: "24px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "16px", flex: "1 0 auto", minHeight: "300px" }}>
                        <div style={{ flex: "1", minWidth: "0", height: "100%", position: "relative", borderRadius: "12px", background: "#F3F4F6", border: "1px solid #E5E7EB", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
                          <div style={{ flex: "1", minHeight: "0", display: "flex", alignItems: "center", justifyContent: "center", padding: "52px 16px 12px" }}>
                            <KycImage c={v.c} name={v.p1Name} view={v.view1} onPan={v.pan1} />
                          </div>
                          <div role="toolbar" aria-label="Old ID front image controls" style={{ position: "absolute", top: "10px", right: "10px", display: "flex", gap: "5px" }}>
                            <button onClick={v.zoomIn1} aria-label="Zoom in" style={{ width: "32px", height: "32px", border: "1px solid #E5E7EB", background: "rgba(255,255,255,0.92)", borderRadius: "7px", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <circle cx="11" cy="11" r="7" />
                                <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
                              </svg>
                            </button>
                            {' '}
                            <button onClick={v.zoomOut1} aria-label="Zoom out" style={{ width: "32px", height: "32px", border: "1px solid #E5E7EB", background: "rgba(255,255,255,0.92)", borderRadius: "7px", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <circle cx="11" cy="11" r="7" />
                                <path d="M21 21l-4.3-4.3M8 11h6" />
                              </svg>
                            </button>
                            {' '}
                            <button onClick={v.rotate1} aria-label="Rotate" style={{ width: "32px", height: "32px", border: "1px solid #E5E7EB", background: "rgba(255,255,255,0.92)", borderRadius: "7px", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M4 12a8 8 0 1 0 2.3-5.7" />
                                <path d="M4 4v4h4" />
                              </svg>
                            </button>
                            {' '}
                            <button onClick={v.reset1} style={{ height: "32px", padding: "0 10px", border: "1px solid #E5E7EB", background: "rgba(255,255,255,0.92)", borderRadius: "7px", color: "#374151", fontSize: "13px", fontWeight: "600" }}>Reset</button>
                          </div>
                          {v.p1Old && (
                            <>
                              <div style={{ padding: "0 16px 16px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                  <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".04em", color: "#374151" }}>{v.p1Up} · OLD</span>
                                  {' '}
                                  <span style={{ fontSize: "12px", fontWeight: "600", color: "#4B5563", background: "#F3F4F6", border: "1px solid #E5E7EB", borderRadius: "6px", padding: "2px 8px" }}>9 Nov 2026</span>
                                  {' '}
                                  <span style={{ marginLeft: "auto", fontSize: "13px", fontWeight: "700", color: "#991B1B", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "8px", padding: "7px 12px" }}>Not valid</span>
                                </div>
                              </div>
                            </>
                          )}
                          {v.p1New && (
                            <>
                              <div style={{ padding: "0 16px 16px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                  <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".04em", color: "#374151" }}>{v.p1Up}{v.c.resub ? " · NEW" : ""}</span>
                                  {' '}
                                  <span style={{ fontSize: "12px", fontWeight: "600", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "6px", padding: "2px 8px" }}>{v.c.resub ? "Resubmitted 2 Dec 2026" : `Submitted ${v.c.submitted}`}</span>
                                  {' '}
                                  <label htmlFor="st-p1" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Image 1 status</label>
                                  <div style={{ position: "relative", marginLeft: "auto", width: "160px" }}>
                                    <select id="st-p1" style={{ height: "36px", width: "100%", boxSizing: "border-box", appearance: "none", WebkitAppearance: "none", border: "1px solid #D1D5DB", borderRadius: "8px", padding: "0 40px 0 12px", fontSize: "14px", background: "#FFFFFF", color: "#1F2937" }}>
                                      <option>Valid</option>
                                      <option>Not valid</option>
                                    </select>
                                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "14px", top: "10px", pointerEvents: "none" }}>
                                      <path d="M6 9l6 6 6-6" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                        <div style={{ flex: "1", minWidth: "0", height: "100%", position: "relative", borderRadius: "12px", background: "#F3F4F6", border: "1px solid #E5E7EB", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
                          <div style={{ flex: "1", minHeight: "0", display: "flex", alignItems: "center", justifyContent: "center", padding: "52px 16px 12px" }}>
                            <KycImage c={v.c} name={v.p2Name} view={v.view2} onPan={v.pan2} />
                          </div>
                          <div role="toolbar" aria-label="ID front image controls" style={{ position: "absolute", top: "10px", right: "10px", display: "flex", gap: "5px" }}>
                            <button onClick={v.zoomIn2} aria-label="Zoom in" style={{ width: "32px", height: "32px", border: "1px solid #E5E7EB", background: "rgba(255,255,255,0.92)", borderRadius: "7px", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <circle cx="11" cy="11" r="7" />
                                <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
                              </svg>
                            </button>
                            {' '}
                            <button onClick={v.zoomOut2} aria-label="Zoom out" style={{ width: "32px", height: "32px", border: "1px solid #E5E7EB", background: "rgba(255,255,255,0.92)", borderRadius: "7px", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <circle cx="11" cy="11" r="7" />
                                <path d="M21 21l-4.3-4.3M8 11h6" />
                              </svg>
                            </button>
                            {' '}
                            <button onClick={v.rotate2} aria-label="Rotate" style={{ width: "32px", height: "32px", border: "1px solid #E5E7EB", background: "rgba(255,255,255,0.92)", borderRadius: "7px", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M4 12a8 8 0 1 0 2.3-5.7" />
                                <path d="M4 4v4h4" />
                              </svg>
                            </button>
                            {' '}
                            <button onClick={v.reset2} style={{ height: "32px", padding: "0 10px", border: "1px solid #E5E7EB", background: "rgba(255,255,255,0.92)", borderRadius: "7px", color: "#374151", fontSize: "13px", fontWeight: "600" }}>Reset</button>
                          </div>
                          {v.p2Old && (
                            <>
                              <div style={{ padding: "0 16px 16px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                  <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".04em", color: "#374151" }}>{v.p2Up} · OLD</span>
                                  {' '}
                                  <span style={{ fontSize: "12px", fontWeight: "600", color: "#4B5563", background: "#F3F4F6", border: "1px solid #E5E7EB", borderRadius: "6px", padding: "2px 8px" }}>9 Nov 2026</span>
                                  {' '}
                                  <span style={{ marginLeft: "auto", fontSize: "13px", fontWeight: "700", color: "#991B1B", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "8px", padding: "7px 12px" }}>Not valid</span>
                                </div>
                              </div>
                            </>
                          )}
                          {v.p2New && (
                            <>
                              <div style={{ padding: "0 16px 16px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                  <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".04em", color: "#374151" }}>{v.p2Up}{v.c.resub ? " · NEW" : ""}</span>
                                  {' '}
                                  <span style={{ fontSize: "12px", fontWeight: "600", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "6px", padding: "2px 8px" }}>{v.c.resub ? "Resubmitted 2 Dec 2026" : `Submitted ${v.c.submitted}`}</span>
                                  {' '}
                                  <label htmlFor="st-p2" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Image 2 status</label>
                                  <div style={{ position: "relative", marginLeft: "auto", width: "160px" }}>
                                    <select id="st-p2" style={{ height: "36px", width: "100%", boxSizing: "border-box", appearance: "none", WebkitAppearance: "none", border: "1px solid #D1D5DB", borderRadius: "8px", padding: "0 40px 0 12px", fontSize: "14px", background: "#FFFFFF", color: "#1F2937" }}>
                                      <option>Valid</option>
                                      <option>Not valid</option>
                                    </select>
                                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "14px", top: "10px", pointerEvents: "none" }}>
                                      <path d="M6 9l6 6 6-6" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", paddingTop: "4px" }}>
                        <button aria-label="Previous image" onClick={v.prevDoc} style={{ width: "44px", height: "44px", flexShrink: "0", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "22px", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M15 6l-6 6 6 6" />
                          </svg>
                        </button>
                        {v.c.resub && (
                        <>
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                          <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#991B1B" }}>OLD · 9 NOV · NOT VALID</span>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button aria-label="Select old ID front to compare" aria-pressed={v.tp_o0} onClick={v.pick_o0} style={css(v.tb_o0)}>
                              <span aria-label="Not valid" style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "9px", background: "#DC2626", border: "2px solid #FFFFFF", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <svg aria-hidden="true" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                                  <path d="M6 6l12 12M18 6L6 18" />
                                </svg>
                              </span>
                              <span style={css(v.ti_o0)} />
                              <span style={css(v.tl_o0)}>ID front</span>
                            </button>
                            <button aria-label="Select old ID back to compare" aria-pressed={v.tp_o1} onClick={v.pick_o1} style={css(v.tb_o1)}>
                              <span aria-label="Not valid" style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "9px", background: "#DC2626", border: "2px solid #FFFFFF", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <svg aria-hidden="true" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                                  <path d="M6 6l12 12M18 6L6 18" />
                                </svg>
                              </span>
                              <span style={css(v.ti_o1)} />
                              <span style={css(v.tl_o1)}>ID back</span>
                            </button>
                            <button aria-label="Select old Selfie to compare" aria-pressed={v.tp_o2} onClick={v.pick_o2} style={css(v.tb_o2)}>
                              <span aria-label="Not valid" style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "9px", background: "#DC2626", border: "2px solid #FFFFFF", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <svg aria-hidden="true" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                                  <path d="M6 6l12 12M18 6L6 18" />
                                </svg>
                              </span>
                              <span style={css(v.ti_o2)} />
                              <span style={css(v.tl_o2)}>Selfie</span>
                            </button>
                            <button aria-label="Select old M-Pesa statement to compare" aria-pressed={v.tp_o3} onClick={v.pick_o3} style={css(v.tb_o3)}>
                              <span aria-label="Not valid" style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "9px", background: "#DC2626", border: "2px solid #FFFFFF", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <svg aria-hidden="true" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                                  <path d="M6 6l12 12M18 6L6 18" />
                                </svg>
                              </span>
                              <span style={css(v.ti_o3)} />
                              <span style={css(v.tl_o3)}>M-Pesa statement</span>
                            </button>
                          </div>
                        </div>
                        <span aria-hidden="true" style={{ width: "1px", alignSelf: "stretch", background: "#E5E7EB", margin: "0 4px" }} />
                        </>
                        )}
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                          <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#15803D" }}>{v.c.resub ? "NEW · 2 DEC" : `DOCUMENTS · ${v.c.submitted.toUpperCase()}`}</span>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button aria-label="Select new ID front to compare" aria-pressed={v.tp_n0} onClick={v.pick_n0} style={css(v.tb_n0)}>
                              <span aria-label="Valid" style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "9px", background: "#15803D", border: "2px solid #FFFFFF", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M5 12l5 5L20 7" />
                                </svg>
                              </span>
                              <span style={css(v.ti_n0)} />
                              <span style={css(v.tl_n0)}>ID front</span>
                            </button>
                            <button aria-label="Select new ID back to compare" aria-pressed={v.tp_n1} onClick={v.pick_n1} style={css(v.tb_n1)}>
                              <span aria-label="Valid" style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "9px", background: "#15803D", border: "2px solid #FFFFFF", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M5 12l5 5L20 7" />
                                </svg>
                              </span>
                              <span style={css(v.ti_n1)} />
                              <span style={css(v.tl_n1)}>ID back</span>
                            </button>
                            <button aria-label="Select new Selfie to compare" aria-pressed={v.tp_n2} onClick={v.pick_n2} style={css(v.tb_n2)}>
                              <span aria-label="Valid" style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "9px", background: "#15803D", border: "2px solid #FFFFFF", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M5 12l5 5L20 7" />
                                </svg>
                              </span>
                              <span style={css(v.ti_n2)} />
                              <span style={css(v.tl_n2)}>Selfie</span>
                            </button>
                            <button aria-label="Select new M-Pesa statement to compare" aria-pressed={v.tp_n3} onClick={v.pick_n3} style={css(v.tb_n3)}>
                              <span style={css(v.ti_n3)} />
                              <span style={css(v.tl_n3)}>M-Pesa statement</span>
                            </button>
                          </div>
                        </div>
                        <button aria-label="Next image" onClick={v.nextDoc} style={{ width: "44px", height: "44px", flexShrink: "0", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "22px", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <aside aria-label="Extracted data" style={{ width: "300px", flexShrink: "0", borderLeft: "1px solid #E5E7EB", background: "#F9FAFB", padding: "20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px", overflowY: "auto" }}>
                      <div>
                        <h3 style={{ margin: "0", fontSize: "15px", fontWeight: "700" }}>Result run against</h3>
                        <div style={{ fontSize: "12px", color: "#6B7280", marginTop: "2px" }}>IPRS via SPINMOBILE · ACTIVE</div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: "600", color: "#166534", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "8px", padding: "8px 10px" }}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        Name and ID match submitted info
                      </div>
                      <dl style={{ margin: "0", display: "flex", flexDirection: "column", fontSize: "13px" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "8px 0", borderBottom: "1px solid #E5E7EB" }}>
                          <dt style={{ color: "#6B7280", fontSize: "12px" }}>Full name</dt>
                          <dd style={{ margin: "0", fontWeight: "700" }}>{v.c.name.toUpperCase()}</dd>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #E5E7EB" }}>
                          <dt style={{ color: "#6B7280" }}>ID number</dt>
                          <dd style={{ margin: "0", fontWeight: "700" }}>{v.c.idNumber}</dd>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #E5E7EB" }}>
                          <dt style={{ color: "#6B7280" }}>ID type</dt>
                          <dd style={{ margin: "0", fontWeight: "700" }}>National ID</dd>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #E5E7EB" }}>
                          <dt style={{ color: "#6B7280" }}>ID serial</dt>
                          <dd style={{ margin: "0", fontWeight: "700" }}>241087553</dd>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #E5E7EB" }}>
                          <dt style={{ color: "#6B7280" }}>Gender</dt>
                          <dd style={{ margin: "0", fontWeight: "700" }}>M</dd>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #E5E7EB" }}>
                          <dt style={{ color: "#6B7280" }}>Date of birth</dt>
                          <dd style={{ margin: "0", fontWeight: "700" }}>14-03-1996</dd>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #E5E7EB" }}>
                          <dt style={{ color: "#6B7280" }}>Created at</dt>
                          <dd style={{ margin: "0", fontWeight: "700" }}>2 Dec 2026, 14:06</dd>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "8px 0" }}>
                          <dt style={{ color: "#6B7280", fontSize: "12px" }}>Record id</dt>
                          <dd style={{ margin: "0", fontFamily: "monospace", fontSize: "12px", color: "#374151", wordBreak: "break-all" }}>iprs_6f2a91c04b7d</dd>
                        </div>
                      </dl>
                    </aside>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "14px 24px", borderTop: "1px solid #E5E7EB" }}>
                    <span style={{ fontSize: "12px", color: "#6B7280" }}>{v.c.resub ? "Old documents are always Not valid. Set the status of each new document." : "Set the status of each document."}</span>
                    <button onClick={v.confirmKyc} style={{ height: "40px", padding: "0 18px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "13px", fontWeight: "700", color: "#FFFFFF", cursor: "pointer" }}>KYC checked</button>
                  </div>
                </div>
              </div>
            </>
          )}
          {v.showScore && (
            <>
              <div style={{ position: "fixed", inset: "0", zIndex: "60", background: "rgba(17, 24, 39, .55)", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "clamp(24px, calc(100vh - 780px), 148px) 32px 24px" }}>
                <section role="dialog" aria-modal="true" aria-labelledby="cs-title" style={{ width: "100%", maxWidth: "1040px", maxHeight: "calc(100vh - clamp(24px, calc(100vh - 780px), 148px) - 24px)", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 48px rgba(17,24,39,.25)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "16px 24px", borderBottom: "1px solid #E5E7EB" }}>
                    <div>
                      <h2 id="cs-title" style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Complete scoring</h2>
                      <div style={{ fontSize: "12px", color: "#6B7280", marginTop: "2px" }}>{v.c.name}{v.c.resub ? " · Resubmission" : ""}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <button aria-label="Refresh" style={{ border: "none", background: "none", padding: "6px", color: "#6B7280", display: "flex", cursor: "pointer" }}>
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M20 11a8 8 0 00-14.9-3M4 13a8 8 0 0014.9 3" />
                          <path d="M5 3v5h5M19 21v-5h-5" />
                        </svg>
                      </button>
                      <button aria-label="Close" onClick={v.closeScore} style={{ border: "none", background: "none", padding: "6px", color: "#6B7280", display: "flex", cursor: "pointer" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div style={{ flex: "1", minHeight: "0", overflowY: "auto", padding: "18px 24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <section aria-label="Validities" style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "row", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "14px", fontWeight: "700", color: "#111827", marginRight: "4px" }}>Validities</span>
                      <span style={{ fontSize: "12px", fontWeight: "700", color: "#15803D", background: "#DCFCE7", borderRadius: "999px", padding: "4px 10px" }}>5 of 5 valid</span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#15803D", background: "#F0FDF4", borderRadius: "999px", padding: "4px 10px", whiteSpace: "nowrap" }}>
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12l5 5L20 7" />
                        </svg>
                        M-Pesa statement
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#15803D", background: "#F0FDF4", borderRadius: "999px", padding: "4px 10px", whiteSpace: "nowrap" }}>
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12l5 5L20 7" />
                        </svg>
                        Front ID
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#15803D", background: "#F0FDF4", borderRadius: "999px", padding: "4px 10px", whiteSpace: "nowrap" }}>
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12l5 5L20 7" />
                        </svg>
                        Back ID
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#15803D", background: "#F0FDF4", borderRadius: "999px", padding: "4px 10px", whiteSpace: "nowrap" }}>
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12l5 5L20 7" />
                        </svg>
                        Selfie
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#15803D", background: "#F0FDF4", borderRadius: "999px", padding: "4px 10px", whiteSpace: "nowrap" }}>
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12l5 5L20 7" />
                        </svg>
                        Next of kin
                      </span>
                      <span style={{ marginLeft: "auto", fontSize: "13px", color: "#4B5563", display: "inline-flex", alignItems: "center", gap: "12px" }}>
                        Score{' '}
                        <b style={{ color: "#4F46E5" }}>5_score</b>
                        <a href="#" style={{ fontSize: "12px", fontWeight: "600", color: "#4F46E5", textDecoration: "none" }}>Show details ▾</a>
                      </span>
                    </section>
                    <section aria-labelledby="fg-t" style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "row", gap: "14px", alignItems: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "3px", flex: "1", minWidth: "0" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <h3 id="fg-t" style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>FATE GUIDE</h3>
                          <span style={{ fontSize: "11px", color: "#9CA3AF" }}>Final</span>
                        </div>
                        <span style={{ fontSize: "13px", color: "#6B7280" }}>No final fate guide available</span>
                      </div>
                      <button style={{ height: "30px", padding: "0 10px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "7px", fontSize: "12px", fontWeight: "600", color: "#374151", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M20 11a8 8 0 00-14.9-3M4 13a8 8 0 0014.9 3" />
                          <path d="M5 3v5h5M19 21v-5h-5" />
                        </svg>
                        Refetch
                      </button>
                    </section>
                    <section aria-labelledby="ps-t" style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <h3 id="ps-t" style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PRODUCT SELECTION</h3>
                      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr)", gap: "12px" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#374151", minWidth: "0" }}>
                          <span>
                            Product
                            <span style={{ color: "#DC2626" }}>*</span>
                          </span>
                          <span style={{ height: "36px", width: "100%", boxSizing: "border-box", border: "1px solid #E5E7EB", borderRadius: "7px", padding: "0 10px", fontSize: "13px", color: "#111827", background: "#FFFFFF", display: "flex", alignItems: "center", borderColor: "#D1D5DB" }}>
                            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "8px", flexShrink: "0" }}>
                              <path d="M21 8l-9-5-9 5v8l9 5 9-5z" />
                              <path d="M3 8l9 5 9-5M12 13v8" />
                            </svg>
                            Samsung Galaxy S24 Ultra 256GB
                          </span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#374151", minWidth: "0" }}>
                          <span>Loan term (customer)</span>
                          <span style={{ height: "36px", width: "100%", boxSizing: "border-box", border: "1px solid #E5E7EB", borderRadius: "7px", padding: "0 10px", fontSize: "13px", color: "#374151", background: "#F9FAFB", display: "flex", alignItems: "center" }}>MOSAVER</span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#374151", minWidth: "0" }}>
                          <span>Purchase method</span>
                          <span style={{ height: "36px", width: "100%", boxSizing: "border-box", border: "1px solid #E5E7EB", borderRadius: "7px", padding: "0 10px", fontSize: "13px", color: "#374151", background: "#F9FAFB", display: "flex", alignItems: "center" }}>LOAN</span>
                        </div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr)", gap: "12px" }}>
                        <label style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#374151", minWidth: "0" }}>
                          <span>
                            Price plan
                            <span style={{ color: "#DC2626" }}>*</span>
                          </span>
                          <span style={{ position: "relative", display: "block" }}>
                            <select defaultValue="MoSaver — 6mo (WEEKLY)" style={{ height: "36px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 10px", fontSize: "13px", fontFamily: "inherit", color: "#111827", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none", paddingRight: "32px" }}>
                              <option>MoSaver — 6mo (WEEKLY)</option>
                              <option>MoStandard — 12mo (WEEKLY)</option>
                            </select>
                            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "11px", top: "11px", pointerEvents: "none" }}>
                              <path d="M6 9l6 6 6-6" />
                            </svg>
                          </span>
                        </label>
                        <label style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#374151", minWidth: "0" }}>
                          Normal / high deposit
                          <span style={{ position: "relative", display: "block" }}>
                            <select defaultValue="" style={{ height: "36px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 10px", fontSize: "13px", fontFamily: "inherit", color: "#6B7280", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none", paddingRight: "32px" }}>
                              <option value="">–</option>
                              <option>Normal</option>
                              <option>High</option>
                            </select>
                            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: "11px", top: "11px", pointerEvents: "none" }}>
                              <path d="M6 9l6 6 6-6" />
                            </svg>
                          </span>
                        </label>
                        <label style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#374151", minWidth: "0" }}>
                          <span>
                            First payment made after
                            <span style={{ color: "#DC2626" }}>*</span>
                          </span>
                          <span style={{ position: "relative", display: "block" }}>
                            <select defaultValue="1 week" style={{ height: "36px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 32px 0 10px", fontSize: "13px", fontFamily: "inherit", color: "#111827", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
                              <option>1 week</option>
                              <option>2 weeks</option>
                              <option>3 weeks</option>
                              <option>4 weeks</option>
                            </select>
                            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "10px", top: "11px", pointerEvents: "none" }}>
                              <path d="M6 9l6 6 6-6" />
                            </svg>
                          </span>
                        </label>
                      </div>
                    </section>
                    <section aria-labelledby="as-t" style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <h3 id="as-t" style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>
                        SCORING OUTCOME
                        <span style={{ color: "#DC2626" }}>*</span>
                      </h3>
                      <div style={{ position: "relative", maxWidth: "420px" }}>
                        <button onClick={v.toggleOut} aria-haspopup="listbox" style={{ width: "100%", minHeight: "40px", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "8px", background: "#FFFFFF", padding: "6px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", cursor: "pointer", fontFamily: "inherit" }}>
                          <span style={{ display: "flex", alignItems: "center" }}>
                            {v.isOut_pnr && (
                              <>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#3730A3", background: "#E0E7FF", border: "1px solid #C7D2FE", borderRadius: "999px", padding: "4px 12px" }}>Pre-approved – Not reached / Not ready</span>
                              </>
                            )}
                            {v.isOut_pnr3 && (
                              <>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#3730A3", background: "#E0E7FF", border: "1px solid #C7D2FE", borderRadius: "999px", padding: "4px 12px" }}>Pre-approved – Not reached 3×</span>
                              </>
                            )}
                            {v.isOut_prn && (
                              <>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#3730A3", background: "#E0E7FF", border: "1px solid #C7D2FE", borderRadius: "999px", padding: "4px 12px" }}>Pre-approved – Replied not ready</span>
                              </>
                            )}
                            {v.isOut_ploan && (
                              <>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#166534", background: "#DCFCE7", border: "1px solid #BBF7D0", borderRadius: "999px", padding: "4px 12px" }}>Pre-approved Loan</span>
                              </>
                            )}
                            {v.isOut_cash && (
                              <>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#FFFFFF", background: "#EA7A30", border: "1px solid #EA7A30", borderRadius: "999px", padding: "4px 12px" }}>Approved Cash Offer – Credit</span>
                              </>
                            )}
                            {v.isOut_mpesa && (
                              <>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#7F1D1D", background: "#FCD3D3", border: "1px solid #F5B5B5", borderRadius: "999px", padding: "4px 12px" }}>MPESA Number Fail</span>
                              </>
                            )}
                            {v.isOut_id && (
                              <>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#FFFFFF", background: "#D23B32", border: "1px solid #D23B32", borderRadius: "999px", padding: "4px 12px" }}>ID Fail</span>
                              </>
                            )}
                            {v.isOut_kin && (
                              <>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#FFFFFF", background: "#A82A24", border: "1px solid #A82A24", borderRadius: "999px", padding: "4px 12px" }}>Kin Fail</span>
                              </>
                            )}
                            {v.isOut_zdemo && (
                              <>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#374151", background: "#F3F4F6", border: "1px solid #E5E7EB", borderRadius: "999px", padding: "4px 12px" }}>Z Demo</span>
                              </>
                            )}
                            {v.isOut_zdup && (
                              <>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#374151", background: "#F3F4F6", border: "1px solid #E5E7EB", borderRadius: "999px", padding: "4px 12px" }}>Z Duplicate</span>
                              </>
                            )}
                            {v.noOut && (
                              <>
                                <span style={{ fontSize: "13px", color: "#6B7280" }}>Select scoring outcome…</span>
                              </>
                            )}
                          </span>
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </button>
                        {v.outOpen && (
                          <>
                            <div role="listbox" style={{ position: "absolute", left: "0", right: "0", top: "calc(100% + 4px)", zIndex: "5", background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", boxShadow: "0 12px 24px rgba(17,24,39,.12)", padding: "6px", display: "flex", flexDirection: "column", gap: "2px" }}>
                              <button onClick={v.pickOut_pnr} style={{ border: "none", background: "none", padding: "6px 8px", textAlign: "left", cursor: "pointer", borderRadius: "6px", fontFamily: "inherit" }}>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#3730A3", background: "#E0E7FF", border: "1px solid #C7D2FE", borderRadius: "999px", padding: "4px 12px" }}>Pre-approved – Not reached / Not ready</span>
                              </button>
                              <button onClick={v.pickOut_pnr3} style={{ border: "none", background: "none", padding: "6px 8px", textAlign: "left", cursor: "pointer", borderRadius: "6px", fontFamily: "inherit" }}>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#3730A3", background: "#E0E7FF", border: "1px solid #C7D2FE", borderRadius: "999px", padding: "4px 12px" }}>Pre-approved – Not reached 3×</span>
                              </button>
                              <button onClick={v.pickOut_prn} style={{ border: "none", background: "none", padding: "6px 8px", textAlign: "left", cursor: "pointer", borderRadius: "6px", fontFamily: "inherit" }}>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#3730A3", background: "#E0E7FF", border: "1px solid #C7D2FE", borderRadius: "999px", padding: "4px 12px" }}>Pre-approved – Replied not ready</span>
                              </button>
                              <button onClick={v.pickOut_ploan} style={{ border: "none", background: "none", padding: "6px 8px", textAlign: "left", cursor: "pointer", borderRadius: "6px", fontFamily: "inherit" }}>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#166534", background: "#DCFCE7", border: "1px solid #BBF7D0", borderRadius: "999px", padding: "4px 12px" }}>Pre-approved Loan</span>
                              </button>
                              <button onClick={v.pickOut_cash} style={{ border: "none", background: "none", padding: "6px 8px", textAlign: "left", cursor: "pointer", borderRadius: "6px", fontFamily: "inherit" }}>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#FFFFFF", background: "#EA7A30", border: "1px solid #EA7A30", borderRadius: "999px", padding: "4px 12px" }}>Approved Cash Offer – Credit</span>
                              </button>
                              <button onClick={v.pickOut_mpesa} style={{ border: "none", background: "none", padding: "6px 8px", textAlign: "left", cursor: "pointer", borderRadius: "6px", fontFamily: "inherit" }}>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#7F1D1D", background: "#FCD3D3", border: "1px solid #F5B5B5", borderRadius: "999px", padding: "4px 12px" }}>MPESA Number Fail</span>
                              </button>
                              <button onClick={v.pickOut_id} style={{ border: "none", background: "none", padding: "6px 8px", textAlign: "left", cursor: "pointer", borderRadius: "6px", fontFamily: "inherit" }}>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#FFFFFF", background: "#D23B32", border: "1px solid #D23B32", borderRadius: "999px", padding: "4px 12px" }}>ID Fail</span>
                              </button>
                              <button onClick={v.pickOut_kin} style={{ border: "none", background: "none", padding: "6px 8px", textAlign: "left", cursor: "pointer", borderRadius: "6px", fontFamily: "inherit" }}>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#FFFFFF", background: "#A82A24", border: "1px solid #A82A24", borderRadius: "999px", padding: "4px 12px" }}>Kin Fail</span>
                              </button>
                              <button onClick={v.pickOut_zdemo} style={{ border: "none", background: "none", padding: "6px 8px", textAlign: "left", cursor: "pointer", borderRadius: "6px", fontFamily: "inherit" }}>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#374151", background: "#F3F4F6", border: "1px solid #E5E7EB", borderRadius: "999px", padding: "4px 12px" }}>Z Demo</span>
                              </button>
                              <button onClick={v.pickOut_zdup} style={{ border: "none", background: "none", padding: "6px 8px", textAlign: "left", cursor: "pointer", borderRadius: "6px", fontFamily: "inherit" }}>
                                <span style={{ display: "inline-block", fontSize: "12px", fontWeight: "600", color: "#374151", background: "#F3F4F6", border: "1px solid #E5E7EB", borderRadius: "999px", padding: "4px 12px" }}>Z Duplicate</span>
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
                        <div style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "6px" }}>
                          <span style={{ fontSize: "12px", fontWeight: "600", color: "#374151" }}>Pending KYC tags</span>
                          <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", flexWrap: "wrap" }}>
                            <div style={{ position: "relative", width: "260px", flexShrink: "0" }}>
                              <button onClick={v.toggleKt} aria-haspopup="listbox" style={{ width: "100%", height: "36px", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", background: "#FFFFFF", padding: "0 10px", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "13px", color: "#6B7280", cursor: "pointer", fontFamily: "inherit" }}>
                                {v.ktLabel}
                                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M6 9l6 6 6-6" />
                                </svg>
                              </button>
                              {v.ktOpen && (
                                <>
                                  <div role="listbox" aria-multiselectable="true" style={{ position: "absolute", left: "0", bottom: "calc(100% + 4px)", width: "340px", zIndex: "5", background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", boxShadow: "0 12px 24px rgba(17,24,39,.12)", padding: "6px", display: "flex", flexDirection: "column" }}>
                                    <button onClick={v.tgKt0} role="option" aria-selected={v.ktA0} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", border: "none", background: "none", padding: "7px 8px", borderRadius: "6px", textAlign: "left", fontSize: "13px", color: "#111827", cursor: "pointer", fontFamily: "inherit" }}>
                                      <span style={css(v.ktB0)}>
                                        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M5 12l5 5L20 7" />
                                        </svg>
                                      </span>
                                      Return to caller view
                                    </button>
                                    <button onClick={v.tgKt1} role="option" aria-selected={v.ktA1} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", border: "none", background: "none", padding: "7px 8px", borderRadius: "6px", textAlign: "left", fontSize: "13px", color: "#111827", cursor: "pointer", fontFamily: "inherit" }}>
                                      <span style={css(v.ktB1)}>
                                        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M5 12l5 5L20 7" />
                                        </svg>
                                      </span>
                                      All fails corrected
                                    </button>
                                    <button onClick={v.tgKt2} role="option" aria-selected={v.ktA2} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", border: "none", background: "none", padding: "7px 8px", borderRadius: "6px", textAlign: "left", fontSize: "13px", color: "#111827", cursor: "pointer", fontFamily: "inherit" }}>
                                      <span style={css(v.ktB2)}>
                                        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M5 12l5 5L20 7" />
                                        </svg>
                                      </span>
                                      Customer ID Front/Back not provided
                                    </button>
                                    <button onClick={v.tgKt3} role="option" aria-selected={v.ktA3} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", border: "none", background: "none", padding: "7px 8px", borderRadius: "6px", textAlign: "left", fontSize: "13px", color: "#111827", cursor: "pointer", fontFamily: "inherit" }}>
                                      <span style={css(v.ktB3)}>
                                        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M5 12l5 5L20 7" />
                                        </svg>
                                      </span>
                                      ID Scan image unclear
                                    </button>
                                    <button onClick={v.tgKt4} role="option" aria-selected={v.ktA4} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", border: "none", background: "none", padding: "7px 8px", borderRadius: "6px", textAlign: "left", fontSize: "13px", color: "#111827", cursor: "pointer", fontFamily: "inherit" }}>
                                      <span style={css(v.ktB4)}>
                                        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M5 12l5 5L20 7" />
                                        </svg>
                                      </span>
                                      Customer ID scan image unclear
                                    </button>
                                    <button onClick={v.tgKt5} role="option" aria-selected={v.ktA5} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", border: "none", background: "none", padding: "7px 8px", borderRadius: "6px", textAlign: "left", fontSize: "13px", color: "#111827", cursor: "pointer", fontFamily: "inherit" }}>
                                      <span style={css(v.ktB5)}>
                                        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M5 12l5 5L20 7" />
                                        </svg>
                                      </span>
                                      Customer face in selfie image unclear
                                    </button>
                                    <button onClick={v.tgKt6} role="option" aria-selected={v.ktA6} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", border: "none", background: "none", padding: "7px 8px", borderRadius: "6px", textAlign: "left", fontSize: "13px", color: "#111827", cursor: "pointer", fontFamily: "inherit" }}>
                                      <span style={css(v.ktB6)}>
                                        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M5 12l5 5L20 7" />
                                        </svg>
                                      </span>
                                      Staff cash full
                                    </button>
                                    <button onClick={v.tgKt7} role="option" aria-selected={v.ktA7} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", border: "none", background: "none", padding: "7px 8px", borderRadius: "6px", textAlign: "left", fontSize: "13px", color: "#111827", cursor: "pointer", fontFamily: "inherit" }}>
                                      <span style={css(v.ktB7)}>
                                        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M5 12l5 5L20 7" />
                                        </svg>
                                      </span>
                                      Staff cash 3 months
                                    </button>
                                    <button onClick={v.tgKt8} role="option" aria-selected={v.ktA8} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", border: "none", background: "none", padding: "7px 8px", borderRadius: "6px", textAlign: "left", fontSize: "13px", color: "#111827", cursor: "pointer", fontFamily: "inherit" }}>
                                      <span style={css(v.ktB8)}>
                                        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M5 12l5 5L20 7" />
                                        </svg>
                                      </span>
                                      Change to New NOK/ALT
                                    </button>
                                    <div style={{ display: "flex", justifyContent: "flex-end", padding: "6px 4px 2px" }}>
                                      <button onClick={v.toggleKt} style={{ height: "30px", padding: "0 12px", border: "none", background: "#4F46E5", borderRadius: "6px", fontSize: "12px", fontWeight: "700", color: "#FFFFFF", cursor: "pointer" }}>Done</button>
                                    </div>
                                  </div>
                                </>
                              )}
                            </div>
                            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center", minHeight: "36px" }}>
                              {v.kt0 && (
                                <>
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "999px", padding: "3px 6px 3px 10px" }}>
                                    Return to caller view
                                    <button aria-label="Remove Return to caller view" onClick={v.tgKt0} style={{ border: "none", background: "none", padding: "2px", color: "#92400E", display: "flex", cursor: "pointer" }}>
                                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                      </svg>
                                    </button>
                                  </span>
                                </>
                              )}
                              {v.kt1 && (
                                <>
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "999px", padding: "3px 6px 3px 10px" }}>
                                    All fails corrected
                                    <button aria-label="Remove All fails corrected" onClick={v.tgKt1} style={{ border: "none", background: "none", padding: "2px", color: "#92400E", display: "flex", cursor: "pointer" }}>
                                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                      </svg>
                                    </button>
                                  </span>
                                </>
                              )}
                              {v.kt2 && (
                                <>
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "999px", padding: "3px 6px 3px 10px" }}>
                                    Customer ID Front/Back not provided
                                    <button aria-label="Remove Customer ID Front/Back not provided" onClick={v.tgKt2} style={{ border: "none", background: "none", padding: "2px", color: "#92400E", display: "flex", cursor: "pointer" }}>
                                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                      </svg>
                                    </button>
                                  </span>
                                </>
                              )}
                              {v.kt3 && (
                                <>
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "999px", padding: "3px 6px 3px 10px" }}>
                                    ID Scan image unclear
                                    <button aria-label="Remove ID Scan image unclear" onClick={v.tgKt3} style={{ border: "none", background: "none", padding: "2px", color: "#92400E", display: "flex", cursor: "pointer" }}>
                                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                      </svg>
                                    </button>
                                  </span>
                                </>
                              )}
                              {v.kt4 && (
                                <>
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "999px", padding: "3px 6px 3px 10px" }}>
                                    Customer ID scan image unclear
                                    <button aria-label="Remove Customer ID scan image unclear" onClick={v.tgKt4} style={{ border: "none", background: "none", padding: "2px", color: "#92400E", display: "flex", cursor: "pointer" }}>
                                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                      </svg>
                                    </button>
                                  </span>
                                </>
                              )}
                              {v.kt5 && (
                                <>
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "999px", padding: "3px 6px 3px 10px" }}>
                                    Customer face in selfie image unclear
                                    <button aria-label="Remove Customer face in selfie image unclear" onClick={v.tgKt5} style={{ border: "none", background: "none", padding: "2px", color: "#92400E", display: "flex", cursor: "pointer" }}>
                                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                      </svg>
                                    </button>
                                  </span>
                                </>
                              )}
                              {v.kt6 && (
                                <>
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "999px", padding: "3px 6px 3px 10px" }}>
                                    Staff cash full
                                    <button aria-label="Remove Staff cash full" onClick={v.tgKt6} style={{ border: "none", background: "none", padding: "2px", color: "#92400E", display: "flex", cursor: "pointer" }}>
                                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                      </svg>
                                    </button>
                                  </span>
                                </>
                              )}
                              {v.kt7 && (
                                <>
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "999px", padding: "3px 6px 3px 10px" }}>
                                    Staff cash 3 months
                                    <button aria-label="Remove Staff cash 3 months" onClick={v.tgKt7} style={{ border: "none", background: "none", padding: "2px", color: "#92400E", display: "flex", cursor: "pointer" }}>
                                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                      </svg>
                                    </button>
                                  </span>
                                </>
                              )}
                              {v.kt8 && (
                                <>
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "999px", padding: "3px 6px 3px 10px" }}>
                                    Change to New NOK/ALT
                                    <button aria-label="Remove Change to New NOK/ALT" onClick={v.tgKt8} style={{ border: "none", background: "none", padding: "2px", color: "#92400E", display: "flex", cursor: "pointer" }}>
                                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                      </svg>
                                    </button>
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", padding: "14px 24px", borderTop: "1px solid #E5E7EB" }}>
                    <button onClick={v.closeScore} style={{ height: "40px", padding: "0 16px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>Cancel</button>
                    <button onClick={v.completeScoring} style={{ height: "40px", padding: "0 18px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "13px", fontWeight: "700", color: "#FFFFFF", cursor: "pointer" }}>Complete scoring</button>
                  </div>
                </section>
              </div>
            </>
          )}
          {v.showAct && (
            <>
              <div style={{ position: "fixed", inset: "0", zIndex: "60", background: "rgba(17, 24, 39, .55)", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "clamp(24px, calc(100vh - 780px), 148px) 24px 24px", overflowY: "auto" }}>
                <section role="dialog" aria-modal="true" aria-labelledby="act-t" style={{ width: "100%", maxWidth: "820px", maxHeight: "calc(100vh - clamp(24px, calc(100vh - 780px), 148px) - 24px)", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 48px rgba(17,24,39,.25)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "18px 24px", borderBottom: "1px solid #E5E7EB" }}>
                    <div>
                      <h2 id="act-t" style={{ margin: "0", fontSize: "20px", fontWeight: "700", color: "#111827" }}>Loan activation</h2>
                      <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#6B7280" }}>Check payment, delivery, OTP and the device, then activate.</p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <button style={{ height: "30px", padding: "0 10px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "7px", fontSize: "12px", fontWeight: "600", color: "#374151", display: "inline-flex", alignItems: "center", gap: "6px", cursor: "pointer", textDecoration: "none" }}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 11a8 8 0 00-14.9-4M4 4v4h4M4 13a8 8 0 0014.9 4M20 20v-4h-4" />
                        </svg>
                        Refresh
                      </button>
                      <button aria-label="Close" onClick={v.closeAct} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex", cursor: "pointer" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div style={{ flex: "1", minHeight: "0", overflowY: "auto", padding: "18px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                    {v.actCreating && (
                      <>
                        <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "10px", padding: "14px 16px" }}>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0", marginTop: "1px" }}>
                            <path d="M20 11a8 8 0 00-14.9-4M4 4v4h4M4 13a8 8 0 0014.9 4M20 20v-4h-4" />
                          </svg>
                          <div>
                            <div style={{ fontSize: "14px", fontWeight: "700", color: "#111827" }}>Creating sale & loan · {v.pmVal}</div>
                            <div style={{ fontSize: "13px", color: "#4B5563", marginTop: "2px" }}>
                              The decision has been recorded. Sale and loan creation is running in the background. This page updates automatically.
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 16px" }}>
                      <div>
                        <div style={{ fontSize: "15px", fontWeight: "700", color: "#111827" }}>{v.c.name}</div>
                        <div style={{ fontSize: "13px", color: "#6B7280", marginTop: "2px" }}>ID {v.c.idNumber} · Samsung Galaxy S24 Ultra 256GB · MoStandard 25 · KES 970 / week</div>
                      </div>
                      <span style={{ fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>{v.c.buyOn}</span>
                    </div>
                    <section style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h3 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>CURRENT CREDIT PROCESS</h3>
                      </div>
                      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#15803D", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "999px", padding: "4px 10px" }}>1_Deposit & Delivery location</span>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#3730A3", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "999px", padding: "4px 10px" }}>2_Delivery · current</span>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: "#6B7280", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "999px", padding: "4px 10px" }}>3_Device lock</span>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: "#6B7280", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "999px", padding: "4px 10px" }}>4_Activation</span>
                      </div>
                    </section>
                    <section style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h3 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PAYMENT</h3>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", columnGap: "24px", rowGap: "2px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                          <span style={{ color: "#4B5563" }}>Initial pay</span>
                          <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>KES 12,500.00</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                          <span style={{ color: "#4B5563" }}>Available balance</span>
                          <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>KES 12,500.00</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                          <span style={{ color: "#4B5563" }}>Payment check</span>
                          <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: "700", color: "#15803D", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "6px", padding: "3px 8px" }}>
                              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12l5 5L20 7" />
                              </svg>
                              Verified
                            </span>
                          </span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                          <span style={{ color: "#4B5563" }}>M-Pesa code</span>
                          <span style={{ fontFamily: "ui-monospace, Menlo, Consolas, monospace", color: "#111827", fontWeight: "600", textAlign: "right" }}>ULFE5XPRJ</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                          <span style={{ color: "#4B5563" }}>Payment amount</span>
                          <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>KES 12,500.00</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                          <span style={{ color: "#4B5563" }}>Payment time</span>
                          <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>14 Dec, 09:41</span>
                        </div>
                      </div>
                      <h3 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280", marginTop: "4px" }}>CUSTOMER VS PAYER</h3>
                      <div style={{ border: "1px solid #E5E7EB", borderRadius: "8px", overflow: "hidden" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse" }}>
                          <thead>
                            <tr>
                              <th style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", letterSpacing: ".05em", color: "#6B7280", padding: "8px 12px", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>FIELD</th>
                              <th style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", letterSpacing: ".05em", color: "#6B7280", padding: "8px 12px", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>CUSTOMER</th>
                              <th style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", letterSpacing: ".05em", color: "#6B7280", padding: "8px 12px", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>PAYER</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td style={{ padding: "8px 12px", fontSize: "13px", color: "#4B5563", borderBottom: "1px solid #F3F4F6" }}>Name</td>
                              <td style={{ padding: "8px 12px", fontSize: "13px", color: "#111827", borderBottom: "1px solid #F3F4F6" }}>{v.c.name}</td>
                              <td style={{ padding: "8px 12px", fontSize: "13px", color: "#111827", borderBottom: "1px solid #F3F4F6" }}>{v.c.name}</td>
                            </tr>
                            <tr>
                              <td style={{ padding: "8px 12px", fontSize: "13px", color: "#4B5563", borderBottom: "1px solid #F3F4F6" }}>Phone</td>
                              <td style={{ padding: "8px 12px", fontSize: "13px", color: "#111827", borderBottom: "1px solid #F3F4F6", fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}>{v.c.phone}</td>
                              <td style={{ padding: "8px 12px", fontSize: "13px", color: "#111827", borderBottom: "1px solid #F3F4F6", fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}>{v.c.phone}</td>
                            </tr>
                            <tr>
                              <td style={{ padding: "8px 12px", fontSize: "13px", color: "#4B5563", borderBottom: "none" }}>ID number</td>
                              <td style={{ padding: "8px 12px", fontSize: "13px", color: "#111827", borderBottom: "none", fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}>{v.c.idNumber}</td>
                              <td style={{ padding: "8px 12px", fontSize: "13px", color: "#111827", borderBottom: "none", fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}>{v.c.idNumber}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </section>
                    <section style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h3 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>DELIVERY</h3>
                        <a href="#" style={{ height: "30px", padding: "0 10px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "7px", fontSize: "12px", fontWeight: "600", color: "#374151", display: "inline-flex", alignItems: "center", gap: "6px", cursor: "pointer", textDecoration: "none" }}>
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
                          </svg>
                          View order details
                        </a>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                        <span style={{ color: "#4B5563" }}>Delivery status</span>
                        <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>With rider · Kevin Mwangi · picked up 09:12</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                        <span style={{ color: "#4B5563" }}>Delivery location</span>
                        <a href="https://www.google.com/maps/search/?api=1&query=Kawangware%2C%20Nairobi" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "#4F46E5", fontWeight: "600", textDecoration: "underline" }}>
                          Kawangware, Nairobi · Open in Google Maps
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
                          </svg>
                        </a>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", fontSize: "13px", padding: "6px 0", borderTop: "1px solid #F3F4F6" }}>
                        <span style={{ color: "#4B5563", flexShrink: "0" }}>Preferred delivery location</span>
                        <span style={{ display: "flex", alignItems: "center", gap: "6px", textAlign: "right" }}>
                          <span style={{ color: "#111827", fontWeight: "600" }}>Kawangware Stage, opposite Naivas, Nairobi</span>
                          <button aria-label="Copy Preferred delivery location" data-v="Kawangware Stage, opposite Naivas, Nairobi" onClick={v.copyTxt} style={{ border: "1px solid #E5E7EB", background: "#FFFFFF", borderRadius: "6px", padding: "4px", color: "#6B7280", display: "flex", cursor: "pointer" }}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                        </span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", fontSize: "13px", padding: "6px 0", borderTop: "1px solid #F3F4F6" }}>
                        <span style={{ color: "#4B5563", flexShrink: "0" }}>Home location</span>
                        <span style={{ display: "flex", alignItems: "center", gap: "6px", textAlign: "right" }}>
                          <span style={{ color: "#111827", fontWeight: "600" }}>Gatina Road, Kawangware, Nairobi</span>
                          <button aria-label="Copy Home location" data-v="Gatina Road, Kawangware, Nairobi" onClick={v.copyTxt} style={{ border: "1px solid #E5E7EB", background: "#FFFFFF", borderRadius: "6px", padding: "4px", color: "#6B7280", display: "flex", cursor: "pointer" }}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                        </span>
                      </div>
                    </section>
                    <section style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h3 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>ID DOCUMENTS</h3>
                      </div>
                      <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                        <button onClick={v.viewDoc_front} aria-label="Open ID front large" style={{ display: "flex", flexDirection: "column", gap: "5px", width: "120px", border: "none", background: "none", padding: "0", cursor: "zoom-in", fontFamily: "inherit", textAlign: "left" }}>
                          <span style={{ position: "relative", display: "block", width: "100%", height: "76px", borderRadius: "6px", background: "#F3F4F6", border: "1px solid #E5E7EB" }}>
<span style={{ position: "absolute", inset: "0", borderRadius: "6px", overflow: "hidden", display: "flex" }}><ActivationDoc c={v.c} name="ID front" /></span>
                            <span aria-label="Valid" style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "9px", background: "#15803D", border: "2px solid #FFFFFF", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12l5 5L20 7" />
                              </svg>
                            </span>
                          </span>
                          <span style={{ fontSize: "11px", color: "#4B5563" }}>ID front · click to enlarge</span>
                        </button>
                        <button onClick={v.viewDoc_back} aria-label="Open ID back large" style={{ display: "flex", flexDirection: "column", gap: "5px", width: "120px", border: "none", background: "none", padding: "0", cursor: "zoom-in", fontFamily: "inherit", textAlign: "left" }}>
                          <span style={{ position: "relative", display: "block", width: "100%", height: "76px", borderRadius: "6px", background: "#F3F4F6", border: "1px solid #E5E7EB" }}>
<span style={{ position: "absolute", inset: "0", borderRadius: "6px", overflow: "hidden", display: "flex" }}><ActivationDoc c={v.c} name="ID back" /></span>
                            <span aria-label="Valid" style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "9px", background: "#15803D", border: "2px solid #FFFFFF", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12l5 5L20 7" />
                              </svg>
                            </span>
                          </span>
                          <span style={{ fontSize: "11px", color: "#4B5563" }}>ID back · click to enlarge</span>
                        </button>
                      </div>
                    </section>
                    <section style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h3 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>DEVICE</h3>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
                        <label style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#374151", minWidth: "0" }}>
                          IMEI
                          <input type="text" defaultValue="358732094518627" style={{ height: "36px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 10px", fontSize: "13px", fontFamily: "inherit", color: "#111827", background: "#FFFFFF" }} />
                          <span style={{ fontSize: "11px", color: "#6B7280", fontWeight: "400" }}>Scan or type the IMEI on the box</span>
                        </label>
                        <label style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "12px", fontWeight: "600", color: "#374151", minWidth: "0" }}>
                          Device
                          <input type="text" defaultValue="Samsung Galaxy S24 Ultra 256GB" style={{ height: "36px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 10px", fontSize: "13px", fontFamily: "inherit", color: "#111827", background: "#FFFFFF" }} />
                        </label>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px" }}>
                        <span style={{ color: "#4B5563" }}>Lock status</span>
                        <span style={css(v.lockS)}>{v.lockL}</span>
                        <span style={{ fontSize: "11px", color: "#6B7280" }}>Green = unlocked · red = locked</span>
                      </div>
                    </section>
                    <section style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h3 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>OTP & VERIFICATION</h3>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", columnGap: "24px", rowGap: "2px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                          <span style={{ color: "#4B5563" }}>System OTP</span>
                          <span style={{ fontFamily: "ui-monospace, Menlo, Consolas, monospace", color: "#111827", fontWeight: "600", textAlign: "right" }}>333297</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                          <span style={{ color: "#4B5563" }}>Rider OTP</span>
                          <span style={{ fontFamily: "ui-monospace, Menlo, Consolas, monospace", color: "#111827", fontWeight: "600", textAlign: "right" }}>333297</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                          <span style={{ color: "#4B5563" }}>OTP status</span>
                          <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>
                            <span style={{ display: "inline-flex", alignItems: "center", fontSize: "12px", fontWeight: "700", color: "#15803D", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "6px", padding: "3px 8px" }}>OTP submitted</span>
                          </span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "13px", padding: "4px 0" }}>
                          <span style={{ color: "#4B5563" }}>OTP match</span>
                          <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: "700", color: "#15803D", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "6px", padding: "3px 8px" }}>
                              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12l5 5L20 7" />
                              </svg>
                              Matched
                            </span>
                          </span>
                        </div>
                      </div>
                    </section>
                    <section style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h3 style={{ margin: "0", fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>APPROVE LOAN / CASH SALE</h3>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#FFFFFF", background: "#4F46E5", borderRadius: "6px", padding: "3px 8px" }}>{v.pmTag}</span>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                        <button onClick={v.setPm_loan} aria-pressed={v.pmP_loan} style={css(v.pmS_loan)}>
                          <span style={{ fontSize: "14px", fontWeight: "700", fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}>y_loan</span>
                          <span style={{ fontSize: "12px", color: "#6B7280", fontWeight: "400" }}>Approve the loan and create the sale</span>
                        </button>
                        <button onClick={v.setPm_cash} aria-pressed={v.pmP_cash} style={css(v.pmS_cash)}>
                          <span style={{ fontSize: "14px", fontWeight: "700", fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}>y_cash</span>
                          <span style={{ fontSize: "12px", color: "#6B7280", fontWeight: "400" }}>Approve as cash sale</span>
                        </button>
                      </div>
                    </section>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", padding: "14px 24px", borderTop: "1px solid #E5E7EB" }}>
                    <button onClick={v.closeAct} style={{ height: "42px", padding: "0 20px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>Go back</button>
                    {v.actReady && (
                      <>
                        <button onClick={v.activate} style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", cursor: "pointer" }}>Complete activation</button>
                      </>
                    )}
                    {v.actNoPm && (
                      <>
                        <button disabled aria-disabled="true" style={{ height: "42px", padding: "0 20px", border: "none", background: "#C7D2FE", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", cursor: "not-allowed" }}>Complete activation</button>
                      </>
                    )}
                    {v.actCreating && (
                      <>
                        <button onClick={v.finishAct} style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", cursor: "pointer" }}>Done</button>
                      </>
                    )}
                  </div>
                </section>
              </div>
            </>
          )}
          {v.docOpen && (
            <>
              <div onClick={v.closeDoc} style={{ position: "fixed", inset: "0", zIndex: "80", background: "rgba(17,24,39,.75)", display: "flex", alignItems: "center", justifyContent: "center", padding: "32px" }}>
                <div style={{ position: "relative", width: "min(900px, 90vw)", height: "min(600px, 80vh)", background: "#F3F4F6", borderRadius: "12px", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#FFFFFF", borderBottom: "1px solid #E5E7EB" }}>
                    <span style={{ fontSize: "14px", fontWeight: "700", color: "#111827" }}>{v.docName}</span>
                    <button aria-label="Close" onClick={v.closeDoc} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex", cursor: "pointer" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </div>
                  <div style={{ flex: "1", margin: "16px", borderRadius: "8px", background: "#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "0" }}><div style={{ width: "min(100%, 860px)" }}><ActivationDoc c={v.c} name={v.docName} /></div></div>
                </div>
              </div>
            </>
          )}
          {v.showNotes && (
            <>
              <div onClick={v.closeNotes} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="notes-t" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "440px", zIndex: "55", background: "#F9FAFB", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", background: "#FFFFFF", borderBottom: "1px solid #E5E7EB" }}>
                  <div>
                    <h2 id="notes-t" style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Notes</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>{v.c.name} · {v.c.notes} notes, oldest first</div>
                  </div>
                  <button aria-label="Close notes" onClick={v.closeNotes} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex", cursor: "pointer" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ flex: "1", overflowY: "auto", padding: "16px 24px" }}>
                  <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
                    <li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                        <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>Sales agent</span>
                      </div>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>412_Mary · Wed 9 Dec, 10:14</div>
                      <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>Customer works at a hardware shop in Kawangware. Prefers to pay on Fridays.</p>
                    </li>
                    {v.c.resub && (
<li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                        <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>Resubmission</span>
                      </div>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>412_Mary · Thu 10 Dec, 16:40</div>
                      <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>Uploaded a new photo of the ID front.</p>
                    </li>
                    )}
                    <li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                        <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>KYC check</span>
                      </div>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>You · Today, 11:02</div>
                      <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>ID front OK. Selfie slightly blurry but matches the ID.</p>
                      <div style={{ marginTop: "8px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: "#92400E", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "5px", padding: "3px 8px" }}>Pending KYC tag: Customer face in selfie image unclear</span>
                      </div>
                    </li>
                    <li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                        <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>Scoring</span>
                      </div>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>You · Today, 11:20</div>
                      <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>M-PESA shows steady inflows of about KES 18k a month. No CRB listing. Low risk.</p>
                      <div style={{ marginTop: "8px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: "#3730A3", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "5px", padding: "3px 8px" }}>Outcome: Continue to call</span>
                      </div>
                    </li>
                    <li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                        <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>Screening call</span>
                      </div>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>You · Today, 13:45</div>
                      <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>
                        Reached on first attempt. Confirmed home address and next of kin. Understands the weekly payment of KES 970.
                      </p>
                      <div style={{ marginTop: "8px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: "#B91C1C", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "5px", padding: "3px 8px" }}>Flag: Q12 · KPLC: Outage period</span>
                      </div>
                    </li>
                    <li style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                        <span style={{ fontSize: "12px", fontWeight: "700", color: "#111827" }}>System</span>
                      </div>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "1px" }}>Today, 13:46</div>
                      <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "1.5", color: "#374151" }}>Call status set to OK reached.</p>
                    </li>
                  </ol>
                </div>
                <div style={{ background: "#FFFFFF", borderTop: "1px solid #E5E7EB", padding: "16px 24px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#374151" }}>
                    Add a note
                    <textarea placeholder="Write a note for everyone working on this application…" style={{ height: "72px", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "8px 10px", fontSize: "13px", fontFamily: "inherit", color: "#1F2937", resize: "vertical" }} />
                  </label>
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button onClick={v.closeNotes} style={{ height: "39px", padding: "0 16px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "12px", fontWeight: "700", color: "#FFFFFF", cursor: "pointer" }}>Save note</button>
                  </div>
                </div>
              </aside>
            </>
          )}
          {v.ppOpen && (
            <>
              <div onClick={v.closePP} style={{ position: "fixed", inset: "0", zIndex: "70", background: "rgba(17,24,39,.35)" }} />
              <aside role="dialog" aria-labelledby="pp-t" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "460px", zIndex: "71", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "20px 24px", borderBottom: "1px solid #E5E7EB" }}>
                  <div>
                    <h2 id="pp-t" style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Products and plans</h2>
                    <div style={{ fontSize: "12px", color: "#6B7280", marginTop: "3px" }}>{v.c.name} · plans per device this customer is eligible for</div>
                  </div>
                  <button aria-label="Close" onClick={v.closePP} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex", cursor: "pointer" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ flex: "1", overflowY: "auto", padding: "18px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <section style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                      <span style={{ fontSize: "14px", fontWeight: "700", color: "#111827" }}>Samsung Galaxy S24 Ultra 256GB</span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 24,999</span>
                    </div>
                    <button onClick={v.pp_cur_s6} aria-pressed={v.pa_cur_s6} style={css(v.ps_cur_s6)}>
                      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", width: "100%" }}>
                        <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>MoSaver · 6 months</span>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#15803D", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "6px", padding: "2px 7px" }}>Lowest total</span>
                      </span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 12,500 (50%) deposit · KES 1,590 / week</span>
                    </button>
                    <button onClick={v.pp_cur_st25} aria-pressed={v.pa_cur_st25} style={css(v.ps_cur_st25)}>
                      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", width: "100%" }}>
                        <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>MoStandard 25 · 12 months</span>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#374151", background: "#F3F4F6", border: "1px solid #D1D5DB", borderRadius: "6px", padding: "2px 7px" }}>Original selection</span>
                      </span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 2,999 deposit · KES 970 / week</span>
                    </button>
                    <button onClick={v.pp_cur_lite} aria-pressed={v.pa_cur_lite} style={css(v.ps_cur_lite)}>
                      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", width: "100%" }}>
                        <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>MoLite · 12 months</span>
                      </span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 2,999 deposit · KES 890 / week</span>
                    </button>
                  </section>
                  <section style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                      <span style={{ fontSize: "14px", fontWeight: "700", color: "#111827" }}>Samsung Galaxy A35 128GB</span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 17,499</span>
                    </div>
                    <button onClick={v.pp_a35_s6} aria-pressed={v.pa_a35_s6} style={css(v.ps_a35_s6)}>
                      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", width: "100%" }}>
                        <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>MoSaver · 6 months</span>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#15803D", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "6px", padding: "2px 7px" }}>Lowest total</span>
                      </span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 8,750 (50%) deposit · KES 1,110 / week</span>
                    </button>
                    <button onClick={v.pp_a35_st25} aria-pressed={v.pa_a35_st25} style={css(v.ps_a35_st25)}>
                      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", width: "100%" }}>
                        <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>MoStandard 25 · 12 months</span>
                      </span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 1,999 deposit · KES 680 / week</span>
                    </button>
                    <button onClick={v.pp_a35_lite} aria-pressed={v.pa_a35_lite} style={css(v.ps_a35_lite)}>
                      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", width: "100%" }}>
                        <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>MoLite · 12 months</span>
                      </span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 1,999 deposit · KES 620 / week</span>
                    </button>
                  </section>
                  <section style={{ border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                      <span style={{ fontSize: "14px", fontWeight: "700", color: "#111827" }}>iPhone 13 128GB</span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 32,999</span>
                    </div>
                    <button onClick={v.pp_ip13_s6} aria-pressed={v.pa_ip13_s6} style={css(v.ps_ip13_s6)}>
                      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", width: "100%" }}>
                        <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>MoSaver · 6 months</span>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#15803D", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "6px", padding: "2px 7px" }}>Lowest total</span>
                      </span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 16,500 (50%) deposit · KES 2,100 / week</span>
                    </button>
                    <button onClick={v.pp_ip13_st35} aria-pressed={v.pa_ip13_st35} style={css(v.ps_ip13_st35)}>
                      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", width: "100%" }}>
                        <span style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>MoStandard 35 · 12 months</span>
                      </span>
                      <span style={{ fontSize: "12px", color: "#6B7280" }}>KES 4,999 deposit · KES 1,290 / week</span>
                    </button>
                  </section>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", padding: "14px 24px", borderTop: "1px solid #E5E7EB" }}>
                  <button onClick={v.applyPP} style={{ height: "40px", padding: "0 18px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "13px", fontWeight: "700", color: "#FFFFFF", cursor: "pointer" }}>Done</button>
                </div>
              </aside>
            </>
          )}
        </main>
      </div>
    </>
  );
}
