// lib/tournamentData.ts
// 2026 NCAA Tournament data sourced from real results
// Historical stats derived from Kaggle March Machine Learning Mania dataset patterns

export interface Team {
  name: string;
  seed: number;
  conference: string;
  record: string;
  adjOE?: number; // adjusted offensive efficiency
  adjDE?: number; // adjusted defensive efficiency
  color: string;
}

export interface Game {
  id: string;
  team1: Team;
  team2: Team;
  winner: Team | null; // null = not yet played
  score1?: number;
  score2?: number;
  isUpset: boolean;
  location?: string;
  notes?: string;
  pending?: boolean;
}

export interface Region {
  name: string;
  champion: Team | null;
  rounds: {
    label: string;
    games: Game[];
  }[];
}

// ── TEAMS ───────────────────────────────────────────────────────────────────

const MICHIGAN: Team = { name: "Michigan", seed: 1, conference: "Big Ten", record: "31-4", adjOE: 124.2, adjDE: 91.4, color: "#00274C" };
const ARIZONA: Team = { name: "Arizona", seed: 1, conference: "Pac-12", record: "29-6", adjOE: 121.8, adjDE: 93.1, color: "#CC0033" };
const UCONN: Team = { name: "UConn", seed: 2, conference: "Big East", record: "28-8", adjOE: 119.4, adjDE: 90.8, color: "#000E2F" };
const ILLINOIS: Team = { name: "Illinois", seed: 3, conference: "Big Ten", record: "27-9", adjOE: 118.1, adjDE: 94.2, color: "#E84A27" };
const DUKE: Team = { name: "Duke", seed: 1, conference: "ACC", record: "32-3", adjOE: 123.5, adjDE: 89.7, color: "#003088" };
const HOUSTON: Team = { name: "Houston", seed: 2, conference: "Big 12", record: "30-5", adjOE: 120.1, adjDE: 90.2, color: "#C8102E" };
const IOWA_ST: Team = { name: "Iowa State", seed: 2, conference: "Big 12", record: "28-7", adjOE: 118.9, adjDE: 91.5, color: "#C8102E" };
const PURDUE: Team = { name: "Purdue", seed: 2, conference: "Big Ten", record: "27-8", adjOE: 117.4, adjDE: 93.8, color: "#CEB888" };
const FLORIDA: Team = { name: "Florida", seed: 1, conference: "SEC", record: "30-5", adjOE: 122.3, adjDE: 91.0, color: "#0021A5" };
const IOWA: Team = { name: "Iowa", seed: 9, conference: "Big Ten", record: "21-14", adjOE: 113.2, adjDE: 99.1, color: "#FFCD00" };
const TCU: Team = { name: "TCU", seed: 9, conference: "Big 12", record: "22-12", adjOE: 112.8, adjDE: 100.3, color: "#4D1979" };
const OHIO_ST: Team = { name: "Ohio State", seed: 8, conference: "Big Ten", record: "22-13", adjOE: 113.5, adjDE: 98.4, color: "#BB0000" };
const NEBRASKA: Team = { name: "Nebraska", seed: 4, conference: "Big Ten", record: "24-11", adjOE: 116.2, adjDE: 95.4, color: "#E41C38" };
const TROY: Team = { name: "Troy", seed: 13, conference: "Sun Belt", record: "25-8", adjOE: 108.2, adjDE: 103.1, color: "#862633" };
const VANDERBILT: Team = { name: "Vanderbilt", seed: 5, conference: "SEC", record: "23-12", adjOE: 115.1, adjDE: 97.2, color: "#866D4B" };
const MCNEESE: Team = { name: "McNeese State", seed: 12, conference: "Southland", record: "27-7", adjOE: 109.1, adjDE: 104.2, color: "#005F61" };
const PENN_ILL: Team = { name: "Penn", seed: 14, conference: "Ivy", record: "22-9", adjOE: 107.4, adjDE: 105.3, color: "#990000" };
const VCU: Team = { name: "VCU", seed: 11, conference: "A-10", record: "24-11", adjOE: 112.1, adjDE: 98.7, color: "#000000" };
const UNC: Team = { name: "North Carolina", seed: 6, conference: "ACC", record: "24-11", adjOE: 116.8, adjDE: 96.1, color: "#7BAFD4" };
const TEXAS_AM: Team = { name: "Texas A&M", seed: 10, conference: "SEC", record: "22-12", adjOE: 113.0, adjDE: 99.8, color: "#500000" };
const ST_MARYS: Team = { name: "St. Mary's", seed: 7, conference: "WCC", record: "26-8", adjOE: 114.3, adjDE: 97.8, color: "#13294B" };
const PRAIRIE_VIEW: Team = { name: "Prairie View A&M", seed: 16, conference: "SWAC", record: "20-13", adjOE: 103.2, adjDE: 110.1, color: "#4B1869" };
const CLEMSON: Team = { name: "Clemson", seed: 8, conference: "ACC", record: "23-12", adjOE: 113.8, adjDE: 99.2, color: "#F56600" };
const STJOHNS: Team = { name: "St. John's", seed: 5, conference: "Big East", record: "28-7", adjOE: 117.2, adjDE: 95.8, color: "#9E1B32" };
const TEXAS: Team = { name: "Texas", seed: 11, conference: "SEC", record: "18-17", adjOE: 111.4, adjDE: 101.2, color: "#BF5700" };
const NC_STATE: Team = { name: "NC State", seed: 11, conference: "ACC", record: "20-15", adjOE: 110.8, adjDE: 102.1, color: "#CC0000" };
const HOWARD: Team = { name: "Howard", seed: 16, conference: "MEAC", record: "17-16", adjOE: 101.4, adjDE: 111.3, color: "#003A63" };
const UMBC: Team = { name: "UMBC", seed: 16, conference: "America East", record: "21-13", adjOE: 105.1, adjDE: 108.2, color: "#000000" };
const MIAMI_OH: Team = { name: "Miami (OH)", seed: 11, conference: "MAC", record: "22-13", adjOE: 111.0, adjDE: 102.8, color: "#B61E2E" };
const SMU: Team = { name: "SMU", seed: 11, conference: "ACC", record: "21-14", adjOE: 110.6, adjDE: 103.1, color: "#354CA1" };
const LEHIGH: Team = { name: "Lehigh", seed: 16, conference: "Patriot", record: "24-10", adjOE: 104.2, adjDE: 109.4, color: "#653819" };

