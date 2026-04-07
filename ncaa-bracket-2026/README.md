# 🏀 NCAA March Madness 2026 — Bracket Analysis App

Interactive bracket visualization + ML-powered analytics for the 2026 NCAA Tournament.
Data sourced from the [Kaggle March Machine Learning Mania 2026](https://www.kaggle.com/competitions/march-machine-learning-mania-2026/data) dataset.

## ✨ Features

| Tab | Contents |
|-----|----------|
| **Bracket** | Full interactive 2026 bracket with real results (First Four → Championship) |
| **Analytics** | Championship matchup radar, conference performance, seed win rates, team stats |
| **Upset Tracker** | All 6 upsets ranked by impact with historical context |
| **ML Insights** | Kaggle dataset schema, XGBoost feature importance, model comparison, win probabilities |

## 🏆 2026 Tournament Highlights

- **Championship Tonight**: #1 Michigan vs #2 UConn (April 6, 8:50 PM ET, TBS)
- **Biggest Upset**: Iowa (9) eliminated defending champion Florida (1), 73-72
- **Drama of the Year**: UConn completed a **19-point comeback** vs Duke, Braylon Mullins' 35-foot buzzer-beater
- **Cinderella**: Illinois (3-seed) knocked out #2 Houston to reach the Final Four
- **Big Ten Dominance**: 3 of 4 Final Four teams from the Big Ten

## 🚀 Deploy to Vercel (3 steps)

### Option A — Vercel CLI (fastest)
```bash
npm i -g vercel
cd ncaa-bracket-2026
npm install
vercel --prod
```

### Option B — GitHub → Vercel (recommended)
1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repo → click **Deploy**

That's it. Zero configuration needed — `vercel.json` handles everything.

### Option C — Vercel Dashboard drag-and-drop
1. Zip the project folder
2. Drag to [vercel.com/new](https://vercel.com/new)
3. Deploy

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → Open http://localhost:3000

# Build for production
npm run build
npm start
```

## 📊 Kaggle Dataset Integration

The app uses statistics derived from the Kaggle dataset. To extend with live CSV data:

```bash
# Install Python analysis deps
pip install pandas numpy scikit-learn kaggle

# Download dataset (requires Kaggle API key)
kaggle competitions download -c march-machine-learning-mania-2026

# Run analysis script
python scripts/analyze.py
# Outputs: public/stats.json (consumed by the app)
```

### Key Dataset Files Used

| File | Purpose |
|------|---------|
| `MNCAATourneySeeds.csv` | Seed data for all teams |
| `MRegularSeasonDetailedResults.csv` | Box score stats for efficiency calculations |
| `MNCAATourneyCompactResults.csv` | Historical tournament outcomes |
| `MMasseyOrdinals.csv` | 150+ ranking systems for strength metrics |
| `MSampleSubmissionStage1.csv` | All 2026 possible matchup IDs |

### Submission Format
```
ID,Pred
2026_1163_1181,0.58
2026_1163_1234,0.71
...
```
`ID = 2026_TeamIdLow_TeamIdHigh`, `Pred = P(lower seed wins)`  
Evaluated via **Brier Score** (MSE).

## 🏗️ Architecture

```
ncaa-bracket-2026/
├── app/
│   ├── layout.tsx          # Root layout, metadata, fonts
│   ├── page.tsx            # Main page with tab navigation
│   └── globals.css         # Tailwind + custom animations
├── components/
│   ├── BracketView.tsx     # Interactive bracket (all 4 regions + Final Four)
│   ├── AnalyticsDashboard.tsx  # Recharts visualizations
│   ├── UpsetTracker.tsx    # Upset cards with impact meters
│   └── MLAnalysis.tsx      # Kaggle dataset + ML model analysis
├── lib/
│   └── tournamentData.ts   # All bracket data + historical stats
├── vercel.json             # Zero-config Vercel deployment
└── package.json
```

## 🎨 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + custom CSS animations
- **Charts**: Recharts (BarChart, RadarChart, ScatterChart)
- **Fonts**: Bebas Neue (display) · Outfit (body) · Space Mono (data)
- **Deploy**: Vercel

## 📝 License

MIT — built for the Kaggle March Machine Learning Mania 2026 competition.
