"use client";
import { mlFeatureImportance } from "@/lib/tournamentData";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  ScatterChart, Scatter, ZAxis, CartesianGrid,
} from "recharts";

const BLAZE = "#F97316";
const MUTED = "#94A3B8";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-court-800 border border-blaze-500/30 rounded-lg px-3 py-2">
        <p className="font-mono text-xs text-blaze-500">{label || payload[0]?.payload?.feature}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} className="font-mono text-xs text-chalk">
            {p.name}: <span style={{ color: p.color || BLAZE }}>{p.value}{p.name === 'importance' ? '%' : ''}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const winProbData = [
  { seed_diff: -1, prob: 45, label: "#2 vs #1" },
  { seed_diff: 0, prob: 50, label: "Equal" },
  { seed_diff: 1, prob: 56, label: "+1 seed" },
  { seed_diff: 2, prob: 62, label: "+2 seeds" },
  { seed_diff: 3, prob: 69, label: "+3 seeds" },
  { seed_diff: 4, prob: 74, label: "+4 seeds" },
  { seed_diff: 5, prob: 79, label: "+5 seeds" },
  { seed_diff: 7, prob: 86, label: "+7 seeds" },
  { seed_diff: 13, prob: 96, label: "+13 seeds" },
];

const modelComparison = [
  { model: "Logistic (Seed)", brier: 0.218, auc: 0.71, notes: "Seed differential only" },
  { model: "Bradley-Terry", brier: 0.207, auc: 0.74, notes: "Pairwise strength model" },
  { model: "XGBoost (MH7)", brier: 0.189, auc: 0.81, notes: "Top Kaggle baseline" },
  { model: "Ensemble+Odds", brier: 0.172, auc: 0.84, notes: "ML + moneyline blend" },
];

const kaggleFiles = [
  { file: "MTeams.csv", rows: "380+", desc: "All men's teams with IDs (1000–1999)" },
  { file: "MSeasons.csv", rows: "41", desc: "Season metadata, regions, day zero" },
  { file: "MNCAATourneySeeds.csv", rows: "2500+", desc: "Tournament seeds per team per year" },
  { file: "MRegularSeasonDetailedResults.csv", rows: "140k+", desc: "Box scores: FG, FGA, 3P, TO, OR, FT" },
  { file: "MNCAATourneyDetailedResults.csv", rows: "2200+", desc: "Tournament game box scores" },
  { file: "MMasseyOrdinals.csv", rows: "3M+", desc: "150+ ranking system ordinals per day" },
  { file: "MNCAATourneyCompactResults.csv", rows: "2200+", desc: "Tournament results: winner, loser, scores" },
  { file: "WTeams.csv", rows: "380+", desc: "Women's tournament teams (3000–3999)" },
  { file: "MSampleSubmissionStage1.csv", rows: "2278", desc: "All possible 2026 matchup IDs for prediction" },
];