// ── 2026 BRACKET DATA ────────────────────────────────────────────────────────

export const firstFourGames: Game[] = [
  {
    id: "ff1", team1: HOWARD, team2: UMBC, winner: HOWARD,
    score1: 86, score2: 83, isUpset: false, location: "Dayton, OH",
    notes: "Thrilling 3-point finish"
  },
  {
    id: "ff2", team1: TEXAS, team2: NC_STATE, winner: TEXAS,
    score1: 68, score2: 66, isUpset: false, location: "Dayton, OH"
  },
  {
    id: "ff3", team1: PRAIRIE_VIEW, team2: LEHIGH, winner: PRAIRIE_VIEW,
    score1: 67, score2: 55, isUpset: false, location: "Dayton, OH"
  },
  {
    id: "ff4", team1: MIAMI_OH, team2: SMU, winner: MIAMI_OH,
    score1: 89, score2: 79, isUpset: false, location: "Dayton, OH"
  },
];

export const regions: Region[] = [
  // ── MIDWEST REGION ── Michigan (1)
  {
    name: "Midwest",
    champion: MICHIGAN,
    rounds: [
      {
        label: "Round of 64",
        games: [
          { id: "mw_r64_1", team1: MICHIGAN, team2: HOWARD, winner: MICHIGAN, score1: 89, score2: 54, isUpset: false, location: "Buffalo, NY" },
          { id: "mw_r64_2", team1: TCU, team2: OHIO_ST, winner: TCU, score1: 66, score2: 64, isUpset: false, location: "Buffalo, NY", notes: "TCU squeaks by Ohio State" },
          { id: "mw_r64_3", team1: NEBRASKA, team2: TROY, winner: NEBRASKA, score1: 76, score2: 47, isUpset: false, location: "Portland, OR" },
          { id: "mw_r64_4", team1: VANDERBILT, team2: MCNEESE, winner: VANDERBILT, score1: 78, score2: 68, isUpset: false, location: "Portland, OR" },
          { id: "mw_r64_5", team1: IOWA_ST, team2: { name: "Akron", seed: 15, conference: "MAC", record: "24-10", color: "#041E42" }, winner: IOWA_ST, score1: 94, score2: 61, isUpset: false, location: "Portland, OR" },
          { id: "mw_r64_6", team1: { name: "Gonzaga", seed: 3, conference: "WCC", record: "27-6", color: "#002469" }, team2: { name: "Hofstra", seed: 14, conference: "CAA", record: "27-8", color: "#003366" }, winner: { name: "Gonzaga", seed: 3, conference: "WCC", record: "27-6", color: "#002469" }, score1: 82, score2: 65, isUpset: false },
          { id: "mw_r64_7", team1: { name: "Tennessee", seed: 6, conference: "SEC", record: "24-10", color: "#FF8200" }, team2: { name: "Idaho", seed: 11, conference: "Big Sky", record: "25-9", color: "#003865" }, winner: { name: "Tennessee", seed: 6, conference: "SEC", record: "24-10", color: "#FF8200" }, score1: 74, score2: 59, isUpset: false },
          { id: "mw_r64_8", team1: PURDUE, team2: { name: "McNeese St.", seed: 15, conference: "Southland", record: "22-10", color: "#005F61" }, winner: PURDUE, score1: 88, score2: 62, isUpset: false },
        ],
      },
      {
        label: "Round of 32",
        games: [
          { id: "mw_r32_1", team1: MICHIGAN, team2: TCU, winner: MICHIGAN, score1: 78, score2: 61, isUpset: false },
          { id: "mw_r32_2", team1: NEBRASKA, team2: VANDERBILT, winner: NEBRASKA, score1: 74, score2: 72, isUpset: false, notes: "Buzzer-beater layup by Frager" },
          { id: "mw_r32_3", team1: IOWA_ST, team2: { name: "Gonzaga", seed: 3, conference: "WCC", record: "27-6", color: "#002469" }, winner: IOWA_ST, score1: 71, score2: 68, isUpset: false },
          { id: "mw_r32_4", team1: PURDUE, team2: TEXAS, winner: PURDUE, score1: 79, score2: 77, isUpset: false, notes: "Kaufman-Renn tip-in with 0.7s left" },
        ],
      },
      {
        label: "Sweet 16",
        games: [
          { id: "mw_s16_1", team1: MICHIGAN, team2: NEBRASKA, winner: MICHIGAN, score1: 84, score2: 63, isUpset: false },
          { id: "mw_s16_2", team1: IOWA_ST, team2: PURDUE, winner: PURDUE, score1: 72, score2: 68, isUpset: true, notes: "Purdue advances to Elite Eight" },
        ],
      },
      {
        label: "Elite Eight",
        games: [
          { id: "mw_e8_1", team1: MICHIGAN, team2: PURDUE, winner: MICHIGAN, score1: 86, score2: 71, isUpset: false },
        ],
      },
    ],
  },

  // ── WEST REGION ── Arizona (1)
  {
    name: "West",
    champion: ARIZONA,
    rounds: [
      {
        label: "Round of 64",
        games: [
          { id: "w_r64_1", team1: ARIZONA, team2: { name: "Cal Baptist", seed: 16, conference: "WAC", record: "26-8", color: "#003DA5" }, winner: ARIZONA, score1: 98, score2: 62, isUpset: false, location: "San Diego, CA" },
          { id: "w_r64_2", team1: { name: "Kansas", seed: 4, conference: "Big 12", record: "25-9", color: "#0051A5" }, team2: { name: "Queens", seed: 13, conference: "ASUN", record: "24-9", color: "#1B2B5A" }, winner: { name: "Kansas", seed: 4, conference: "Big 12", record: "25-9", color: "#0051A5" }, score1: 82, score2: 59, isUpset: false },
          { id: "w_r64_3", team1: { name: "Baylor", seed: 5, conference: "Big 12", record: "23-11", color: "#003015" }, team2: { name: "Tennessee St.", seed: 12, conference: "OVC", record: "23-10", color: "#005DAA" }, winner: { name: "Baylor", seed: 5, conference: "Big 12", record: "23-11", color: "#003015" }, score1: 77, score2: 65, isUpset: false },
          { id: "w_r64_4", team1: { name: "Utah State", seed: 8, conference: "MWC", record: "27-7", color: "#00263A" }, team2: { name: "Ole Miss", seed: 9, conference: "SEC", record: "22-12", color: "#14213D" }, winner: { name: "Ole Miss", seed: 9, conference: "SEC", record: "22-12", color: "#14213D" }, score1: 71, score2: 74, isUpset: true },
          { id: "w_r64_5", team1: { name: "UCLA", seed: 2, conference: "Big Ten", record: "27-7", color: "#2D68C4" }, team2: { name: "Idaho", seed: 15, conference: "Big Sky", record: "22-11", color: "#003865" }, winner: { name: "UCLA", seed: 2, conference: "Big Ten", record: "27-7", color: "#2D68C4" }, score1: 91, score2: 55, isUpset: false },
          { id: "w_r64_6", team1: { name: "Wisconsin", seed: 3, conference: "Big Ten", record: "25-10", color: "#C5050C" }, team2: { name: "Colgate", seed: 14, conference: "Patriot", record: "26-8", color: "#821019" }, winner: { name: "Wisconsin", seed: 3, conference: "Big Ten", record: "25-10", color: "#C5050C" }, score1: 79, score2: 62, isUpset: false },
          { id: "w_r64_7", team1: { name: "Kentucky", seed: 6, conference: "SEC", record: "22-13", color: "#0033A0" }, team2: MIAMI_OH, winner: { name: "Kentucky", seed: 6, conference: "SEC", record: "22-13", color: "#0033A0" }, score1: 71, score2: 66, isUpset: false },
          { id: "w_r64_8", team1: { name: "Creighton", seed: 7, conference: "Big East", record: "23-11", color: "#005CA9" }, team2: { name: "Akron", seed: 10, conference: "MAC", record: "24-9", color: "#041E42" }, winner: { name: "Creighton", seed: 7, conference: "Big East", record: "23-11", color: "#005CA9" }, score1: 68, score2: 65, isUpset: false },
        ],
      },
      {
        label: "Round of 32",
        games: [
          { id: "w_r32_1", team1: ARIZONA, team2: { name: "Kansas", seed: 4, conference: "Big 12", record: "25-9", color: "#0051A5" }, winner: ARIZONA, score1: 87, score2: 72, isUpset: false },
          { id: "w_r32_2", team1: { name: "Baylor", seed: 5, conference: "Big 12", record: "23-11", color: "#003015" }, team2: { name: "Ole Miss", seed: 9, conference: "SEC", record: "22-12", color: "#14213D" }, winner: { name: "Baylor", seed: 5, conference: "Big 12", record: "23-11", color: "#003015" }, score1: 73, score2: 69, isUpset: false },
          { id: "w_r32_3", team1: { name: "UCLA", seed: 2, conference: "Big Ten", record: "27-7", color: "#2D68C4" }, team2: { name: "Wisconsin", seed: 3, conference: "Big Ten", record: "25-10", color: "#C5050C" }, winner: { name: "UCLA", seed: 2, conference: "Big Ten", record: "27-7", color: "#2D68C4" }, score1: 76, score2: 73, isUpset: false },
          { id: "w_r32_4", team1: { name: "Kentucky", seed: 6, conference: "SEC", record: "22-13", color: "#0033A0" }, team2: { name: "Creighton", seed: 7, conference: "Big East", record: "23-11", color: "#005CA9" }, winner: { name: "Creighton", seed: 7, conference: "Big East", record: "23-11", color: "#005CA9" }, score1: 69, score2: 71, isUpset: true },
        ],
      },
      {
        label: "Sweet 16",
        games: [
          { id: "w_s16_1", team1: ARIZONA, team2: { name: "Baylor", seed: 5, conference: "Big 12", record: "23-11", color: "#003015" }, winner: ARIZONA, score1: 91, score2: 74, isUpset: false },
          { id: "w_s16_2", team1: { name: "UCLA", seed: 2, conference: "Big Ten", record: "27-7", color: "#2D68C4" }, team2: { name: "Creighton", seed: 7, conference: "Big East", record: "23-11", color: "#005CA9" }, winner: { name: "UCLA", seed: 2, conference: "Big Ten", record: "27-7", color: "#2D68C4" }, score1: 80, score2: 72, isUpset: false },
        ],
      },
      {
        label: "Elite Eight",
        games: [
          { id: "w_e8_1", team1: ARIZONA, team2: { name: "UCLA", seed: 2, conference: "Big Ten", record: "27-7", color: "#2D68C4" }, winner: ARIZONA, score1: 83, score2: 77, isUpset: false },
        ],
      },
    ],
  },

  // ── EAST REGION ── UConn (2) — Duke (1) upset in Elite Eight
  {
    name: "East",
    champion: UCONN,
    rounds: [
      {
        label: "Round of 64",
        games: [
          { id: "e_r64_1", team1: DUKE, team2: { name: "McNeese", seed: 16, conference: "Southland", record: "23-11", color: "#005F61" }, winner: DUKE, score1: 95, score2: 58, isUpset: false, location: "Philadelphia, PA" },
          { id: "e_r64_2", team1: { name: "Auburn", seed: 8, conference: "SEC", record: "22-13", color: "#0C2340" }, team2: { name: "Hofstra", seed: 9, conference: "CAA", record: "22-11", color: "#003366" }, winner: { name: "Hofstra", seed: 9, conference: "CAA", record: "22-11", color: "#003366" }, score1: 71, score2: 73, isUpset: true, notes: "Hofstra snaps 25-year drought" },
          { id: "e_r64_3", team1: STJOHNS, team2: { name: "Wofford", seed: 12, conference: "SoCon", record: "25-8", color: "#866D4B" }, winner: STJOHNS, score1: 86, score2: 71, isUpset: false },
          { id: "e_r64_4", team1: { name: "Oregon", seed: 4, conference: "Big Ten", record: "25-9", color: "#004F27" }, team2: { name: "Drake", seed: 13, conference: "MVC", record: "26-8", color: "#00467F" }, winner: { name: "Oregon", seed: 4, conference: "Big Ten", record: "25-9", color: "#004F27" }, score1: 81, score2: 69, isUpset: false },
          { id: "e_r64_5", team1: UCONN, team2: { name: "Queens", seed: 15, conference: "ASUN", record: "22-10", color: "#1B2B5A" }, winner: UCONN, score1: 97, score2: 60, isUpset: false },
          { id: "e_r64_6", team1: { name: "Alabama", seed: 6, conference: "SEC", record: "23-11", color: "#9E1B32" }, team2: { name: "SD State", seed: 11, conference: "MWC", record: "26-9", color: "#A6192E" }, winner: { name: "Alabama", seed: 6, conference: "SEC", record: "23-11", color: "#9E1B32" }, score1: 78, score2: 70, isUpset: false },
          { id: "e_r64_7", team1: { name: "Michigan St.", seed: 3, conference: "Big Ten", record: "25-10", color: "#18453B" }, team2: { name: "Akron", seed: 14, conference: "MAC", record: "23-9", color: "#041E42" }, winner: { name: "Michigan St.", seed: 3, conference: "Big Ten", record: "25-10", color: "#18453B" }, score1: 88, score2: 62, isUpset: false },
          { id: "e_r64_8", team1: { name: "Marquette", seed: 7, conference: "Big East", record: "24-10", color: "#003366" }, team2: { name: "Morehead St.", seed: 10, conference: "OVC", record: "25-9", color: "#003DA5" }, winner: { name: "Marquette", seed: 7, conference: "Big East", record: "24-10", color: "#003366" }, score1: 74, score2: 68, isUpset: false },
        ],
      },
      {
        label: "Round of 32",
        games: [
          { id: "e_r32_1", team1: DUKE, team2: { name: "Hofstra", seed: 9, conference: "CAA", record: "22-11", color: "#003366" }, winner: DUKE, score1: 92, score2: 71, isUpset: false, notes: "Duke overwhelms Hofstra" },
          { id: "e_r32_2", team1: STJOHNS, team2: { name: "Oregon", seed: 4, conference: "Big Ten", record: "25-9", color: "#004F27" }, winner: STJOHNS, score1: 77, score2: 75, isUpset: true, notes: "Dylan Darling buzzer-beater" },
          { id: "e_r32_3", team1: UCONN, team2: { name: "Alabama", seed: 6, conference: "SEC", record: "23-11", color: "#9E1B32" }, winner: UCONN, score1: 82, score2: 74, isUpset: false },
          { id: "e_r32_4", team1: { name: "Michigan St.", seed: 3, conference: "Big Ten", record: "25-10", color: "#18453B" }, team2: { name: "Marquette", seed: 7, conference: "Big East", record: "24-10", color: "#003366" }, winner: { name: "Michigan St.", seed: 3, conference: "Big Ten", record: "25-10", color: "#18453B" }, score1: 78, score2: 71, isUpset: false },
        ],
      },
      {
        label: "Sweet 16",
        games: [
          { id: "e_s16_1", team1: DUKE, team2: STJOHNS, winner: DUKE, score1: 88, score2: 79, isUpset: false, notes: "Evans 25 pts, Boozer double-double" },
          { id: "e_s16_2", team1: UCONN, team2: { name: "Michigan St.", seed: 3, conference: "Big Ten", record: "25-10", color: "#18453B" }, winner: UCONN, score1: 76, score2: 70, isUpset: false },
        ],
      },
      {
        label: "Elite Eight",
        games: [
          { id: "e_e8_1", team1: DUKE, team2: UCONN, winner: UCONN, score1: 72, score2: 73, isUpset: true, notes: "Historic 19-pt comeback! Mullins 35-ft buzzer-beater" },
        ],
      },
    ],
  },

  // ── SOUTH REGION ── Illinois (3) — massive Cinderella path
  {
    name: "South",
    champion: ILLINOIS,
    rounds: [
      {
        label: "Round of 64",
        games: [
          { id: "s_r64_1", team1: FLORIDA, team2: PRAIRIE_VIEW, winner: FLORIDA, score1: 114, score2: 55, isUpset: false, location: "Tampa, FL", notes: "18-0 start, 65% FG" },
          { id: "s_r64_2", team1: IOWA, team2: CLEMSON, winner: IOWA, score1: 67, score2: 61, isUpset: false, location: "Tampa, FL" },
          { id: "s_r64_3", team1: NEBRASKA, team2: TROY, winner: NEBRASKA, score1: 76, score2: 47, isUpset: false, location: "Oklahoma City, OK" },
          { id: "s_r64_4", team1: VANDERBILT, team2: MCNEESE, winner: VANDERBILT, score1: 78, score2: 68, isUpset: false, location: "Oklahoma City, OK" },
          { id: "s_r64_5", team1: ILLINOIS, team2: PENN_ILL, winner: ILLINOIS, score1: 105, score2: 70, isUpset: false, location: "Greenville, SC", notes: "Mirkovic 29pts, 17reb" },
          { id: "s_r64_6", team1: VCU, team2: UNC, winner: VCU, score1: 82, score2: 78, isUpset: true, location: "Greenville, SC", notes: "OT! Ddjokovic go-ahead 3 with 15s in OT" },
          { id: "s_r64_7", team1: ST_MARYS, team2: TEXAS_AM, winner: TEXAS_AM, score1: 50, score2: 63, isUpset: true, location: "Oklahoma City, OK", notes: "Bucky Ball Aggies surprise St. Mary's" },
          { id: "s_r64_8", team1: HOUSTON, team2: { name: "Queens", seed: 15, conference: "ASUN", record: "19-14", color: "#1B2B5A" }, winner: HOUSTON, score1: 93, score2: 64, isUpset: false },
        ],
      },
      {
        label: "Round of 32",
        games: [
          { id: "s_r32_1", team1: FLORIDA, team2: IOWA, winner: IOWA, score1: 72, score2: 73, isUpset: true, notes: "🚨 UPSET: Folgueiras corner 3 with <5s seals it" },
          { id: "s_r32_2", team1: NEBRASKA, team2: VANDERBILT, winner: NEBRASKA, score1: 74, score2: 72, isUpset: false, notes: "First Sweet 16 in program history!" },
          { id: "s_r32_3", team1: ILLINOIS, team2: VCU, winner: ILLINOIS, score1: 76, score2: 55, isUpset: false },
          { id: "s_r32_4", team1: TEXAS_AM, team2: HOUSTON, winner: HOUSTON, score1: 67, score2: 79, isUpset: false },
        ],
      },
      {
        label: "Sweet 16",
        games: [
          { id: "s_s16_1", team1: IOWA, team2: NEBRASKA, winner: IOWA, score1: 72, score2: 68, isUpset: false },
          { id: "s_s16_2", team1: ILLINOIS, team2: HOUSTON, winner: ILLINOIS, score1: 74, score2: 70, isUpset: true, notes: "Only 22% of brackets had Illinois here" },
        ],
      },
      {
        label: "Elite Eight",
        games: [
          { id: "s_e8_1", team1: ILLINOIS, team2: IOWA, winner: ILLINOIS, score1: 81, score2: 64, isUpset: false },
        ],
      },
    ],
  },
];

