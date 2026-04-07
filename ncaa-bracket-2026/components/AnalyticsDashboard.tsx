"use client";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Cell, LineChart, Line,
} from "recharts";
import {
  seedMatchupHistory,
  historicalChampionSeeds,
  conferenceStats2026,
  teamStats2026,
} from "@/lib/tournamentData";

const BLAZE = "#F97316";
const UPSET_RED = "#EF4444";
const MUTED = "#94A3B8";

function StatCard({ label, value, sub, accent = false }: {
  label: string; value: string | number; sub?: string; accent?: boolean;
}) {
  return (
    <div className="glass rounded-xl p-4 border border-white/5">
      <p className="font-mono text-xs text-muted uppercase tracking-widest mb-1">{label}</p>
      <p className={`font-display text-4xl ${accent ? "text-blaze-500" : "text-chalk"}`}>{value}</p>
      {sub && <p className="font-mono text-xs text-muted/70 mt-1">{sub}</p>}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-court-800 border border-blaze-500/30 rounded-lg px-3 py-2">
        <p className="font-mono text-xs text-blaze-500">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} className="font-mono text-xs text-chalk">{p.name}: <span style={{ color: p.color }}>{p.value}{p.name?.includes('%') ? '' : p.name === 'winRate' ? '%' : ''}</span></p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsDashboard() {
  const totalUpsets = 6;
  const avgPointMargin = 13.8;

  const teamRadarData = [
    { team: "Michigan", offense: 95, defense: 98, experience: 88, depth: 92, clutch: 85 },
    { team: "UConn",   offense: 82, defense: 96, experience: 95, depth: 80, clutch: 98 },
  ];

  const radarMetrics = [
    { subject: "Offense", Michigan: 95, UConn: 82 },
    { subject: "Defense", Michigan: 98, UConn: 96 },
    { subject: "Experience", Michigan: 88, UConn: 95 },
    { subject: "Depth", Michigan: 92, UConn: 80 },
    { subject: "Clutch", Michigan: 85, UConn: 98 },
    { subject: "Momentum", Michigan: 90, UConn: 86 },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard label="Total Upsets" value={totalUpsets} sub="vs 4.8 historical avg" accent />
        <StatCard label="Avg Point Margin" value={`${avgPointMargin}`} sub="pts per game" />
        <StatCard label="Big Ten Teams" value="3" sub="in Final Four" accent />
        <StatCard label="Lowest Seed" value="#3" sub="Illinois — South champion" />
      </div>

      {/* Championship Comparison */}
      <div className="glass rounded-xl p-5">
        <h3 className="font-display text-2xl text-chalk tracking-wide mb-4">
          🏆 CHAMPIONSHIP MATCHUP ANALYSIS
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <p className="font-mono text-xs text-muted uppercase tracking-widest mb-3">Team Profile Comparison</p>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={radarMetrics}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: MUTED, fontSize: 11, fontFamily: "Space Mono" }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Michigan" dataKey="Michigan" stroke="#00274C" fill="#00274C" fillOpacity={0.5} strokeWidth={2} />
                <Radar name="UConn" dataKey="UConn" stroke={BLAZE} fill={BLAZE} fillOpacity={0.3} strokeWidth={2} />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {[
              { label: "Adj. Offensive Eff.", mich: 124.2, uconn: 119.4, higher: "Michigan", unit: "" },
              { label: "Adj. Defensive Eff.", mich: 91.4, uconn: 90.8, higher: "UConn", unit: "" },
              { label: "Tournament PPG", mich: 88.4, uconn: 78.1, higher: "Michigan", unit: "" },
              { label: "Opp. PPG Allowed", mich: 65.1, uconn: 67.8, higher: "Michigan", unit: "" },
              { label: "Seed", mich: 1, uconn: 2, higher: "Michigan", unit: "" },
              { label: "Win %", mich: 88.6, uconn: 77.8, higher: "Michigan", unit: "%" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="flex justify-between mb-1">
                  <span className="font-mono text-xs text-muted">{stat.label}</span>
                  <div className="flex gap-4">
                    <span className={`font-mono text-xs font-bold ${stat.higher === "Michigan" ? "text-blue-400" : "text-chalk"}`}>
                      UM {stat.mich}{stat.unit}
                    </span>
                    <span className={`font-mono text-xs font-bold ${stat.higher === "UConn" ? "text-blaze-500" : "text-chalk"}`}>
                      UConn {stat.uconn}{stat.unit}
                    </span>
                  </div>
                </div>
                <div className="h-1.5 bg-court-700 rounded-full overflow-hidden flex">
                  <div
                    className="h-full bg-blue-600 rounded-l-full"
                    style={{ width: `${(stat.mich / (stat.mich + stat.uconn)) * 100}%` }}
                  />
                  <div
                    className="h-full bg-blaze-500 rounded-r-full"
                    style={{ width: `${(stat.uconn / (stat.mich + stat.uconn)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Seed Matchup History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-xl p-5">
          <h3 className="font-display text-xl text-chalk tracking-wide mb-1">SEED WIN RATES (Historical)</h3>
          <p className="font-mono text-xs text-muted mb-4">From Kaggle dataset — 40+ years of NCAA tournament data</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={seedMatchupHistory} barSize={20}>
              <XAxis dataKey="matchup" tick={{ fill: MUTED, fontSize: 9, fontFamily: "Space Mono" }} />
              <YAxis domain={[40, 100]} tick={{ fill: MUTED, fontSize: 9, fontFamily: "Space Mono" }} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="winRate" name="Win %" radius={[4, 4, 0, 0]}>
                {seedMatchupHistory.map((entry, index) => (
                  <Cell key={index} fill={entry.winRate < 65 ? UPSET_RED : BLAZE} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-xl p-5">
          <h3 className="font-display text-xl text-chalk tracking-wide mb-1">CONFERENCE PERFORMANCE 2026</h3>
          <p className="font-mono text-xs text-muted mb-4">Teams advancing per round by conference</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={conferenceStats2026} layout="vertical" barSize={12}>
              <XAxis type="number" tick={{ fill: MUTED, fontSize: 9, fontFamily: "Space Mono" }} />
              <YAxis dataKey="conference" type="category" tick={{ fill: MUTED, fontSize: 9, fontFamily: "Space Mono" }} width={60} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="sweet16" name="Sweet 16" fill={BLAZE} fillOpacity={0.4} radius={[0, 2, 2, 0]} />
              <Bar dataKey="elite8" name="Elite 8" fill={BLAZE} fillOpacity={0.7} radius={[0, 2, 2, 0]} />
              <Bar dataKey="finalFour" name="Final Four" fill={BLAZE} radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Historical Champion Seeds */}
      <div className="glass rounded-xl p-5">
        <h3 className="font-display text-xl text-chalk tracking-wide mb-1">HISTORICAL CHAMPION SEEDS</h3>
        <p className="font-mono text-xs text-muted mb-4">All-time national champions by seed (1985–2025, n=109 tournaments)</p>
        <div className="flex gap-3 flex-wrap">
          {historicalChampionSeeds.map((d) => (
            <div
              key={d.seed}
              className={`glass rounded-lg p-3 flex-1 min-w-[80px] text-center border ${
                d.seed <= 2 ? "border-blaze-500/40" : "border-white/5"
              }`}
            >
              <p className="font-display text-3xl text-blaze-500">#{d.seed}</p>
              <p className="font-mono text-xs text-chalk font-bold mt-1">{d.titles}</p>
              <p className="font-mono text-[9px] text-muted">titles</p>
              <p className="font-mono text-xs text-blaze-500/70 mt-1">{d.pct}%</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Performance Table */}
      <div className="glass rounded-xl p-5">
        <h3 className="font-display text-xl text-chalk tracking-wide mb-4">TOURNAMENT TEAM STATS</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                {["Team", "Seed", "Wins", "PPG", "Opp PPG", "Margin", "Path Score"].map((h) => (
                  <th key={h} className="font-mono text-[10px] text-muted uppercase tracking-widest pb-2 text-left px-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {teamStats2026.map((team, i) => (
                <tr
                  key={team.team}
                  className={`border-b border-white/5 hover:bg-court-700/30 transition-colors ${
                    i < 2 ? "bg-blaze-500/5" : ""
                  }`}
                >
                  <td className="font-body text-sm text-chalk font-semibold px-2 py-2">{team.team}</td>
                  <td className="font-mono text-xs text-blaze-500 px-2">#{team.seed}</td>
                  <td className="font-mono text-xs text-chalk px-2">{team.wins}</td>
                  <td className="font-mono text-xs text-chalk px-2">{team.ppg}</td>
                  <td className="font-mono text-xs text-chalk px-2">{team.opp_ppg}</td>
                  <td className="font-mono text-xs px-2">
                    <span className={`${team.ppg - team.opp_ppg > 15 ? "text-green-400" : "text-chalk"}`}>
                      +{(team.ppg - team.opp_ppg).toFixed(1)}
                    </span>
                  </td>
                  <td className="px-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-court-700 rounded-full max-w-[80px]">
                        <div
                          className="h-full bg-blaze-500 rounded-full"
                          style={{ width: `${(team.path_difficulty / 10) * 100}%` }}
                        />
                      </div>
                      <span className="font-mono text-[10px] text-blaze-500/70">{team.path_difficulty}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