export default function MLAnalysis() {
  const champProbMichigan = 58;
  const champProbUConn = 42;

  return (
    <div className="space-y-6">
      {/* Kaggle Dataset Overview */}
      <div className="glass rounded-xl p-5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="font-display text-2xl text-chalk tracking-wide">KAGGLE DATASET OVERVIEW</h3>
            <p className="font-mono text-xs text-blaze-500 mt-1">
              March Machine Learning Mania 2026 — 35 CSV files, 40+ years of NCAA data
            </p>
          </div>
          <a
            href="https://www.kaggle.com/competitions/march-machine-learning-mania-2026/data"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-mono text-xs text-court-950 bg-blaze-500 hover:bg-blaze-600 px-3 py-1.5 rounded-lg transition-colors"
          >
            View on Kaggle →
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                {["File", "Rows", "Description"].map((h) => (
                  <th key={h} className="font-mono text-[10px] text-muted uppercase tracking-widest pb-2 text-left px-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {kaggleFiles.map((f) => (
                <tr key={f.file} className="border-b border-white/5 hover:bg-court-700/20 transition-colors">
                  <td className="px-2 py-1.5 font-mono text-xs text-blaze-400">{f.file}</td>
                  <td className="px-2 py-1.5 font-mono text-xs text-muted">{f.rows}</td>
                  <td className="px-2 py-1.5 font-body text-xs text-chalk/80">{f.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Importance + Win Prob */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-xl p-5">
          <h3 className="font-display text-xl text-chalk tracking-wide mb-1">FEATURE IMPORTANCE</h3>
          <p className="font-mono text-xs text-muted mb-4">XGBoost model feature weights (Kaggle MH7 public solution)</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={mlFeatureImportance} layout="vertical" barSize={14}>
              <XAxis type="number" unit="%" tick={{ fill: MUTED, fontSize: 9, fontFamily: "Space Mono" }} />
              <YAxis
                dataKey="feature"
                type="category"
                tick={{ fill: MUTED, fontSize: 9, fontFamily: "Space Mono" }}
                width={140}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="importance" name="importance" radius={[0, 4, 4, 0]}>
                {mlFeatureImportance.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.importance > 20 ? BLAZE : entry.importance > 10 ? "#FB923C" : "#78350F"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-xl p-5">
          <h3 className="font-display text-xl text-chalk tracking-wide mb-1">WIN PROBABILITY BY SEED GAP</h3>
          <p className="font-mono text-xs text-muted mb-4">Logistic regression on historical Kaggle tournament data</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={winProbData} barSize={22}>
              <XAxis dataKey="label" tick={{ fill: MUTED, fontSize: 9, fontFamily: "Space Mono" }} />
              <YAxis domain={[40, 100]} unit="%" tick={{ fill: MUTED, fontSize: 9, fontFamily: "Space Mono" }} />
              <Tooltip content={<CustomTooltip />} />
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <Bar dataKey="prob" name="Win %" radius={[4, 4, 0, 0]}>
                {winProbData.map((entry, i) => (
                  <Cell key={i} fill={entry.prob > 85 ? BLAZE : entry.prob > 65 ? "#FB923C" : "#9CA3AF"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Model Comparison */}
      <div className="glass rounded-xl p-5">
        <h3 className="font-display text-xl text-chalk tracking-wide mb-4">MODEL COMPARISON (Brier Score)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {modelComparison.map((m, i) => (
            <div key={m.model} className={`rounded-xl p-4 border ${i === 3 ? "border-blaze-500/50 bg-blaze-500/5" : "border-white/10 bg-court-700/30"}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-body text-sm font-bold text-chalk">{m.model}</span>
                {i === 3 && <span className="text-[10px] font-mono text-blaze-500 border border-blaze-500/40 px-1.5 py-0.5 rounded">BEST</span>}
              </div>
              <div className="space-y-2">
                <div>
                  <span className="font-mono text-[10px] text-muted">Brier Score ↓</span>
                  <p className={`font-display text-2xl ${i === 3 ? "text-blaze-500" : "text-chalk"}`}>{m.brier}</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-muted">AUC ↑</span>
                  <div className="h-1.5 bg-court-700 rounded-full mt-1">
                    <div className="h-full bg-blaze-500 rounded-full" style={{ width: `${m.auc * 100}%` }} />
                  </div>
                  <span className="font-mono text-xs text-chalk">{m.auc}</span>
                </div>
                <p className="font-mono text-[9px] text-muted/70 italic">{m.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Championship Win Probability */}
      <div className="glass rounded-xl p-5">
        <h3 className="font-display text-xl text-chalk tracking-wide mb-4">CHAMPIONSHIP WIN PROBABILITY</h3>
        <div className="flex items-center gap-4 mb-3">
          <div className="flex-1 h-8 bg-court-700 rounded-full overflow-hidden flex">
            <div
              className="h-full flex items-center justify-center transition-all"
              style={{ width: `${champProbMichigan}%`, backgroundColor: "#1F3A6E" }}
            >
              <span className="font-mono text-xs font-bold text-white">{champProbMichigan}%</span>
            </div>
            <div
              className="h-full flex items-center justify-center"
              style={{ width: `${champProbUConn}%`, backgroundColor: BLAZE }}
            >
              <span className="font-mono text-xs font-bold text-court-950">{champProbUConn}%</span>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#1F3A6E]" />
            <span className="font-body text-sm text-chalk">#1 Michigan</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-body text-sm text-chalk">#2 UConn</span>
            <div className="w-3 h-3 rounded-full bg-blaze-500" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: "Michigan Strengths", items: ["#1 seed advantage (62% historical win rate)", "Dominant scoring margin (+23.3 ppg)", "7.5-point betting favorite", "6 wins all by double-digits", "Deep, battle-tested roster"], color: "#1F3A6E" },
            { label: "UConn X-Factors", items: ["Elite defense (90.8 adjDE)", "Proven championship experience (2023, 2024)", "Close-game excellence (6 wins by ≤8pts)", "Reed dominates paint matchups", "Dan Hurley's 19-point comeback magic"], color: BLAZE },
          ].map((side) => (
            <div key={side.label} className="rounded-xl p-4 border border-white/10 bg-court-700/30">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: side.color }} />
                <span className="font-mono text-xs text-muted uppercase tracking-widest">{side.label}</span>
              </div>
              <ul className="space-y-1.5">
                {side.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-blaze-500/50 mt-0.5 shrink-0">›</span>
                    <span className="font-body text-xs text-chalk/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-court-700/40 rounded-lg border border-white/5">
          <p className="font-mono text-xs text-muted leading-relaxed">
            <span className="text-blaze-500">Model note:</span> Ensemble ML model (XGBoost prior + Vegas moneyline blend) gives
            Michigan a {champProbMichigan}% win probability. Key factors: seed advantage, superior adjusted efficiency margins,
            and Michigan's dominant tournament path. UConn's edge comes from elite defense and late-game clutch factor.
            Submission format: <span className="text-chalk">2026_1163_1163</span> → <span className="text-chalk">P(lower_id wins)</span>
          </p>
        </div>
      </div>
    </div>
  );
}