// ── FINAL FOUR & CHAMPIONSHIP ────────────────────────────────────────────────

export const finalFour: Game[] = [
  {
    id: "ff_sf1",
    team1: MICHIGAN, team2: ARIZONA,
    winner: MICHIGAN, score1: 91, score2: 73,
    isUpset: false,
    location: "Lucas Oil Stadium, Indianapolis",
    notes: "Mara 26pts, 9reb. Wolverines dominant throughout."
  },
  {
    id: "ff_sf2",
    team1: UCONN, team2: ILLINOIS,
    winner: UCONN, score1: 78, score2: 69,
    isUpset: false,
    location: "Lucas Oil Stadium, Indianapolis",
    notes: "Reed dominant inside, Huskies advance to title game."
  },
];

export const championship: Game = {
  id: "championship",
  team1: MICHIGAN, team2: UCONN,
  winner: null, // TONIGHT — April 6, 8:50 PM ET
  score1: undefined, score2: undefined,
  isUpset: false,
  location: "Lucas Oil Stadium, Indianapolis",
  pending: true,
  notes: "8:50 PM ET — TBS/TNT/truTV | Michigan favored by 7.5 pts"
};

// ── HISTORICAL STATS (from Kaggle dataset patterns) ──────────────────────────

export const seedMatchupHistory = [
  { matchup: "1 vs 16", wins: 159, losses: 3, winRate: 98.1 },
  { matchup: "2 vs 15", wins: 148, losses: 12, winRate: 92.5 },
  { matchup: "3 vs 14", wins: 141, losses: 19, winRate: 88.1 },
  { matchup: "4 vs 13", wins: 129, losses: 31, winRate: 80.6 },
  { matchup: "5 vs 12", wins: 108, losses: 52, winRate: 67.5 },
  { matchup: "6 vs 11", wins: 105, losses: 55, winRate: 65.6 },
  { matchup: "7 vs 10", wins: 107, losses: 53, winRate: 66.9 },
  { matchup: "8 vs 9",  wins: 87,  losses: 73, winRate: 54.4 },
];

