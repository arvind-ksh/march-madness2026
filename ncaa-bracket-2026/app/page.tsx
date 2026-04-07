"use client";
import { useState } from "react";
import BracketView from "@/components/BracketView";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import UpsetTracker from "@/components/UpsetTracker";
import MLAnalysis from "@/components/MLAnalysis";
import { championship } from "@/lib/tournamentData";

const tabs = [
  { id: "bracket", label: "Bracket", icon: "🏀" },
  { id: "analytics", label: "Analytics", icon: "📊" },
  { id: "upsets", label: "Upset Tracker", icon: "⚡" },
  { id: "ml", label: "ML Insights", icon: "🤖" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("bracket");

  return (
    <div className="relative min-h-screen">
      {/* Background grid */}
      <div
        className="fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Hero Header */}
      <header className="relative z-10 border-b border-blaze-500/20 bg-court-900/80 backdrop-blur-xl">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-4xl">🏆</span>
                <div>
                  <h1 className="font-display text-4xl sm:text-5xl text-chalk tracking-wider leading-none">
                    MARCH MADNESS
                  </h1>
                  <p className="font-mono text-blaze-500 text-xs tracking-[0.3em] uppercase mt-1">
                    2026 NCAA Tournament · Bracket Analysis
                  </p>
                </div>
              </div>
            </div>

            {/* Live Championship Banner */}
            <div className="glass rounded-xl px-4 py-3 shimmer border-blaze-500/40 border">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-red-500 live-dot" />
                <span className="font-mono text-xs text-red-400 uppercase tracking-widest">LIVE TONIGHT</span>
              </div>
              <div className="font-display text-xl text-chalk tracking-wide">
                #1 MICHIGAN{" "}
                <span className="text-blaze-500">vs</span>
                {" "}#2 UCONN
              </div>
              <div className="font-mono text-xs text-muted mt-0.5">
                8:50 PM ET · TBS · Lucas Oil Stadium · Michigan -7.5
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-4 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-blaze-500 text-court-950 font-bold shadow-lg shadow-blaze-500/30"
                    : "text-muted hover:text-chalk hover:bg-court-700"
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 max-w-screen-2xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === "bracket" && <BracketView />}
        {activeTab === "analytics" && <AnalyticsDashboard />}
        {activeTab === "upsets" && <UpsetTracker />}
        {activeTab === "ml" && <MLAnalysis />}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 mt-12 py-6 text-center">
        <p className="font-mono text-xs text-muted/50">
          Data sourced from{" "}
          <a
            href="https://www.kaggle.com/competitions/march-machine-learning-mania-2026/data"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blaze-500/70 hover:text-blaze-500 transition-colors"
          >
            Kaggle March Machine Learning Mania 2026
          </a>
          {" "}· Built with Next.js · Deployed on Vercel
        </p>
      </footer>
    </div>
  );
}
