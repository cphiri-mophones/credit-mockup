// Generated from the design canvas board, then edited by hand.
/* eslint-disable @typescript-eslint/no-explicit-any */

export function ActivationListView({ v }: { v: Record<string, any> }) {
  return (
    <>
      <div className="dc-root" style={{ fontFamily: "'Manrope', sans-serif", color: "#1F2937", display: "flex" }}>
        <main style={{ flex: "1", minWidth: "0", background: "#FFFFFF", borderRadius: "11px", padding: "33px 39px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <h1 style={{ margin: "0", fontSize: "22px", fontWeight: "700", color: "#111827" }}>Activation</h1>
              <span style={{ width: "1px", height: "20px", background: "#E5E7EB" }} />
              <span style={{ fontSize: "13px", color: "#6B7280" }}>
                Last fetched{' '}
                <b style={{ color: "#374151" }}>54 seconds ago</b>
              </span>
              <button aria-label="Refresh" style={{ border: "none", background: "none", padding: "2px", color: "#DC2626", display: "flex" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M20 11a8 8 0 00-14.9-3M4 13a8 8 0 0014.9 3" />
                  <path d="M5 3v5h5M19 21v-5h-5" />
                </svg>
              </button>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button style={{ height: "36px", padding: "0 14px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", color: "#374151", display: "flex", alignItems: "center", gap: "8px" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
                Pick a date
              </button>
              <button style={{ height: "36px", padding: "0 14px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", color: "#374151", display: "flex", alignItems: "center", gap: "8px" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                  <path d="M3 4h18l-7 8v7l-4 2v-9z" />
                </svg>
                Filters
              </button>
            </div>
          </div>
          <div role="status" style={{ display: "flex", alignItems: "center", gap: "10px", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "10px", padding: "12px 16px", fontSize: "13px", color: "#15803D" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12l5 5L20 7" />
            </svg>
            <span>
              <b>Felix Okoth Ochieng</b>
              {' '}is approved and now in Activation · Ready for delivery. Highlighted below.
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            {v.tabAll && (
              <>
                <div role="group" aria-label="Views" style={{ display: "inline-flex", gap: "4px", padding: "4px", background: "#F3F4F6", borderRadius: "10px" }}>
                  <button aria-pressed="true" onClick={v.showAll} style={{ height: "34px", padding: "0 14px", border: "1px solid #E5E7EB", background: "#FFFFFF", borderRadius: "7px", fontSize: "13px", fontWeight: "700", color: "#111827", boxShadow: "0 1px 2px rgba(0,0,0,.05)" }}>
                    All
                    <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>11</span>
                  </button>
                  <button aria-pressed="false" onClick={v.showOfd} style={{ height: "34px", padding: "0 14px", border: "none", background: "none", borderRadius: "7px", fontSize: "13px", fontWeight: "600", color: "#4B5563" }}>
                    Out for delivery
                    <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>8</span>
                  </button>
                  <button aria-pressed="false" onClick={v.showAct} style={{ height: "34px", padding: "0 14px", border: "none", background: "none", borderRadius: "7px", fontSize: "13px", fontWeight: "600", color: "#4B5563" }}>
                    Activation
                    <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>3</span>
                  </button>
                </div>
              </>
            )}
            {v.tabOfd && (
              <>
                <div role="group" aria-label="Views" style={{ display: "inline-flex", gap: "4px", padding: "4px", background: "#F3F4F6", borderRadius: "10px" }}>
                  <button aria-pressed="false" onClick={v.showAll} style={{ height: "34px", padding: "0 14px", border: "none", background: "none", borderRadius: "7px", fontSize: "13px", fontWeight: "600", color: "#4B5563" }}>
                    All
                    <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>11</span>
                  </button>
                  <button aria-pressed="true" onClick={v.showOfd} style={{ height: "34px", padding: "0 14px", border: "1px solid #E5E7EB", background: "#FFFFFF", borderRadius: "7px", fontSize: "13px", fontWeight: "700", color: "#111827", boxShadow: "0 1px 2px rgba(0,0,0,.05)" }}>
                    Out for delivery
                    <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>8</span>
                  </button>
                  <button aria-pressed="false" onClick={v.showAct} style={{ height: "34px", padding: "0 14px", border: "none", background: "none", borderRadius: "7px", fontSize: "13px", fontWeight: "600", color: "#4B5563" }}>
                    Activation
                    <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>3</span>
                  </button>
                </div>
              </>
            )}
            {v.tabAct && (
              <>
                <div role="group" aria-label="Views" style={{ display: "inline-flex", gap: "4px", padding: "4px", background: "#F3F4F6", borderRadius: "10px" }}>
                  <button aria-pressed="false" onClick={v.showAll} style={{ height: "34px", padding: "0 14px", border: "none", background: "none", borderRadius: "7px", fontSize: "13px", fontWeight: "600", color: "#4B5563" }}>
                    All
                    <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>11</span>
                  </button>
                  <button aria-pressed="false" onClick={v.showOfd} style={{ height: "34px", padding: "0 14px", border: "none", background: "none", borderRadius: "7px", fontSize: "13px", fontWeight: "600", color: "#4B5563" }}>
                    Out for delivery
                    <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>8</span>
                  </button>
                  <button aria-pressed="true" onClick={v.showAct} style={{ height: "34px", padding: "0 14px", border: "1px solid #E5E7EB", background: "#FFFFFF", borderRadius: "7px", fontSize: "13px", fontWeight: "700", color: "#111827", boxShadow: "0 1px 2px rgba(0,0,0,.05)" }}>
                    Activation
                    <span style={{ marginLeft: "6px", fontSize: "11px", color: "#9CA3AF" }}>3</span>
                  </button>
                </div>
              </>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <button style={{ height: "34px", padding: "0 12px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", color: "#374151", display: "flex", alignItems: "center", gap: "8px" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M12 4v16" />
                </svg>
                Columns
              </button>
            </div>
          </div>
          {v.tabAll && (
            <>
              <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", overflowX: "auto" }}>
                <table style={{ minWidth: "100%", borderCollapse: "collapse", fontSize: "12px", color: "#1F2937" }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Phase</th>
                      <th scope="col" aria-sort="descending" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", color: "#111827" }}>
                          Time in queue
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M12 5v14M6 13l6 6 6-6" />
                          </svg>
                        </span>
                      </th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Status</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Customer name</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Customer ID</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Buy on</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Price plan</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Phone number</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Seller</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Channel type</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Call status</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>FPM</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Agents involved</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Credit status</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Ready for decision</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Assignee</th>
                      <th style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>
                        <span style={{ position: "absolute", left: "-9999px" }}>Open</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ background: "#EEF2FF" }} aria-current="true">
                      <td style={{ boxShadow: "inset 3px 0 0 #4F46E5", padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">Just now</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">Ready for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ fontWeight: "600" }}>Felix Okoth Ochieng</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">34174499</span>
                          <button className="ic" aria-label="Copy ID" data-v="34174499" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">MOSTANDARD25</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254712604318</span>
                          <button className="ic" aria-label="Copy phone" data-v="254712604318" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">412_Mary</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">Agent</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>OK REACHED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#10B981", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>LV</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Y</span>
                            You
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/act">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Needs activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">8h 32m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Ready for activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ fontWeight: "600" }}>Alex Omondi Ouma</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">39274461</span>
                          <button className="ic" aria-label="Copy ID" data-v="39274461" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">MOSAVER 6M</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254750298754</span>
                          <button className="ic" aria-label="Copy phone" data-v="254750298754" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">833_Syrine</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">Shop</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#92400E", background: "#FEF3C7" }}>PENDING</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ color: "#6B7280" }}>No</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ color: "#9CA3AF" }}>Unassigned</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/39274461">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">8h 27m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">With rider for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ fontWeight: "600" }}>Sylvia Kerubo Nyaboke</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">22456213</span>
                          <button className="ic" aria-label="Copy ID" data-v="22456213" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">MOSTANDARD35</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254725846520</span>
                          <button className="ic" aria-label="Copy phone" data-v="254725846520" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">519_John</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">Referral</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#4B5563", background: "#F3F4F6" }}>REACHED, NOT READY FOR CALL NOW</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            Joseph M.
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/22456213">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">5h 30m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">With rider for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ fontWeight: "600" }}>Samson Achieng Odhiambo</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">37841570</span>
                          <button className="ic" aria-label="Copy ID" data-v="37841570" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254767390467</span>
                          <button className="ic" aria-label="Copy phone" data-v="254767390467" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">519_John</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">Referral</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>OK REACHED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ color: "#6B7280" }}>No</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Y</span>
                            You
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/37841570">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Needs activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">5h 20m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Ready for activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ fontWeight: "600" }}>Wilson Njoroge Kamau</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">39648195</span>
                          <button className="ic" aria-label="Copy ID" data-v="39648195" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">MOSTANDARD35</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254770825377</span>
                          <button className="ic" aria-label="Copy phone" data-v="254770825377" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">225_Terry</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">Agent</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#4B5563", background: "#F3F4F6" }}>REACHED, NOT READY FOR CALL NOW</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#10B981", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>LV</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            Joseph M.
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/39648195">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">4h 39m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">Ready for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ fontWeight: "600" }}>Diana Muthoni Karanja</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">31525131</span>
                          <button className="ic" aria-label="Copy ID" data-v="31525131" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #D8B4FE", color: "#7E22CE", background: "#FFFFFF" }}>CASH</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">MOSTANDARD25</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254770241505</span>
                          <button className="ic" aria-label="Copy phone" data-v="254770241505" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">412_Mary</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">Agent</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>OK REACHED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#10B981", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>LV</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Y</span>
                            You
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/31525131">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">3h 32m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">Ready for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ fontWeight: "600" }}>Weldon Mutua Kilonzo</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">21999883</span>
                          <button className="ic" aria-label="Copy ID" data-v="21999883" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #D8B4FE", color: "#7E22CE", background: "#FFFFFF" }}>CASH</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">MOSTANDARD25</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254793082061</span>
                          <button className="ic" aria-label="Copy phone" data-v="254793082061" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">412_Mary</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">Agent</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#92400E", background: "#FEF3C7" }}>PENDING</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ color: "#9CA3AF" }}>Unassigned</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/21999883">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">3h 24m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">With rider for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ fontWeight: "600" }}>Cosmas Kiprotich Rono</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">39515263</span>
                          <button className="ic" aria-label="Copy ID" data-v="39515263" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #93C5FD", color: "#1D4ED8", background: "#FFFFFF" }}>SECOND LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">MOSTANDARD35</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254786665755</span>
                          <button className="ic" aria-label="Copy phone" data-v="254786665755" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">657_Peter</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">Online</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#4B5563", background: "#F3F4F6" }}>REACHED, NOT READY FOR CALL NOW</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ color: "#6B7280" }}>No</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            Joseph M.
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/39515263">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">3h 6m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">With rider for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ fontWeight: "600" }}>Mercy Chebet Langat</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">28335812</span>
                          <button className="ic" aria-label="Copy ID" data-v="28335812" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #93C5FD", color: "#1D4ED8", background: "#FFFFFF" }}>SECOND LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">MOSTANDARD25</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254734127884</span>
                          <button className="ic" aria-label="Copy phone" data-v="254734127884" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">657_Peter</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">Online</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#B91C1C", background: "#FEE2E2" }}>NOT READY TO PICK PRODUCT</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            Teresia W.
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/28335812">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">2h 7m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">Ready for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ fontWeight: "600" }}>Brian Otieno Wekesa</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">30350932</span>
                          <button className="ic" aria-label="Copy ID" data-v="30350932" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">MOSTANDARD25</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254785196458</span>
                          <button className="ic" aria-label="Copy phone" data-v="254785196458" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">225_Terry</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">Agent</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>OK REACHED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Y</span>
                            You
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/30350932">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Needs activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">1h 37m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Ready for activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ fontWeight: "600" }}>Grace Wanjiru Mwangi</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">23269227</span>
                          <button className="ic" aria-label="Copy ID" data-v="23269227" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">MOSAVER 6M</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254783517017</span>
                          <button className="ic" aria-label="Copy phone" data-v="254783517017" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">833_Syrine</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">Shop</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#B91C1C", background: "#FEE2E2" }}>NOT READY TO PICK PRODUCT</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#10B981", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>LV</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            Teresia W.
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/23269227">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          {v.tabOfd && (
            <>
              <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", overflowX: "auto" }}>
                <table style={{ minWidth: "100%", borderCollapse: "collapse", fontSize: "12px", color: "#1F2937" }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Phase</th>
                      <th scope="col" aria-sort="descending" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", color: "#111827" }}>
                          Time in queue
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M12 5v14M6 13l6 6 6-6" />
                          </svg>
                        </span>
                      </th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Status</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Customer name</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Customer ID</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Buy on</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Price plan</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Phone number</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Seller</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Channel type</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Call status</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>FPM</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Agents involved</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Credit status</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Ready for decision</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Assignee</th>
                      <th style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>
                        <span style={{ position: "absolute", left: "-9999px" }}>Open</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ background: "#EEF2FF" }} aria-current="true">
                      <td style={{ boxShadow: "inset 3px 0 0 #4F46E5", padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">Just now</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">Ready for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ fontWeight: "600" }}>Felix Okoth Ochieng</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">34174499</span>
                          <button className="ic" aria-label="Copy ID" data-v="34174499" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">MOSTANDARD25</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254712604318</span>
                          <button className="ic" aria-label="Copy phone" data-v="254712604318" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">412_Mary</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">Agent</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>OK REACHED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#10B981", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>LV</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/act">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Y</span>
                            You
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/act">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">8h 27m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">With rider for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ fontWeight: "600" }}>Sylvia Kerubo Nyaboke</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">22456213</span>
                          <button className="ic" aria-label="Copy ID" data-v="22456213" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">MOSTANDARD35</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254725846520</span>
                          <button className="ic" aria-label="Copy phone" data-v="254725846520" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">519_John</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">Referral</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#4B5563", background: "#F3F4F6" }}>REACHED, NOT READY FOR CALL NOW</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/22456213">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            Joseph M.
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/22456213">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">5h 30m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">With rider for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ fontWeight: "600" }}>Samson Achieng Odhiambo</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">37841570</span>
                          <button className="ic" aria-label="Copy ID" data-v="37841570" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254767390467</span>
                          <button className="ic" aria-label="Copy phone" data-v="254767390467" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">519_John</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">Referral</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>OK REACHED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ color: "#6B7280" }}>No</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/37841570">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Y</span>
                            You
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/37841570">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">4h 39m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">Ready for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ fontWeight: "600" }}>Diana Muthoni Karanja</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">31525131</span>
                          <button className="ic" aria-label="Copy ID" data-v="31525131" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #D8B4FE", color: "#7E22CE", background: "#FFFFFF" }}>CASH</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">MOSTANDARD25</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254770241505</span>
                          <button className="ic" aria-label="Copy phone" data-v="254770241505" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">412_Mary</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">Agent</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>OK REACHED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#10B981", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>LV</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/31525131">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Y</span>
                            You
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/31525131">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">3h 32m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">Ready for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ fontWeight: "600" }}>Weldon Mutua Kilonzo</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">21999883</span>
                          <button className="ic" aria-label="Copy ID" data-v="21999883" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #D8B4FE", color: "#7E22CE", background: "#FFFFFF" }}>CASH</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">MOSTANDARD25</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254793082061</span>
                          <button className="ic" aria-label="Copy phone" data-v="254793082061" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">412_Mary</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">Agent</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#92400E", background: "#FEF3C7" }}>PENDING</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/21999883">
                          <span style={{ color: "#9CA3AF" }}>Unassigned</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/21999883">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">3h 24m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">With rider for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ fontWeight: "600" }}>Cosmas Kiprotich Rono</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">39515263</span>
                          <button className="ic" aria-label="Copy ID" data-v="39515263" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #93C5FD", color: "#1D4ED8", background: "#FFFFFF" }}>SECOND LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">MOSTANDARD35</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254786665755</span>
                          <button className="ic" aria-label="Copy phone" data-v="254786665755" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">657_Peter</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">Online</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#4B5563", background: "#F3F4F6" }}>REACHED, NOT READY FOR CALL NOW</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ color: "#6B7280" }}>No</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39515263">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            Joseph M.
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/39515263">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">3h 6m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">With rider for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ fontWeight: "600" }}>Mercy Chebet Langat</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">28335812</span>
                          <button className="ic" aria-label="Copy ID" data-v="28335812" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #93C5FD", color: "#1D4ED8", background: "#FFFFFF" }}>SECOND LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">MOSTANDARD25</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254734127884</span>
                          <button className="ic" aria-label="Copy phone" data-v="254734127884" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">657_Peter</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">Online</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#B91C1C", background: "#FEE2E2" }}>NOT READY TO PICK PRODUCT</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/28335812">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            Teresia W.
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/28335812">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ fontWeight: "700", color: "#4F46E5" }}>Out for delivery</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">2h 7m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">Ready for delivery</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ fontWeight: "600" }}>Brian Otieno Wekesa</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">30350932</span>
                          <button className="ic" aria-label="Copy ID" data-v="30350932" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">MOSTANDARD25</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254785196458</span>
                          <button className="ic" aria-label="Copy phone" data-v="254785196458" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">225_Terry</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">Agent</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>OK REACHED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/30350932">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Y</span>
                            You
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/30350932">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          {v.tabAct && (
            <>
              <div style={{ border: "1px solid #E5E7EB", borderRadius: "10px", overflowX: "auto" }}>
                <table style={{ minWidth: "100%", borderCollapse: "collapse", fontSize: "12px", color: "#1F2937" }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Phase</th>
                      <th scope="col" aria-sort="descending" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", color: "#111827" }}>
                          Time in queue
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M12 5v14M6 13l6 6 6-6" />
                          </svg>
                        </span>
                      </th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Status</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Customer name</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Customer ID</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Buy on</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Price plan</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Phone number</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Seller</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Channel type</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Call status</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>FPM</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Agents involved</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Credit status</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Ready for decision</th>
                      <th scope="col" style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>Assignee</th>
                      <th style={{ textAlign: "left", fontSize: "11px", fontWeight: "700", color: "#6B7280", padding: "10px 10px", borderBottom: "1px solid #E5E7EB", whiteSpace: "nowrap", background: "#F9FAFB" }}>
                        <span style={{ position: "absolute", left: "-9999px" }}>Open</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Needs activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">8h 32m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Ready for activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ fontWeight: "600" }}>Alex Omondi Ouma</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">39274461</span>
                          <button className="ic" aria-label="Copy ID" data-v="39274461" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">MOSAVER 6M</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254750298754</span>
                          <button className="ic" aria-label="Copy phone" data-v="254750298754" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">833_Syrine</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">Shop</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#92400E", background: "#FEF3C7" }}>PENDING</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ color: "#6B7280" }}>No</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39274461">
                          <span style={{ color: "#9CA3AF" }}>Unassigned</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/39274461">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Needs activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">5h 20m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Ready for activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ fontWeight: "600" }}>Wilson Njoroge Kamau</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">39648195</span>
                          <button className="ic" aria-label="Copy ID" data-v="39648195" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">MOSTANDARD35</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254770825377</span>
                          <button className="ic" aria-label="Copy phone" data-v="254770825377" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">225_Terry</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">Agent</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#4B5563", background: "#F3F4F6" }}>REACHED, NOT READY FOR CALL NOW</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#10B981", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>LV</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/39648195">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            Joseph M.
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/39648195">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                    <tr style={{  }}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Needs activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">1h 37m</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ fontWeight: "700", color: "#D97706" }}>Ready for activation</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ fontWeight: "600" }}>Grace Wanjiru Mwangi</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">23269227</span>
                          <button className="ic" aria-label="Copy ID" data-v="23269227" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy ID</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", border: "1px solid #86EFAC", color: "#15803D", background: "#FFFFFF" }}>FIRST LOAN</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">MOSAVER 6M</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <span className="cp">
                          <span className="v">254783517017</span>
                          <button className="ic" aria-label="Copy phone" data-v="254783517017" onClick={v.copy}>
                            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 012-2h10" />
                            </svg>
                          </button>
                          <span className="tip" role="tooltip">Copy phone</span>
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">833_Syrine</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">Shop</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#B91C1C", background: "#FEE2E2" }}>NOT READY TO PICK PRODUCT</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">–</a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ display: "inline-flex" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "0px", background: "#6366F1", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>JM</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#0EA5E9", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", border: "2px solid #FFFFFF", marginLeft: "-6px", background: "#10B981", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>LV</span>
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "700", letterSpacing: ".02em", borderRadius: "6px", padding: "4px 8px", lineHeight: "1.3", color: "#15803D", background: "#DCFCE7" }}>APPROVED</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ color: "#15803D", fontWeight: "600" }}>Yes</span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap" }}>
                        <a className="rl" href="#/customer/23269227">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "22px", height: "22px", borderRadius: "11px", background: "#E0E7FF", color: "#3730A3", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>TW</span>
                            Teresia W.
                          </span>
                        </a>
                      </td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid #F3F4F6", verticalAlign: "middle", whiteSpace: "nowrap", textAlign: "right" }}>
                        <a className="rl" href="#/customer/23269227">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", color: "#6B7280" }}>
            <span>Showing 1–10 of 48</span>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              Rows per page{' '}
              <span style={{ border: "1px solid #D1D5DB", borderRadius: "6px", padding: "4px 10px", color: "#111827" }}>10</span>
              <button aria-label="First page" style={{ width: "30px", height: "30px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "6px", color: "#374151" }}>«</button>
              <button aria-label="Previous page" style={{ width: "30px", height: "30px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "6px", color: "#374151" }}>‹</button>
              <button aria-label="Next page" style={{ width: "30px", height: "30px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "6px", color: "#374151" }}>›</button>
              <button aria-label="Last page" style={{ width: "30px", height: "30px", border: "1px solid #D1D5DB", background: "#FFFFFF", borderRadius: "6px", color: "#374151" }}>»</button>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