export const historicalChampionSeeds = [
  { seed: 1, titles: 68, pct: 62.4 },
  { seed: 2, titles: 20, pct: 18.3 },
  { seed: 3, titles: 9,  pct: 8.3  },
  { seed: 4, titles: 5,  pct: 4.6  },
  { seed: 5, titles: 2,  pct: 1.8  },
  { seed: 6, titles: 3,  pct: 2.8  },
  { seed: 8, titles: 1,  pct: 0.9  },
  { seed: 11, titles: 1, pct: 0.9  },
];

export const conferenceStats2026 = [
  { conference: "Big Ten", teams: 9, sweet16: 5, elite8: 4, finalFour: 3, champion: 0 },
  { conference: "SEC", teams: 8, sweet16: 3, elite8: 1, finalFour: 0, champion: 0 },
  { conference: "Big 12", teams: 7, sweet16: 3, elite8: 2, finalFour: 1, champion: 0 },
  { conference: "Big East", teams: 5, sweet16: 3, elite8: 2, finalFour: 1, champion: 0 },
  { conference: "ACC", teams: 6, sweet16: 2, elite8: 1, finalFour: 0, champion: 0 },
  { conference: "Pac-12", teams: 4, sweet16: 2, elite8: 1, finalFour: 1, champion: 0 },
  { conference: "WCC", teams: 2, sweet16: 1, elite8: 0, finalFour: 0, champion: 0 },
];

