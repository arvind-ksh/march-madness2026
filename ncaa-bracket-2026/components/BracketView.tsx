"use client";
import { useState } from "react";
import { regions, firstFourGames, finalFour, championship } from "@/lib/tournamentData";
import type { Game, Team } from "@/lib/tournamentData";

function TeamRow({
  team,
  isWinner,
  score,
  isUpset,
  pending,
}: {
  team: Team;
  isWinner: boolean;
  score?: number;
  isUpset?: boolean;
  pending?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between px-2 py-1.5 transition-all ${
        pending
          ? "opacity-60"
          : isWinner
          ? "bg-court-600/60"
          : "opacity-40"
      }`}
    >
      <div className="flex items-center gap-1.5 min-w-0">
        <span
          className={`font-mono text-[10px] w-4 text-center shrink-0 ${
            isWinner ? "text-blaze-500 font-bold" : "text-muted"
          }`}
        >
          {team.seed}
        </span>
        <div
          className="w-1 h-4 rounded-full shrink-0"
          style={{ backgroundColor: team.color + "CC" }}
        />
        <span
          className={`font-body text-xs truncate ${
            isWinner ? "text-chalk font-semibold" : "text-muted"
          }`}
        >
          {team.name}
        </span>
        {isUpset && isWinner && (
          <span className="text-[9px] text-red-400 font-bold uppercase shrink-0">★</span>
        )}
      </div>
      {score !== undefined && (
        <span
          className={`font-mono text-xs ml-1 shrink-0 ${
            isWinner ? "text-blaze-500 font-bold" : "text-muted"
          }`}
        >
          {score}
        </span>
      )}
    </div>
  );
}

function GameCard({ game, compact = false }: { game: Game; compact?: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative rounded-lg overflow-hidden border transition-all cursor-default ${
        game.pending
          ? "border-blaze-500/50 bg-court-800 shadow-lg shadow-blaze-500/20"
          : game.isUpset
          ? "border-red-500/40 bg-court-800 upset-glow"
          : "border-white/10 bg-court-800"
      } ${hovered && !game.pending ? "border-blaze-500/40 shadow-md" : ""}`}
    >
      {game.pending && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blaze-600 via-blaze-400 to-blaze-600 shimmer" />
      )}
      {game.isUpset && !game.pending && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-red-500" />
      )}

      <TeamRow
        team={game.team1}
        isWinner={game.winner?.name === game.team1.name}
        score={game.score1}
        isUpset={game.isUpset}
        pending={game.pending}
      />
      <div className="h-px bg-white/5 mx-2" />
      <TeamRow
        team={game.team2}
        isWinner={game.winner?.name === game.team2.name}
        score={game.score2}
        isUpset={game.isUpset}
        pending={game.pending}
      />

      {hovered && game.notes && (
        <div className="px-2 pb-1.5">
          <p className="text-[9px] text-blaze-400/80 font-mono italic truncate">{game.notes}</p>
        </div>
      )}
      {game.pending && (
        <div className="px-2 pb-1.5 text-[9px] font-mono text-blaze-500/70 text-center">
          {game.notes}
        </div>
      )}
    </div>
  );
}

function RegionBracket({ region }: { region: typeof regions[0] }) {
  const roundLabels = ["R64", "R32", "S16", "E8"];

  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-1 h-8 bg-blaze-500 rounded-full" />
        <div>
          <h3 className="font-display text-2xl text-chalk tracking-wide">
            {region.name.toUpperCase()} REGION
          </h3>
          {region.champion && (
            <p className="font-mono text-xs text-blaze-500">
              Champion: #{region.champion.seed} {region.champion.name}
            </p>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="flex gap-4 min-w-max">
          {region.rounds.map((round, ri) => (
            <div key={round.label} className="flex flex-col gap-2">
              <span className="font-mono text-[10px] text-muted uppercase tracking-widest text-center">
                {roundLabels[ri]}
              </span>
              <div
                className="flex flex-col gap-2 justify-around"
                style={{ height: `${Math.max(4, region.rounds[0].games.length) * 56}px` }}
              >
                {round.games.map((game) => (
                  <div key={game.id} className="w-48">
                    <GameCard game={game} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BracketView() {
  return (
    <div className="space-y-6">
      {/* First Four */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-display text-xl text-muted tracking-wide">FIRST FOUR</span>
          <div className="flex-1 h-px bg-white/5" />
          <span className="font-mono text-xs text-muted">Dayton, OH · Mar 17–18</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {firstFourGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>

      {/* Regional Brackets */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {regions.map((region) => (
          <RegionBracket key={region.name} region={region} />
        ))}
      </div>

      {/* Final Four + Championship */}
      <div className="glass rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">🏆</span>
          <h3 className="font-display text-3xl text-chalk tracking-wide">FINAL FOUR & CHAMPIONSHIP</h3>
          <div className="flex-1 h-px bg-blaze-500/20" />
          <span className="font-mono text-xs text-muted">Lucas Oil Stadium, Indianapolis</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* Semifinal 1 */}
          <div className="w-56">
            <p className="font-mono text-[10px] text-muted uppercase tracking-widest text-center mb-2">
              Semifinal 1 · Apr 4
            </p>
            <GameCard game={finalFour[0]} />
          </div>

          {/* Arrow + Championship */}
          <div className="flex flex-col items-center">
            <div className="flex sm:flex-col items-center gap-2 mb-2">
              <span className="text-blaze-500/40 text-2xl hidden sm:block">↓</span>
              <span className="text-blaze-500/40 text-xl hidden sm:block">↓</span>
            </div>
            <div className="w-64">
              <p className="font-mono text-[10px] text-blaze-500 uppercase tracking-widest text-center mb-2">
                🏆 NATIONAL CHAMPIONSHIP · APR 6
              </p>
              <GameCard game={championship} />
            </div>
          </div>

          {/* Semifinal 2 */}
          <div className="w-56">
            <p className="font-mono text-[10px] text-muted uppercase tracking-widest text-center mb-2">
              Semifinal 2 · Apr 4
            </p>
            <GameCard game={finalFour[1]} />
          </div>
        </div>

        {/* Path summary */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          {[
            { team: "Michigan", seed: 1, path: ["Howard (16)", "TCU (9)", "Nebraska (4)", "Purdue (2)", "Arizona (1)"], ppg: 88.4, opp: 65.1, color: "#00274C" },
            { team: "UConn", seed: 2, path: ["Queens (15)", "Alabama (6)", "Michigan St (3)", "Duke (1) ⚡", "Illinois (3)"], ppg: 78.1, opp: 67.8, color: "#000E2F" },
          ].map((team) => (
            <div key={team.team} className="bg-court-700/40 rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: team.color }} />
                <span className="font-display text-xl text-chalk">#{team.seed} {team.team.toUpperCase()}</span>
                <span className="font-mono text-xs text-blaze-500 ml-auto">{team.ppg} PPG</span>
              </div>
              <div className="space-y-1">
                {team.path.map((opp, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-muted w-16">
                      {["R64", "R32", "S16", "E8", "F4"][i]}
                    </span>
                    <div className="flex-1 h-px bg-white/5" />
                    <span className={`font-mono text-[10px] ${opp.includes("⚡") ? "text-red-400" : "text-chalk/70"}`}>
                      def. {opp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
