// Generated from the design canvas board, then edited by hand.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { css } from './css';

export function DecisionListView({ v }: { v: Record<string, any> }) {
  return (
    <>
      <div className="dc-root" style={{ fontFamily: "'Manrope', sans-serif", color: "#1F2937", display: "flex" }}>
        <main style={{ flex: "1", minWidth: "0", background: "#FFFFFF", borderRadius: "11px", padding: "33px 39px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <h1 style={{ margin: "0", fontSize: "22px", fontWeight: "700", color: "#111827" }}>Decision</h1>
              <span style={{ width: "1px", height: "20px", background: "#E5E7EB" }} />
              <span style={{ fontSize: "13px", color: "#6B7280" }}>
                From prospect submission to approved decision · Last fetched{' '}
                <b style={{ color: "#374151" }}>54 seconds ago</b>
              </span>
            </div>
            <label style={{ position: "relative", display: "block", width: "360px" }}>
              <span style={{ position: "absolute", left: "10px", top: "10px" }}>
                <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
              </span>
              <input type="search" aria-label="Search applications" placeholder="Search name, ID, phone or APP reference" style={{ height: "36px", width: "100%", boxSizing: "border-box", border: "1px solid #D1D5DB", borderRadius: "8px", padding: "0 10px 0 32px", fontSize: "13px", fontFamily: "inherit" }} />
              <span style={{ display: "block", fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Searching and previewing never claim a case</span>
            </label>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px", background: "#FCFCFD" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280", width: "84px" }}>ASSIGNEE</span>
              <div role="group" aria-label="Owner" style={{ display: "inline-flex", gap: "4px", padding: "4px", background: "#F3F4F6", borderRadius: "10px" }}>
                <button aria-pressed={v.op_all} onClick={v.own_all} style={css(v.os_all)}>
                  All
                  <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>{v.oc_all}</span>
                </button>
                <button aria-pressed={v.op_mine} onClick={v.own_mine} style={css(v.os_mine)}>
                  Mine
                  <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>{v.oc_mine}</span>
                </button>
                <button aria-pressed={v.op_shared} onClick={v.own_shared} style={css(v.os_shared)}>
                  Open
                  <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>{v.oc_shared}</span>
                </button>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280", width: "84px" }}>SHOW</span>
              <div role="group" aria-label="Attention views" style={{ display: "inline-flex", gap: "6px", flexWrap: "wrap" }}>
                <button aria-pressed={v.ap_ready} onClick={v.tog_ready} style={css(v.as_ready)}>
                  <span style={css(v.ak_ready)}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  Ready now
                  <span style={{ fontSize: "11px", opacity: ".7" }}>{v.ac_ready}</span>
                </button>
                <button aria-pressed={v.ap_cb} onClick={v.tog_cb} style={css(v.as_cb)}>
                  <span style={css(v.ak_cb)}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  Callbacks due
                  <span style={{ fontSize: "11px", opacity: ".7" }}>{v.ac_cb}</span>
                </button>
                <button aria-pressed={v.ap_wait} onClick={v.tog_wait} style={css(v.as_wait)}>
                  <span style={css(v.ak_wait)}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  Waiting
                  <span style={{ fontSize: "11px", opacity: ".7" }}>{v.ac_wait}</span>
                </button>
                <button aria-pressed={v.ap_exc} onClick={v.tog_exc} style={css(v.as_exc)}>
                  <span style={css(v.ak_exc)}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  Exceptions
                  <span style={{ fontSize: "11px", opacity: ".7" }}>{v.ac_exc}</span>
                </button>
                <button aria-pressed={v.ap_closed} onClick={v.tog_closed} style={css(v.as_closed)}>
                  <span style={css(v.ak_closed)}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  Closed
                  <span style={{ fontSize: "11px", opacity: ".7" }}>{v.ac_closed}</span>
                </button>
              </div>
              <span style={{ fontSize: "11px", color: "#6B7280" }}>Turn views on or off to combine them</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <button onClick={v.togFilters} aria-expanded={v.fOpen} style={{ height: "34px", padding: "0 12px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", color: "#374151", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 5h18l-7 8v6l-4 2v-8z" />
                </svg>
                {v.fLabel}
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <span style={{ fontSize: "13px", color: "#374151" }}>
                <b>{v.shown}</b>
                {' '}cases · sorted by priority, ties by application ID
              </span>
            </div>
            <button onClick={v.openRules} style={{ height: "34px", padding: "0 12px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", color: "#374151", display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              Priority rules
            </button>
          </div>
          {v.fOpen && (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <button style={{ height: "34px", padding: "0 12px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", color: "#374151", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ color: "#6B7280" }}>Stage:</span>
                  <b style={{ fontWeight: "600", color: "#111827" }}>All</b>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <button style={{ height: "34px", padding: "0 12px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", color: "#374151", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ color: "#6B7280" }}>Assignee:</span>
                  <b style={{ fontWeight: "600", color: "#111827" }}>All</b>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <button style={{ height: "34px", padding: "0 12px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", color: "#374151", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ color: "#6B7280" }}>Channel:</span>
                  <b style={{ fontWeight: "600", color: "#111827" }}>All</b>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <button style={{ height: "34px", padding: "0 12px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", color: "#374151", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ color: "#6B7280" }}>Buy on:</span>
                  <b style={{ fontWeight: "600", color: "#111827" }}>All</b>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <button style={{ height: "34px", padding: "0 12px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", color: "#374151", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ color: "#6B7280" }}>Loan type:</span>
                  <b style={{ fontWeight: "600", color: "#111827" }}>All</b>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <button style={{ border: "none", background: "none", fontSize: "13px", fontWeight: "600", color: "#4F46E5", padding: "0 6px" }}>Clear filters</button>
              </div>
            </>
          )}
          <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", overflowX: "auto" }}>
            <table style={{ minWidth: "100%", borderCollapse: "collapse", fontSize: "12px", color: "#1F2937" }}>
              <thead>
                <tr>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Attention</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Customer name</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>ID number</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Phone number</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Time in queue</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Price plan</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Assignee</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Stage</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Next action</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Blocking reason</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Due</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Last call attempt</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Buy on</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Channel</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Application</th>
                  <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 12px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>
                    <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Preview</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr style={css(v.row0)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#B91C1C", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Overdue</span>
                      </span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Grace Wanjiru Mwangi</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">30218874</span>
                      <button className="ic" aria-label="Copy ID number" data-v="30218874" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254712604318</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254712604318" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>3h 05m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 2d 4h</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoStandard 35</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span>Teresia W.</span>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "6px", verticalAlign: "-1px" }}>
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 018 0v4" />
                      </svg>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span style={{ fontWeight: "700", color: "#4F46E5" }}>Screening call</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>Call back</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span style={{ color: "#B91C1C" }}>Customer asked for a callback</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span style={{ color: "#B91C1C", fontWeight: "700" }}>Overdue 1h 20m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Callback was 13:10</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span>Attempt 2 · Callback requested</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Asked for 13:10 today</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take0}>Shop</button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20418</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20418" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Grace Wanjiru Mwangi (does not claim)" onClick={v.prev0}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row1)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#B91C1C", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Overdue</span>
                      </span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Wilson Njoroge Kamau</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">28841207</span>
                      <button className="ic" aria-label="Copy ID number" data-v="28841207" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254722381904</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254722381904" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>2h 10m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 1d 6h</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoSaver</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span>Joseph M.</span>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "6px", verticalAlign: "-1px" }}>
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 018 0v4" />
                      </svg>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span style={{ fontWeight: "700", color: "#4F46E5" }}>Final decision</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>Make final decision</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span style={{ color: "#B91C1C", fontWeight: "700" }}>Overdue 25m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Target was 14:05</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span>Attempt 1 · Reached</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Call completed</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #93C5FD", color: "#1D4ED8", background: "#FFFFFF" }}>SECOND LOAN</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.take1}>Agent</button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20377</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20377" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Wilson Njoroge Kamau (does not claim)" onClick={v.prev1}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row2)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#B45309", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Callback due</span>
                      </span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Samson Achieng Odhiambo</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">33092615</span>
                      <button className="ic" aria-label="Copy ID number" data-v="33092615" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254700288057</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254700288057" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span style={{ fontWeight: "600", color: "#111827" }}>4h 30m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 1d 2h</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoStandard 25</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span style={{ fontWeight: "700", color: "#111827" }}>You</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span style={{ fontWeight: "700", color: "#4F46E5" }}>Screening call</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span style={{ fontWeight: "600", color: "#111827" }}>Call again</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span style={{ color: "#B91C1C" }}>Not reached · no answer</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span style={{ color: "#B45309", fontWeight: "700" }}>Due now</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Retry at 14:30</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span>Attempt 2 · No answer</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Next retry 14:30</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20431">Shop</a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20431</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20431" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Samson Achieng Odhiambo (does not claim)" onClick={v.prev2}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row3)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#3730A3", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Start scoring</span>
                      </span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Cosmas Kiprotich Rono</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">36650982</span>
                      <button className="ic" aria-label="Copy ID number" data-v="36650982" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254733519620</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254733519620" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span style={{ fontWeight: "600", color: "#111827" }}>1h 15m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 3d 1h</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoSaver</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span>Joseph M.</span>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "6px", verticalAlign: "-1px" }}>
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 018 0v4" />
                      </svg>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span style={{ fontWeight: "700", color: "#D97706" }}>Resubmission</span>
                      <div style={{ fontSize: "11px", color: "#15803D", marginTop: "3px", fontWeight: "600" }}>Corrected evidence committed</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span style={{ fontWeight: "600", color: "#111827" }}>Review resubmission</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span style={{ color: "#111827" }}>in 45m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>15:17</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20390">Online</a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20390</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20390" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Cosmas Kiprotich Rono (does not claim)" onClick={v.prev3}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row4)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#3730A3", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Start scoring</span>
                      </span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Weldon Mutua Kilonzo</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">37026717</span>
                      <button className="ic" aria-label="Copy ID number" data-v="37026717" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254711470263</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254711470263" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>50m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 2d 5h</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoStandard 35</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ color: "#9CA3AF" }}>Unassigned</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ fontWeight: "700", color: "#D97706" }}>Resubmission</span>
                      <div style={{ fontSize: "11px", color: "#15803D", marginTop: "3px", fontWeight: "600" }}>Corrected evidence committed</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>Claim and review resubmission</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ color: "#111827" }}>in 1h 30m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>16:02</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #93C5FD", color: "#1D4ED8", background: "#FFFFFF" }}>SECOND LOAN</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim0}>Agent</button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20455</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20455" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Weldon Mutua Kilonzo (does not claim)" onClick={v.prev4}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row5)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#3730A3", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Start scoring</span>
                      </span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Diana Muthoni Karanja</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">31525131</span>
                      <button className="ic" aria-label="Copy ID number" data-v="31525131" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254798106435</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254798106435" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span style={{ fontWeight: "600", color: "#111827" }}>40m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 1d 1h</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoStandard 25</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span style={{ fontWeight: "700", color: "#111827" }}>You</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span style={{ fontWeight: "700", color: "#4F46E5" }}>Final decision</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span style={{ fontWeight: "600", color: "#111827" }}>Make final decision</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span style={{ color: "#111827" }}>in 3h 30m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>18:02</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span>Attempt 1 · Reached</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Call completed</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #C4B5FD", color: "#6D28D9", background: "#FFFFFF" }}>CASH</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20470">Shop</a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20470</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20470" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Diana Muthoni Karanja (does not claim)" onClick={v.prev5}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row6)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#3730A3", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Start scoring</span>
                      </span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Alex Omondi Ouma</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">39562129</span>
                      <button className="ic" aria-label="Copy ID number" data-v="39562129" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254726915748</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254726915748" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>9h 12m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 9h 12m</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoSaver</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ color: "#9CA3AF" }}>Unassigned</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ fontWeight: "700", color: "#D97706" }}>New</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ fontWeight: "600", color: "#111827" }}>Claim and check KYC</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ color: "#111827" }}>in 2h</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>16:32</div>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <button className="rlb" onClick={v.claim1}>Shop</button>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20402</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20402" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Alex Omondi Ouma (does not claim)" onClick={v.prev6}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row7)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#3730A3", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Start scoring</span>
                      </span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Brian Otieno Wekesa</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">35571036</span>
                      <button className="ic" aria-label="Copy ID number" data-v="35571036" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254745302871</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254745302871" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ fontWeight: "600", color: "#111827" }}>5h 40m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 6h 02m</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoStandard 25</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ fontWeight: "700", color: "#111827" }}>You</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ fontWeight: "700", color: "#4F46E5" }}>KYC & scoring</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ fontWeight: "600", color: "#111827" }}>Complete scoring</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ color: "#111827" }}>in 2h 30m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>17:02</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20444">Agent</a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20444</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20444" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Brian Otieno Wekesa (does not claim)" onClick={v.prev7}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row8)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#3730A3", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Start scoring</span>
                      </span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Mercy Chebet Langat</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">34408819</span>
                      <button className="ic" aria-label="Copy ID number" data-v="34408819" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254707663192</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254707663192" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span style={{ fontWeight: "600", color: "#111827" }}>2h 00m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 2h 40m</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoLite</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span>Teresia W.</span>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "6px", verticalAlign: "-1px" }}>
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 018 0v4" />
                      </svg>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span style={{ fontWeight: "700", color: "#4F46E5" }}>KYC & scoring</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span style={{ fontWeight: "600", color: "#111827" }}>Complete scoring</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span style={{ color: "#111827" }}>in 3h</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>17:32</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #C4B5FD", color: "#6D28D9", background: "#FFFFFF" }}>CASH</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20461">Online</a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20461</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20461" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Mercy Chebet Langat (does not claim)" onClick={v.prev8}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row9)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#6B7280", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Waiting</span>
                      </span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Kevin Ouma Otieno</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">32970154</span>
                      <button className="ic" aria-label="Copy ID number" data-v="32970154" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254790528416</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254790528416" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span style={{ fontWeight: "600", color: "#111827" }}>6h 20m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 1d 8h</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoStandard 35</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span style={{ fontWeight: "700", color: "#111827" }}>You</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span style={{ fontWeight: "700", color: "#4F46E5" }}>Screening call</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span style={{ fontWeight: "600", color: "#111827" }}>Call again</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span style={{ color: "#B91C1C" }}>Not reached · phone off</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span style={{ color: "#6B7280" }}>Sat 09:00</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Next retry window</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span>Attempt 3 · Phone off</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Next retry Sat 09:00</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20412">Shop</a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20412</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20412" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Kevin Ouma Otieno (does not claim)" onClick={v.prev9}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row10)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#6B7280", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Waiting</span>
                      </span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Sylvia Kerubo Nyaboke</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">29983340</span>
                      <button className="ic" aria-label="Copy ID number" data-v="29983340" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254718233069</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254718233069" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span style={{ fontWeight: "600", color: "#111827" }}>1d 2h</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 4d 3h</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoSaver</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span>Joseph M.</span>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "6px", verticalAlign: "-1px" }}>
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 018 0v4" />
                      </svg>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span style={{ fontWeight: "700", color: "#D97706" }}>Resubmission</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Awaiting corrected evidence</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span style={{ fontWeight: "600", color: "#111827" }}>Wait for corrected evidence</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span style={{ color: "#B91C1C" }}>ID back unclear · sent to seller</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span style={{ color: "#6B7280" }}>Seller by 17:00</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Not actionable yet</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #93C5FD", color: "#1D4ED8", background: "#FFFFFF" }}>SECOND LOAN</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20398">Agent</a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20398</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20398" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Sylvia Kerubo Nyaboke (does not claim)" onClick={v.prev10}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row11)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#6D28D9", background: "#F5F3FF", border: "1px solid #DDD6FE", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Exception</span>
                      </span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Peter Njenga Mwangi</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">30772846</span>
                      <button className="ic" aria-label="Copy ID number" data-v="30772846" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254729840157</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254729840157" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span style={{ fontWeight: "600", color: "#111827" }}>2h 01m</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 2d 7h</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoStandard 25</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span style={{ fontWeight: "700", color: "#111827" }}>You</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span style={{ fontWeight: "700", color: "#4F46E5" }}>Final decision</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span style={{ fontWeight: "600", color: "#111827" }}>Recover or escalate</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span style={{ color: "#B91C1C" }}>M-PESA statement fetch failed</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span style={{ color: "#B91C1C", fontWeight: "700" }}>Overdue 2h</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Since 12:31</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span>Attempt 1 · Reached</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Call completed</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20385">Shop</a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20385</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20385" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Peter Njenga Mwangi (does not claim)" onClick={v.prev11}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row12)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#374151", background: "#F3F4F6", border: "1px solid #D1D5DB", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Closed</span>
                      </span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>Lucy Akinyi Otieno</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">33815570</span>
                      <button className="ic" aria-label="Copy ID number" data-v="33815570" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254701377624</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254701377624" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 3d 2h</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoStandard 25</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span style={{ fontWeight: "700", color: "#111827" }}>You</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span style={{ fontWeight: "700", color: "#15803D" }}>Approved</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span style={{ fontWeight: "600", color: "#111827" }}>View outcome</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span style={{ color: "#6B7280" }}>Closed</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Activated Thu 10 Dec</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span>Attempt 1 · Reached</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Call completed</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20350">Agent</a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20350</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20350" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview Lucy Akinyi Otieno (does not claim)" onClick={v.prev12}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr style={css(v.row13)}>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#374151", background: "#F3F4F6", border: "1px solid #D1D5DB", borderRadius: "6px", padding: "3px 7px", cursor: "pointer" }}>Closed</span>
                      </span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span style={{ fontWeight: "700", color: "#111827", textDecoration: "underline", textDecorationColor: "#C7D2FE", textUnderlineOffset: "3px" }}>John Mwangi Kariuki</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">31140928</span>
                      <button className="ic" aria-label="Copy ID number" data-v="31140928" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy ID</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">254768941305</span>
                      <button className="ic" aria-label="Copy phone number" data-v="254768941305" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy phone</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Case age 2d 1h</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span style={{ fontWeight: "600", color: "#111827" }}>MoStandard 35</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span>Joseph M.</span>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "6px", verticalAlign: "-1px" }}>
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 018 0v4" />
                      </svg>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span style={{ fontWeight: "700", color: "#6B7280" }}>Declined</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span style={{ fontWeight: "600", color: "#111827" }}>View outcome</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span style={{ color: "#9CA3AF" }}>–</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span style={{ color: "#6B7280" }}>Closed</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Rejected Thu 10 Dec</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span>Attempt 2 · Reached</span>
                      <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Call completed</div>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">
                      <span style={{ display: "inline-block", fontSize: "11px", fontWeight: "700", borderRadius: "6px", padding: "4px 8px", border: "1px solid #C4B5FD", color: "#6D28D9", background: "#FFFFFF" }}>CASH</span>
                    </a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <a className="rl" href="#/customer/APP-20366">Shop</a>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                    <span className="cp">
                      <span className="v">APP-20366</span>
                      <button className="ic" aria-label="Copy application reference" data-v="APP-20366" onClick={v.copy}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="9" y="9" width="11" height="11" rx="2" />
                          <path d="M5 15V5a2 2 0 012-2h10" />
                        </svg>
                      </button>
                      <span className="tip" role="tooltip">Copy reference</span>
                    </span>
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                    <button className="pv" aria-label="Preview John Mwangi Kariuki (does not claim)" onClick={v.prev13}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {v.showClaim0 && (
            <>
              <div style={{ position: "fixed", inset: "0", zIndex: "60", background: "rgba(17, 24, 39, .55)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
                <section role="dialog" aria-modal="true" aria-labelledby="claim-t0" style={{ width: "100%", maxWidth: "480px", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 48px rgba(17,24,39,.25)", padding: "24px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                    <div>
                      <h2 id="claim-t0" style={{ margin: "0", fontSize: "20px", fontWeight: "700", color: "#111827" }}>Review resubmission?</h2>
                      <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#6B7280" }}>
                        You'll own this application until it is decided. Nobody else can work on it while it's yours.
                      </p>
                    </div>
                    <button aria-label="Close" onClick={v.closeClaim} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px" }}>
                    <div>
                      <div style={{ fontSize: "15px", fontWeight: "700", color: "#111827" }}>Weldon Mutua Kilonzo</div>
                      <div style={{ fontSize: "13px", color: "#6B7280", marginTop: "2px" }}>ID 37026717 · APP-20455</div>
                    </div>
                    <span style={{ fontSize: "13px", fontWeight: "600", color: "#4B5563" }}>SECOND LOAN</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                    <button onClick={v.closeClaim} style={{ height: "42px", padding: "0 20px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>Cancel</button>
                    <a href="#/customer/APP-20455" style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Claim and start</a>
                  </div>
                </section>
              </div>
            </>
          )}
          {v.showClaim1 && (
            <>
              <div style={{ position: "fixed", inset: "0", zIndex: "60", background: "rgba(17, 24, 39, .55)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
                <section role="dialog" aria-modal="true" aria-labelledby="claim-t1" style={{ width: "100%", maxWidth: "480px", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 48px rgba(17,24,39,.25)", padding: "24px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                    <div>
                      <h2 id="claim-t1" style={{ margin: "0", fontSize: "20px", fontWeight: "700", color: "#111827" }}>Start scoring?</h2>
                      <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#6B7280" }}>
                        You'll own this application until it is decided. Nobody else can work on it while it's yours.
                      </p>
                    </div>
                    <button aria-label="Close" onClick={v.closeClaim} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px" }}>
                    <div>
                      <div style={{ fontSize: "15px", fontWeight: "700", color: "#111827" }}>Alex Omondi Ouma</div>
                      <div style={{ fontSize: "13px", color: "#6B7280", marginTop: "2px" }}>ID 39562129 · APP-20402</div>
                    </div>
                    <span style={{ fontSize: "13px", fontWeight: "600", color: "#4B5563" }}>FIRST LOAN</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                    <button onClick={v.closeClaim} style={{ height: "42px", padding: "0 20px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>Cancel</button>
                    <a href="#/customer/APP-20402" style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Claim and start</a>
                  </div>
                </section>
              </div>
            </>
          )}
          {v.showTake0 && (
            <>
              <div style={{ position: "fixed", inset: "0", zIndex: "60", background: "rgba(17, 24, 39, .55)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
                <section role="dialog" aria-modal="true" aria-labelledby="take-t0" style={{ width: "100%", maxWidth: "480px", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 48px rgba(17,24,39,.25)", padding: "24px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                    <div>
                      <h2 id="take-t0" style={{ margin: "0", fontSize: "20px", fontWeight: "700", color: "#111827" }}>Take over overdue application?</h2>
                      <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#6B7280" }}>
                        This application is owned by Teresia W. and is{' '}
                        <b style={{ color: "#B91C1C" }}>overdue 1h 20m</b>
                        . If you take it over, you become the owner and Teresia W. can no longer work on it. Teresia W. will be notified.
                      </p>
                    </div>
                    <button aria-label="Close" onClick={v.closeTake} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px" }}>
                    <div>
                      <div style={{ fontSize: "15px", fontWeight: "700", color: "#111827" }}>Grace Wanjiru Mwangi</div>
                      <div style={{ fontSize: "13px", color: "#6B7280", marginTop: "2px" }}>ID 30218874 · APP-20418 · Screening call</div>
                    </div>
                    <span style={{ fontSize: "13px", fontWeight: "600", color: "#4B5563" }}>FIRST LOAN</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                    <button onClick={v.closeTake} style={{ height: "42px", padding: "0 20px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>Cancel</button>
                    <a href="#/customer/APP-20418" style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Take over and open</a>
                  </div>
                </section>
              </div>
            </>
          )}
          {v.showTake1 && (
            <>
              <div style={{ position: "fixed", inset: "0", zIndex: "60", background: "rgba(17, 24, 39, .55)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
                <section role="dialog" aria-modal="true" aria-labelledby="take-t1" style={{ width: "100%", maxWidth: "480px", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 48px rgba(17,24,39,.25)", padding: "24px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                    <div>
                      <h2 id="take-t1" style={{ margin: "0", fontSize: "20px", fontWeight: "700", color: "#111827" }}>Take over overdue application?</h2>
                      <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#6B7280" }}>
                        This application is owned by Joseph M. and is{' '}
                        <b style={{ color: "#B91C1C" }}>overdue 25m</b>
                        . If you take it over, you become the owner and Joseph M. can no longer work on it. Joseph M. will be notified.
                      </p>
                    </div>
                    <button aria-label="Close" onClick={v.closeTake} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "14px 16px" }}>
                    <div>
                      <div style={{ fontSize: "15px", fontWeight: "700", color: "#111827" }}>Wilson Njoroge Kamau</div>
                      <div style={{ fontSize: "13px", color: "#6B7280", marginTop: "2px" }}>ID 28841207 · APP-20377 · Final decision</div>
                    </div>
                    <span style={{ fontSize: "13px", fontWeight: "600", color: "#4B5563" }}>SECOND LOAN</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                    <button onClick={v.closeTake} style={{ height: "42px", padding: "0 20px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>Cancel</button>
                    <a href="#/customer/APP-20377" style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Take over and open</a>
                  </div>
                </section>
              </div>
            </>
          )}
          {v.showPrev0 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t0" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t0" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Grace Wanjiru Mwangi</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 30218874 · APP-20418</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Teresia W.</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Screening call</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Call back</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Customer asked for a callback</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Overdue 1h 20m · Callback was 13:10</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>3h 05m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>2d 4h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Attempt 2 · Callback requested · Asked for 13:10 today</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>FIRST LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "13px", color: "#6B7280" }}>Owned by Teresia W. · overdue</span>
                  <button onClick={v.take0} style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center", cursor: "pointer" }}>Take over</button>
                </div>
              </aside>
            </>
          )}
          {v.showPrev1 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t1" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t1" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Wilson Njoroge Kamau</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 28841207 · APP-20377</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Joseph M.</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Final decision</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Make final decision</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Overdue 25m · Target was 14:05</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>2h 10m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>1d 6h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Attempt 1 · Reached · Call completed</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>SECOND LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "13px", color: "#6B7280" }}>Owned by Joseph M. · overdue</span>
                  <button onClick={v.take1} style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center", cursor: "pointer" }}>Take over</button>
                </div>
              </aside>
            </>
          )}
          {v.showPrev2 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t2" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t2" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Samson Achieng Odhiambo</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 33092615 · APP-20431</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>You</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Screening call</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Call again</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Not reached · no answer</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Due now · Retry at 14:30</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>4h 30m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>1d 2h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Attempt 2 · No answer · Next retry 14:30</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>FIRST LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <a href="#/customer/APP-20431" style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Start the callback</a>
                </div>
              </aside>
            </>
          )}
          {v.showPrev3 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t3" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t3" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Cosmas Kiprotich Rono</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 36650982 · APP-20390</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Joseph M.</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Resubmission · corrected evidence committed</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Review resubmission</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>in 45m · 15:17</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>1h 15m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>3d 1h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>FIRST LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "13px", color: "#6B7280" }}>Assigned to Joseph M.</span>
                  <a href="#/customer/APP-20390" style={{ height: "42px", padding: "0 20px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "#374151", cursor: "pointer", display: "inline-flex", alignItems: "center", textDecoration: "none" }}>Open customer</a>
                </div>
              </aside>
            </>
          )}
          {v.showPrev4 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t4" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t4" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Weldon Mutua Kilonzo</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 37026717 · APP-20455</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Unassigned</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Resubmission · corrected evidence committed</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Claim and review resubmission</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>in 1h 30m · 16:02</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>50m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>2d 5h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>SECOND LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <button onClick={v.claim0} style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center", cursor: "pointer" }}>Claim and start</button>
                </div>
              </aside>
            </>
          )}
          {v.showPrev5 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t5" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t5" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Diana Muthoni Karanja</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 31525131 · APP-20470</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>You</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Final decision</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Make final decision</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>in 3h 30m · 18:02</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>40m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>1d 1h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Attempt 1 · Reached · Call completed</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>CASH</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <a href="#/customer/APP-20470" style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Open application</a>
                </div>
              </aside>
            </>
          )}
          {v.showPrev6 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t6" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t6" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Alex Omondi Ouma</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 39562129 · APP-20402</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Unassigned</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>New</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Claim and check KYC</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>in 2h · 16:32</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>9h 12m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>9h 12m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>FIRST LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <button onClick={v.claim1} style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center", cursor: "pointer" }}>Claim and start</button>
                </div>
              </aside>
            </>
          )}
          {v.showPrev7 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t7" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t7" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Brian Otieno Wekesa</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 35571036 · APP-20444</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>You</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>KYC & scoring</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Complete scoring</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>in 2h 30m · 17:02</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>5h 40m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>6h 02m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>FIRST LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <a href="#/customer/APP-20444" style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Open application</a>
                </div>
              </aside>
            </>
          )}
          {v.showPrev8 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t8" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t8" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Mercy Chebet Langat</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 34408819 · APP-20461</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Teresia W.</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>KYC & scoring</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Complete scoring</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>in 3h · 17:32</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>2h 00m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>2h 40m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>CASH</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "13px", color: "#6B7280" }}>Assigned to Teresia W.</span>
                  <a href="#/customer/APP-20461" style={{ height: "42px", padding: "0 20px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "#374151", cursor: "pointer", display: "inline-flex", alignItems: "center", textDecoration: "none" }}>Open customer</a>
                </div>
              </aside>
            </>
          )}
          {v.showPrev9 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t9" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t9" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Kevin Ouma Otieno</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 32970154 · APP-20412</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>You</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Screening call</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Call again</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Not reached · phone off</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Sat 09:00 · Next retry window</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>6h 20m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>1d 8h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Attempt 3 · Phone off · Next retry Sat 09:00</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>FIRST LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <a href="#/customer/APP-20412" style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Open application</a>
                </div>
              </aside>
            </>
          )}
          {v.showPrev10 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t10" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t10" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Sylvia Kerubo Nyaboke</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 29983340 · APP-20398</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Joseph M.</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Resubmission · awaiting corrected evidence</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Wait for corrected evidence</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>ID back unclear · sent to seller</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Seller by 17:00 · Not actionable yet</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>1d 2h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>4d 3h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>SECOND LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "13px", color: "#6B7280" }}>Assigned to Joseph M.</span>
                  <a href="#/customer/APP-20398" style={{ height: "42px", padding: "0 20px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "#374151", cursor: "pointer", display: "inline-flex", alignItems: "center", textDecoration: "none" }}>Open customer</a>
                </div>
              </aside>
            </>
          )}
          {v.showPrev11 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t11" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t11" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Peter Njenga Mwangi</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 30772846 · APP-20385</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>You</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Final decision</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Recover or escalate</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>M-PESA statement fetch failed</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Overdue 2h · Since 12:31</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>2h 01m</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>2d 7h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Attempt 1 · Reached · Call completed</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>FIRST LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <a href="#/customer/APP-20385" style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Open application</a>
                </div>
              </aside>
            </>
          )}
          {v.showPrev12 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t12" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t12" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Lucy Akinyi Otieno</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 33815570 · APP-20350</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>You</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Approved</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>View outcome</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Closed · Activated Thu 10 Dec</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>3d 2h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Attempt 1 · Reached · Call completed</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>FIRST LOAN</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <a href="#/customer/APP-20350" style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Open application</a>
                </div>
              </aside>
            </>
          )}
          {v.showPrev13 && (
            <>
              <div onClick={v.closePrev} style={{ position: "fixed", inset: "0", zIndex: "54", background: "rgba(17,24,39,.25)" }} />
              <aside role="dialog" aria-labelledby="pv-t13" style={{ position: "fixed", top: "0", right: "0", bottom: "0", width: "420px", zIndex: "55", background: "#FFFFFF", boxShadow: "-16px 0 40px rgba(17,24,39,.18)", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", color: "#6B7280" }}>PREVIEW · READ-ONLY</span>
                    <h2 id="pv-t13" style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: "700", color: "#111827" }}>John Mwangi Kariuki</h2>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>ID 31140928 · APP-20366</div>
                  </div>
                  <button aria-label="Close preview" onClick={v.closePrev} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#4B5563" }}>Previewing doesn't claim this case. The owner and queue stay the same.</div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Assignee</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Joseph M.</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Stage</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Declined</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Next action</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>View outcome</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Blocking reason</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Due</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Closed · Rejected Thu 10 Dec</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Wait age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>–</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Case age</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>2d 1h</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Last call attempt</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>Attempt 2 · Reached · Call completed</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                    <span style={{ color: "#6B7280" }}>Buy on</span>
                    <span style={{ color: "#111827", fontWeight: "600", textAlign: "right" }}>CASH</span>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "13px", color: "#6B7280" }}>Assigned to Joseph M.</span>
                  <a href="#/customer/APP-20366" style={{ height: "42px", padding: "0 20px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "#374151", cursor: "pointer", display: "inline-flex", alignItems: "center", textDecoration: "none" }}>Open customer</a>
                </div>
              </aside>
            </>
          )}
          {v.showRules && (
            <>
              <div style={{ position: "fixed", inset: "0", zIndex: "60", background: "rgba(17, 24, 39, .55)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
                <section role="dialog" aria-modal="true" aria-labelledby="rules-t" style={{ width: "100%", maxWidth: "560px", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 48px rgba(17,24,39,.25)", padding: "24px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                    <div>
                      <h2 id="rules-t" style={{ margin: "0", fontSize: "20px", fontWeight: "700", color: "#111827" }}>Priority rules</h2>
                      <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#6B7280" }}>
                        The list is ordered by these rules, top to bottom. Cases that can't be worked yet go last.
                      </p>
                    </div>
                    <button aria-label="Close" onClick={v.closeRules} style={{ border: "none", background: "none", padding: "4px", color: "#6B7280", display: "flex" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </div>
                  <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <li style={{ display: "flex", alignItems: "center", gap: "12px", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                      <span aria-label="Drag to reorder" style={{ cursor: "grab", display: "flex" }}>
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#9CA3AF">
                          <circle cx="9" cy="6" r="1.6" />
                          <circle cx="15" cy="6" r="1.6" />
                          <circle cx="9" cy="12" r="1.6" />
                          <circle cx="15" cy="12" r="1.6" />
                          <circle cx="9" cy="18" r="1.6" />
                          <circle cx="15" cy="18" r="1.6" />
                        </svg>
                      </span>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#9CA3AF", width: "14px" }}>1</span>
                      <span style={{ flex: "1" }}>
                        <span style={{ fontSize: "14px", fontWeight: "700", color: "#111827" }}>Overdue actions</span>
                        <span style={{ display: "block", fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Any next action past its due time</span>
                      </span>
                      <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#374151" }}>
                        <input type="checkbox" defaultChecked style={{ position: "absolute", opacity: "0", width: "1px", height: "1px" }} />
                        <span aria-hidden="true" style={{ width: "34px", height: "20px", borderRadius: "10px", background: "#4F46E5", position: "relative", display: "inline-block", flexShrink: "0" }}>
                          <span style={{ position: "absolute", top: "2px", left: "16px", width: "16px", height: "16px", borderRadius: "8px", background: "#FFFFFF" }} />
                        </span>
                        On
                      </label>
                    </li>
                    <li style={{ display: "flex", alignItems: "center", gap: "12px", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                      <span aria-label="Drag to reorder" style={{ cursor: "grab", display: "flex" }}>
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#9CA3AF">
                          <circle cx="9" cy="6" r="1.6" />
                          <circle cx="15" cy="6" r="1.6" />
                          <circle cx="9" cy="12" r="1.6" />
                          <circle cx="15" cy="12" r="1.6" />
                          <circle cx="9" cy="18" r="1.6" />
                          <circle cx="15" cy="18" r="1.6" />
                        </svg>
                      </span>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#9CA3AF", width: "14px" }}>2</span>
                      <span style={{ flex: "1" }}>
                        <span style={{ fontSize: "14px", fontWeight: "700", color: "#111827" }}>Callbacks due</span>
                        <span style={{ display: "block", fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Callback or retry time has been reached</span>
                      </span>
                      <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#374151" }}>
                        <input type="checkbox" defaultChecked style={{ position: "absolute", opacity: "0", width: "1px", height: "1px" }} />
                        <span aria-hidden="true" style={{ width: "34px", height: "20px", borderRadius: "10px", background: "#4F46E5", position: "relative", display: "inline-block", flexShrink: "0" }}>
                          <span style={{ position: "absolute", top: "2px", left: "16px", width: "16px", height: "16px", borderRadius: "8px", background: "#FFFFFF" }} />
                        </span>
                        On
                      </label>
                    </li>
                    <li style={{ display: "flex", alignItems: "center", gap: "12px", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                      <span aria-label="Drag to reorder" style={{ cursor: "grab", display: "flex" }}>
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#9CA3AF">
                          <circle cx="9" cy="6" r="1.6" />
                          <circle cx="15" cy="6" r="1.6" />
                          <circle cx="9" cy="12" r="1.6" />
                          <circle cx="15" cy="12" r="1.6" />
                          <circle cx="9" cy="18" r="1.6" />
                          <circle cx="15" cy="18" r="1.6" />
                        </svg>
                      </span>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#9CA3AF", width: "14px" }}>3</span>
                      <span style={{ flex: "1" }}>
                        <span style={{ fontSize: "14px", fontWeight: "700", color: "#111827" }}>Ready corrections</span>
                        <span style={{ display: "block", fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Resubmission with corrected evidence committed</span>
                      </span>
                      <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#374151" }}>
                        <input type="checkbox" defaultChecked style={{ position: "absolute", opacity: "0", width: "1px", height: "1px" }} />
                        <span aria-hidden="true" style={{ width: "34px", height: "20px", borderRadius: "10px", background: "#4F46E5", position: "relative", display: "inline-block", flexShrink: "0" }}>
                          <span style={{ position: "absolute", top: "2px", left: "16px", width: "16px", height: "16px", borderRadius: "8px", background: "#FFFFFF" }} />
                        </span>
                        On
                      </label>
                    </li>
                    <li style={{ display: "flex", alignItems: "center", gap: "12px", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "12px 14px" }}>
                      <span aria-label="Drag to reorder" style={{ cursor: "grab", display: "flex" }}>
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#9CA3AF">
                          <circle cx="9" cy="6" r="1.6" />
                          <circle cx="15" cy="6" r="1.6" />
                          <circle cx="9" cy="12" r="1.6" />
                          <circle cx="15" cy="12" r="1.6" />
                          <circle cx="9" cy="18" r="1.6" />
                          <circle cx="15" cy="18" r="1.6" />
                        </svg>
                      </span>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#9CA3AF", width: "14px" }}>4</span>
                      <span style={{ flex: "1" }}>
                        <span style={{ fontSize: "14px", fontWeight: "700", color: "#111827" }}>Oldest actionable case</span>
                        <span style={{ display: "block", fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Longest case age among cases that can be worked now</span>
                      </span>
                      <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#374151" }}>
                        <input type="checkbox" defaultChecked style={{ position: "absolute", opacity: "0", width: "1px", height: "1px" }} />
                        <span aria-hidden="true" style={{ width: "34px", height: "20px", borderRadius: "10px", background: "#4F46E5", position: "relative", display: "inline-block", flexShrink: "0" }}>
                          <span style={{ position: "absolute", top: "2px", left: "16px", width: "16px", height: "16px", borderRadius: "8px", background: "#FFFFFF" }} />
                        </span>
                        On
                      </label>
                    </li>
                    <li style={{ display: "flex", alignItems: "center", gap: "12px", border: "1px dashed #E5E7EB", borderRadius: "10px", padding: "12px 14px", background: "#F9FAFB" }}>
                      <span style={{ width: "14px" }} />
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#9CA3AF", width: "14px" }}>·</span>
                      <span style={{ flex: "1" }}>
                        <span style={{ fontSize: "14px", fontWeight: "700", color: "#374151" }}>Tiebreaker: application ID</span>
                        <span style={{ display: "block", fontSize: "11px", color: "#6B7280", marginTop: "3px" }}>Lowest ID first, so the order never jumps around. Always on.</span>
                      </span>
                    </li>
                  </ol>
                  <p style={{ margin: "0", fontSize: "11px", color: "#6B7280" }}>Only credit leads can change the rules. Changes apply to everyone's list.</p>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                    <button onClick={v.closeRules} style={{ height: "42px", padding: "0 20px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "#374151", cursor: "pointer" }}>Cancel</button>
                    <button onClick={v.closeRules} style={{ height: "42px", padding: "0 20px", border: "none", background: "#4F46E5", borderRadius: "8px", fontSize: "14px", fontWeight: "700", color: "#FFFFFF", textDecoration: "none", display: "inline-flex", alignItems: "center", cursor: "pointer" }}>Save rules</button>
                  </div>
                </section>
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}