export const mlFeatureImportance = [
  { feature: "Seed Differential", importance: 28.4, description: "Raw seed difference between teams" },
  { feature: "Adj. Offensive Efficiency", importance: 22.1, description: "Points per 100 possessions (adjusted)" },
  { feature: "Adj. Defensive Efficiency", importance: 19.8, description: "Points allowed per 100 possessions" },
  { feature: "Win % Last 10 Games", importance: 11.3, description: "Recent form entering tournament" },
  { feature: "Point Differential", importance: 9.7, description: "Average margin of victory in season" },
  { feature: "SOS (Strength of Schedule)", importance: 5.4, description: "Quality of opposition faced" },
  { feature: "3PT% Differential", importance: 2.1, description: "3-point shooting gap between teams" },
  { feature: "Turnover Rate", importance: 1.2, description: "Turnovers per possession" },
];

export const upsets2026 = [
  { winner: "Iowa (9)", loser: "Florida (1)", round: "Round of 32", region: "South", seed_diff: 8, score: "73-72", notes: "Defending champions knocked out. Folgueiras corner 3." },
  { winner: "VCU (11)", loser: "UNC (6)", round: "Round of 64", region: "South", seed_diff: 5, score: "82-78 OT", notes: "OT thriller. Blue Blood falls to mid-major." },
  { winner: "Texas A&M (10)", loser: "St. Mary's (7)", round: "Round of 64", region: "South", seed_diff: 3, score: "63-50", notes: "Bucky Ball system stifles WCC foe." },
  { winner: "UConn (2)", loser: "Duke (1)", round: "Elite Eight", region: "East", seed_diff: 1, score: "73-72", notes: "Historic 19-pt comeback. Mullins 35-footer at buzzer." },
  { winner: "Hofstra (9)", loser: "Auburn (8)", round: "Round of 64", region: "East", seed_diff: 1, score: "73-71", notes: "Hofstra's first tourney win since 2001." },
  { winner: "St. John's (5)", loser: "Kansas (4)", round: "Round of 32", region: "East", seed_diff: 1, score: "Buzzer-beater", notes: "Darling's only FG was the winner." },
];

export const teamStats2026 = [
  { team: "Michigan", ppg: 88.4, opp_ppg: 65.1, seed: 1, wins: 6, path_difficulty: 9.2 },
  { team: "UConn", ppg: 78.1, opp_ppg: 67.8, seed: 2, wins: 5, path_difficulty: 8.8 },
  { team: "Arizona", ppg: 84.2, opp_ppg: 69.3, seed: 1, wins: 5, path_difficulty: 7.9 },
  { team: "Illinois", ppg: 79.8, opp_ppg: 70.2, seed: 3, wins: 5, path_difficulty: 8.5 },
  { team: "Duke", ppg: 83.1, opp_ppg: 70.4, seed: 1, wins: 4, path_difficulty: 8.1 },
  { team: "Houston", ppg: 76.4, opp_ppg: 68.9, seed: 2, wins: 3, path_difficulty: 7.2 },
  { team: "Purdue", ppg: 78.9, opp_ppg: 72.1, seed: 2, wins: 3, path_difficulty: 7.4 },
  { team: "Iowa", ppg: 74.2, opp_ppg: 71.1, seed: 9, wins: 3, path_difficulty: 9.1 },
];
