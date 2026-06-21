import React, { useState } from "react";
import axios from "axios";
import { Lock, Loader2, Download, RefreshCw, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { API } from "../lib/api";

export default function GuestList() {
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchList = async (code) => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`${API}/rsvp/admin`, {
        params: { passcode: code },
      });
      setData(res.data);
      setUnlocked(true);
    } catch (err) {
      if (err?.response?.status === 401) {
        setError("Incorrect passcode. Please try again.");
      } else {
        setError("Could not load the guest list. Please try again.");
      }
      setUnlocked(false);
    } finally {
      setLoading(false);
    }
  };

  const downloadCsv = () => {
    if (!data?.guests?.length) return;
    const rows = [
      ["Name", "Attending", "Responded On"],
      ...data.guests.map((g) => [
        `"${(g.name || "").replace(/"/g, '""')}"`,
        g.attending ? "Yes" : "No",
        new Date(g.created_at).toLocaleString(),
      ]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wedding-rsvps.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen w-full bg-[#0a1128] px-6 py-16 font-body text-[#fdfbf7]">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          data-testid="back-home-link"
          className="inline-flex items-center gap-2 font-body text-[10px] uppercase tracking-[0.25em] text-[#fdfbf7]/50 transition-colors hover:text-[#d4af37]"
        >
          <ArrowLeft size={14} /> Back to the wedding
        </Link>

        <div className="mt-8 text-center">
          <p className="font-body text-[10px] uppercase tracking-luxe text-[#d4af37] md:text-xs">
            Private · For the Couple
          </p>
          <h1 className="font-serif-display mt-3 text-4xl font-light text-[#fdfbf7] md:text-5xl">
            Guest List
          </h1>
        </div>

        {!unlocked ? (
          <div className="mx-auto mt-12 max-w-sm rounded-sm border border-[#d4af37]/20 bg-white/[0.03] p-8 backdrop-blur-xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchList(passcode);
              }}
              className="flex flex-col items-center"
            >
              <Lock size={26} className="text-[#d4af37]" />
              <p className="mt-5 font-serif-display text-lg font-light italic text-[#fdfbf7]/70">
                Enter the passcode to view responses
              </p>
              <input
                data-testid="admin-passcode-input"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Passcode"
                className="mt-6 w-full border-b border-[#d4af37]/30 bg-transparent pb-3 text-center font-serif-display text-xl tracking-widest text-[#fdfbf7] placeholder:text-[#fdfbf7]/30 focus:border-[#d4af37] focus:outline-none"
              />
              {error && (
                <p data-testid="admin-error" className="mt-5 text-sm text-[#eba0b4]">
                  {error}
                </p>
              )}
              <button
                type="submit"
                data-testid="admin-unlock-btn"
                disabled={loading}
                className="mt-8 inline-flex items-center gap-3 rounded-sm border border-[#d4af37]/50 bg-[#d4af37]/10 px-9 py-3 font-body text-xs uppercase tracking-[0.25em] text-[#fdfbf7] transition-all duration-300 hover:bg-[#d4af37]/20 disabled:opacity-60"
              >
                {loading && <Loader2 size={15} className="animate-spin text-[#d4af37]" />}
                Unlock
              </button>
            </form>
          </div>
        ) : (
          <div className="mt-12">
            {/* Totals */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Total Responses", value: data.total, testid: "stat-total" },
                { label: "Attending", value: data.attending, testid: "stat-attending" },
                { label: "Declined", value: data.not_attending, testid: "stat-declined" },
              ].map((s) => (
                <div
                  key={s.label}
                  data-testid={s.testid}
                  className="rounded-sm border border-[#d4af37]/20 bg-white/[0.03] py-7 text-center backdrop-blur-xl"
                >
                  <div className="font-serif-display text-4xl font-light text-[#fdfbf7] md:text-5xl">
                    {s.value}
                  </div>
                  <div className="mt-2 font-body text-[10px] uppercase tracking-[0.2em] text-[#d4af37] md:text-xs">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <h2 className="font-serif-display text-2xl font-light text-[#fdfbf7]">
                Responses
              </h2>
              <div className="flex items-center gap-3">
                <button
                  data-testid="admin-refresh-btn"
                  onClick={() => fetchList(passcode)}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37]/30 px-4 py-2 font-body text-[10px] uppercase tracking-[0.2em] text-[#fdfbf7]/80 transition-colors hover:border-[#d4af37]/70"
                >
                  <RefreshCw size={13} className="text-[#d4af37]" /> Refresh
                </button>
                <button
                  data-testid="admin-csv-btn"
                  onClick={downloadCsv}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37]/50 bg-[#d4af37]/10 px-4 py-2 font-body text-[10px] uppercase tracking-[0.2em] text-[#fdfbf7] transition-colors hover:bg-[#d4af37]/20"
                >
                  <Download size={13} className="text-[#d4af37]" /> CSV
                </button>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-sm border border-[#d4af37]/20">
              <table className="w-full text-left" data-testid="guest-table">
                <thead>
                  <tr className="border-b border-[#d4af37]/20 bg-white/[0.03]">
                    <th className="px-5 py-4 font-body text-[10px] uppercase tracking-[0.2em] text-[#d4af37]">
                      Name
                    </th>
                    <th className="px-5 py-4 font-body text-[10px] uppercase tracking-[0.2em] text-[#d4af37]">
                      Status
                    </th>
                    <th className="hidden px-5 py-4 font-body text-[10px] uppercase tracking-[0.2em] text-[#d4af37] sm:table-cell">
                      Responded
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.guests.length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-5 py-10 text-center font-serif-display text-lg italic text-[#fdfbf7]/50"
                      >
                        No responses yet.
                      </td>
                    </tr>
                  ) : (
                    data.guests.map((g) => (
                      <tr
                        key={g.id}
                        data-testid="guest-row"
                        className="border-b border-[#d4af37]/10 last:border-0"
                      >
                        <td className="px-5 py-4 font-serif-display text-lg text-[#fdfbf7]">
                          {g.name}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-block rounded-full px-3 py-1 font-body text-[10px] uppercase tracking-[0.15em] ${
                              g.attending
                                ? "bg-[#d4af37]/15 text-[#d4af37]"
                                : "bg-[#eba0b4]/15 text-[#eba0b4]"
                            }`}
                          >
                            {g.attending ? "Attending" : "Declined"}
                          </span>
                        </td>
                        <td className="hidden px-5 py-4 font-body text-sm text-[#fdfbf7]/55 sm:table-cell">
                          {new Date(g.created_at).toLocaleDateString(undefined, {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
