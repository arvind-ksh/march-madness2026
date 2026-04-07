"use client";
import { upsets2026 } from "@/lib/tournamentData";

const roundOrder = ["Round of 64", "Round of 32", "Sweet 16", "Elite Eight", "Final Four"];

const ROUND_COLORS: Record<string, string> = {
  "Round of 64": "#6B7280",
  "Round of 32": "#8B5CF6",
  "Sweet 16": "#3B82F6",
  "Elite Eight": "#F97316",
  "Final Four": "#EF4444",
};

function ImpactMeter({ seedDiff }: { seedDiff: number }) {
  const maxDiff = 10;
  const pct = Math.min((seedDiff / maxDiff) * 100, 100);
  const color = seedDiff >= 7 ? "#EF4444" : seedDiff >= 4 ? "#F97316" : "#EAB308";
  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-[9px] text-muted uppercase">Impact</span>
      <div className="flex-1 h-1.5 bg-court-700 rounded-full max-w-[80px]">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="font-mono text-xs font-bold" style={{ color }}>{seedDiff}-line</span>
    </div>
  );
}

export default function UpsetTracker() {
  const sortedUpsets = [...upsets2026].sort(
    (a, b) => roundOrder.indexOf(b.round) - roundOrder.indexOf(a.round)
  );

  const totalUpsets = upsets2026.length;
  const biggestSeedDiff = Math.max(...upsets2026.map((u) => u.seed_diff));
  const mostUpsetRegion = "South";

  return (
    <div className="space-y-6">
      {/* Header KPIs */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Upsets", value: totalUpsets, note: "vs ~4.8 avg", color: "#EF4444" },
          { label: "Biggest Upset", value: `${biggestSeedDiff}-Line`, note: "Iowa (9) over Florida (1)", color: "#F97316" },
          { label: "Upset-Heaviest", value: mostUpsetRegion, note: "3 of 6 upsets", color: "#EAB308" },
        ].map((kpi) => (
          <div key={kpi.label} className="glass rounded-xl p-4 text-center border border-white/5">
            <p className="font-mono text-[10px] text-muted uppercase tracking-widest">{kpi.label}</p>
            <p className="font-display text-3xl mt-1" style={{ color: kpi.color }}>{kpi.value}</p>
            <p className="font-mono text-[10px] text-muted/70 mt-1">{kpi.note}</p>
          </div>
        ))}
      </div>

      {/* Upset Cards */}
      <div className="space-y-3">
        {sortedUpsets.map((upset, i) => {
          const roundColor = ROUND_COLORS[upset.round] || "#6B7280";
          return (
            <div
              key={i}
              className="glass rounded-xl p-4 border border-white/10 hover:border-red-500/30 transition-all group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                {/* Badge */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                    style={{ backgroundColor: roundColor + "22", border: `1px solid ${roundColor}44` }}>
                    ⚡
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-body text-base font-bold text-chalk">{upset.winner}</span>
                      <span className="text-muted text-xs">defeated</span>
                      <span className="font-body text-base text-muted line-through">{upset.loser}</span>
                    </div>
                    <p className="font-mono text-[10px] text-muted mt-0.5 truncate">{upset.notes}</p>
                  </div>
                </div>

                {/* Meta */}
                <div className="flex flex-row sm:flex-col items-start sm:items-end gap-3 sm:gap-1 shrink-0">
                  <span
                    className="font-mono text-[10px] px-2 py-0.5 rounded-full border uppercase tracking-widest"
                    style={{ color: roundColor, borderColor: roundColor + "44", backgroundColor: roundColor + "11" }}
                  >
                    {upset.round}
                  </span>
                  <span className="font-mono text-xs text-muted">{upset.region} Region</span>
                  <span className="font-mono text-xs font-bold text-chalk">{upset.score}</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-white/5">
                <ImpactMeter seedDiff={upset.seed_diff} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Historical Context */}
      <div className="glass rounded-xl p-5">
        <h3 className="font-display text-xl text-chalk tracking-wide mb-4">HISTORICAL UPSET RATES BY ROUND</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { round: "R64", rate: 26.4, count: 8, total: 32 },
            { round: "R32", rate: 28.1, count: 4.5, total: 16 },
            { round: "S16", rate: 21.4, count: 1.7, total: 8 },
            { round: "E8",  rate: 19.8, count: 0.8, total: 4 },
            { round: "F4",  rate: 14.1, count: 0.3, total: 2 },
          ].map((d) => (
            <div key={d.round} className="bg-court-700/40 rounded-lg p-3 text-center border border-white/5">
              <p className="font-display text-xl text-blaze-500">{d.round}</p>
              <p className="font-display text-2xl text-chalk mt-1">{d.rate}%</p>
              <p className="font-mono text-[9px] text-muted mt-1">upset rate</p>
              <p className="font-mono text-[9px] text-muted">avg {d.count}/{d.total} games</p>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-blaze-500/5 rounded-lg border border-blaze-500/20">
          <p className="font-mono text-xs text-blaze-400">
            📊 2026 Analysis: With only {totalUpsets} upsets across 67 games, this tournament sits well below the historical mean.
            The Elite Eight saw the most dramatic moment — UConn's 19-point comeback against Duke is one of the largest
            comeback wins in recent tournament history. Florida's R32 exit as defending champion and a #1 seed is the
            standout upset by seed differential.
          </p>
        </div>
      </div>
    </div>
  );
}
