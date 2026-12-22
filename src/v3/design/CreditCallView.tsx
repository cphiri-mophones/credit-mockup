// Generated from the design canvas board, then edited by hand.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { css } from './css';
import { PossibleAnswers } from './PossibleAnswers';

export function CreditCallView({ v }: { v: Record<string, any> }) {
  return (
    <>
      <div className="dc-root" style={{ fontFamily: "'Manrope', sans-serif", color: "#1F2937", display: "flex" }}>
        <main style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "12px", color: "#6B7280" }}>
            <a href="#/decision" style={{ color: "#6B7280" }}>Decision</a>
            {' '}›{' '}
            <a href="#/customer" style={{ color: "#6B7280" }}>Felix Okoth Ochieng</a>
            {' '}› Credit call
          </div>
          <section aria-labelledby="call-title" className="script" style={{ width: "100%", background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "11px", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "18px 28px", borderBottom: "1px solid #E5E7EB" }}>
              <div>
                <h2 id="call-title" style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Credit call – Felix Okoth Ochieng</h2>
                <div style={{ fontSize: "12px", color: "#6B7280", marginTop: "3px" }}>Call to 254700288057 · 03:12</div>
              </div>
              <a href="#/customer" style={{ height: "36px", padding: "0 14px", border: "1px solid #D1D5DB", borderRadius: "8px", fontSize: "12px", fontWeight: "600", color: "#374151", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Back to application</a>
            </div>
            <div style={{ flex: "1", minHeight: "0", display: "flex" }}>
              <aside aria-label="Customer information" style={{ width: "400px", flexShrink: "0", background: "#F9FAFB", borderRight: "1px solid #E5E7EB", padding: "18px 22px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px", overflowY: "auto" }}>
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
                        Felix Okoth Ochieng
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
                        34174499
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
                        254700288057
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
                        felixokoth848@gmail.com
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
              <div style={{ flex: "1", minWidth: "0", padding: "4px 28px 16px" }}>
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
                            <select onChange={v.f0} aria-label="When to call back" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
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
                            <select onChange={v.f1} aria-label="Preferred time" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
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
                        <input onChange={v.f8} type="text" defaultValue="34174499" placeholder="" aria-label="Answer" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF" }} />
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
                        <textarea onChange={v.f16} placeholder="Address" aria-label="Address" style={{ height: "54px", lineHeight: "1.5", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "8px 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", resize: "vertical" }} defaultValue="123 Homz" />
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
                          <select onChange={v.f2} aria-label="Answer" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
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
                          <select defaultValue="Self-employed / own business" onChange={v.f3} aria-label="Main source of income" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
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
                        <input onChange={v.f10} type="checkbox" aria-label="Asked" defaultChecked style={{ width: "16px", height: "16px", margin: "2px 0 0 0", flexShrink: "0", accentColor: "#4F46E5" }} />
                        <div style={{ minWidth: "0" }}>
                          <span>
                            Could you share the specific details of any recent transaction from the last week? A payment or purchase you made, with an approximate amount and to whom or where the payment was made.
                          </span>
                          <span style={{ display: "block", fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>For example, name of person, shop, business, or bill payment.</span>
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
                        <input onChange={v.f11} type="checkbox" aria-label="Asked" defaultChecked style={{ width: "16px", height: "16px", margin: "2px 0 0 0", flexShrink: "0", accentColor: "#4F46E5" }} />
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
                        <input onChange={v.f13} type="checkbox" aria-label="Asked" defaultChecked style={{ width: "16px", height: "16px", margin: "2px 0 0 0", flexShrink: "0", accentColor: "#4F46E5" }} />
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
                            <select defaultValue="Mon 9 Nov" onChange={v.f5} aria-label="Pick-up date" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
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
                            <select defaultValue="Morning" onChange={v.f6} aria-label="Pick-up time" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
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
                          <select onChange={v.f7} aria-label="Answer" style={{ height: "34px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "0 36px 0 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", appearance: "none", WebkitAppearance: "none" }}>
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
                        <textarea onChange={v.f18} aria-label="Answer" style={{ height: "64px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "7px", padding: "8px 10px", fontSize: "12px", fontFamily: "inherit", color: "#1F2937", background: "#FFFFFF", resize: "vertical" }} defaultValue="n/a" />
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
          {v.ppOpen && (
            <>
              <div onClick={v.closePP} style={{ position: "fixed", inset: "0", zIndex: "70", background: "rgba(17,24,39,.35)" }} />
              <aside role="dialog" aria-labelledby="pp-t" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "460px", zIndex: "71", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "20px 24px", borderBottom: "1px solid #E5E7EB" }}>
                  <div>
                    <h2 id="pp-t" style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Products and plans</h2>
                    <div style={{ fontSize: "12px", color: "#6B7280", marginTop: "3px" }}>Felix Okoth Ochieng · plans per device this customer is eligible for</div>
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
