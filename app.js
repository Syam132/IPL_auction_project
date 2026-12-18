const DEFAULT_PURSE = 125.0;
const MIN_SQUAD = 18;
const MAX_SQUAD = 25;
const MAX_OVERSEAS = 8;
const MAX_RETENTIONS = 6;
const MAX_OVERSEAS_RETENTIONS = 2;
const RETENTION_HIKE = 2.0;
const CIRCLE_CIRCUMFERENCE = 176;

const INITIAL_TEAMS = [
  { id: 0, code: "CSK", name: "Chennai Super Kings", key: "0" },
  { id: 1, code: "MI", name: "Mumbai Indians", key: "1" },
  { id: 2, code: "RCB", name: "Royal Challengers Bengaluru", key: "2" },
  { id: 3, code: "KKR", name: "Kolkata Knight Riders", key: "3" },
  { id: 4, code: "SRH", name: "Sunrisers Hyderabad", key: "4" },
  { id: 5, code: "RR", name: "Rajasthan Royals", key: "5" },
  { id: 6, code: "DC", name: "Delhi Capitals", key: "6" },
  { id: 7, code: "PBKS", name: "Punjab Kings", key: "7" },
  { id: 8, code: "GT", name: "Gujarat Titans", key: "8" },
  { id: 9, code: "LSG", name: "Lucknow Super Giants", key: "9" }
];

// Verified IPL 2026 & career player data
const BASE_PLAYERS = [
  {
    "id": 1,
    "rank": 1,
    "name": "Vaibhav Sooryavanshi",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BAT",
    "matches": 16,
    "runs": 776,
    "wickets": 0,
    "sr": 237.31,
    "avg": 48.5,
    "basePrice": 2.0
  },
  {
    "id": 2,
    "rank": 2,
    "name": "Shubman Gill",
    "prevTeam": "GT",
    "overseas": false,
    "role": "BAT",
    "matches": 16,
    "runs": 732,
    "wickets": 0,
    "sr": 163.03,
    "avg": 45.75,
    "basePrice": 2.0
  },
  {
    "id": 3,
    "rank": 3,
    "name": "Sai Sudharsan",
    "prevTeam": "GT",
    "overseas": false,
    "role": "BAT",
    "matches": 17,
    "runs": 721,
    "wickets": 0,
    "sr": 157.77,
    "avg": 45.06,
    "basePrice": 2.0
  },
  {
    "id": 4,
    "rank": 4,
    "name": "Virat Kohli",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "BAT",
    "matches": 16,
    "runs": 675,
    "wickets": 0,
    "sr": 165.85,
    "avg": 56.25,
    "basePrice": 2.0
  },
  {
    "id": 5,
    "rank": 5,
    "name": "Heinrich Klaasen",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "WK",
    "matches": 15,
    "runs": 624,
    "wickets": 0,
    "sr": 160.0,
    "avg": 48.0,
    "basePrice": 2.0
  },
  {
    "id": 6,
    "rank": 6,
    "name": "Ishan Kishan",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "WK",
    "matches": 15,
    "runs": 602,
    "wickets": 0,
    "sr": 182.42,
    "avg": 40.13,
    "basePrice": 2.0
  },
  {
    "id": 7,
    "rank": 7,
    "name": "KL Rahul",
    "prevTeam": "DC",
    "overseas": false,
    "role": "WK",
    "matches": 14,
    "runs": 593,
    "wickets": 0,
    "sr": 174.41,
    "avg": 45.62,
    "basePrice": 2.0
  },
  {
    "id": 8,
    "rank": 8,
    "name": "Abhishek Sharma",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "AR",
    "matches": 15,
    "runs": 563,
    "wickets": 0,
    "sr": 204.73,
    "avg": 40.21,
    "basePrice": 2.0
  },
  {
    "id": 9,
    "rank": 9,
    "name": "Mitch Marsh",
    "prevTeam": "LSG",
    "overseas": true,
    "role": "AR",
    "matches": 13,
    "runs": 563,
    "wickets": 0,
    "sr": 163.19,
    "avg": 43.31,
    "basePrice": 2.0
  },
  {
    "id": 10,
    "rank": 10,
    "name": "Jos Buttler",
    "prevTeam": "GT",
    "overseas": true,
    "role": "WK",
    "matches": 17,
    "runs": 526,
    "wickets": 0,
    "sr": 152.46,
    "avg": 37.57,
    "basePrice": 2.0
  },
  {
    "id": 11,
    "rank": 11,
    "name": "Kagiso Rabada",
    "prevTeam": "\u2014",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": 29,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 12,
    "rank": 12,
    "name": "Yuzvendra Chahal",
    "prevTeam": "\u2014",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": 233,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 13,
    "rank": 13,
    "name": "Ben Stokes",
    "prevTeam": "KKR (2027)",
    "overseas": true,
    "role": "AR",
    "matches": 45,
    "runs": 935,
    "wickets": 28,
    "sr": 133.95,
    "avg": 24.61,
    "basePrice": 2.0
  },
  {
    "id": 14,
    "rank": 14,
    "name": "Jasprit Bumrah",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 15,
    "rank": 15,
    "name": "Suryakumar Yadav",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 16,
    "rank": 16,
    "name": "Hardik Pandya",
    "prevTeam": "MI",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 17,
    "rank": 17,
    "name": "Rohit Sharma",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 18,
    "rank": 18,
    "name": "Rashid Khan",
    "prevTeam": "GT",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 19,
    "rank": 19,
    "name": "Pat Cummins",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 20,
    "rank": 20,
    "name": "Travis Head",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 21,
    "rank": 21,
    "name": "Rishabh Pant",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 22,
    "rank": 22,
    "name": "Shreyas Iyer",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 23,
    "rank": 23,
    "name": "Arshdeep Singh",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 24,
    "rank": 24,
    "name": "Ravindra Jadeja",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 25,
    "rank": 25,
    "name": "Ruturaj Gaikwad",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 2.0
  },
  {
    "id": 26,
    "rank": 26,
    "name": "MS Dhoni",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 27,
    "rank": 27,
    "name": "Sanju Samson",
    "prevTeam": "RR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 28,
    "rank": 28,
    "name": "Yashasvi Jaiswal",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 29,
    "rank": 29,
    "name": "Riyan Parag",
    "prevTeam": "RR",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 30,
    "rank": 30,
    "name": "Trent Boult",
    "prevTeam": "MI",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 31,
    "rank": 31,
    "name": "Mohammed Shami",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 32,
    "rank": 32,
    "name": "Kuldeep Yadav",
    "prevTeam": "DC",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 33,
    "rank": 33,
    "name": "Axar Patel",
    "prevTeam": "DC",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 34,
    "rank": 34,
    "name": "Nicholas Pooran",
    "prevTeam": "LSG",
    "overseas": true,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 35,
    "rank": 35,
    "name": "Andre Russell",
    "prevTeam": "KKR",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 36,
    "rank": 36,
    "name": "Sunil Narine",
    "prevTeam": "KKR",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 37,
    "rank": 37,
    "name": "Rinku Singh",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 38,
    "rank": 38,
    "name": "Varun Chakaravarthy",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 39,
    "rank": 39,
    "name": "Mohammed Siraj",
    "prevTeam": "GT",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 40,
    "rank": 40,
    "name": "Josh Hazlewood",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 41,
    "rank": 41,
    "name": "Bhuvneshwar Kumar",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 42,
    "rank": 42,
    "name": "Phil Salt",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 43,
    "rank": 43,
    "name": "Rajat Patidar",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 44,
    "rank": 44,
    "name": "Matheesha Pathirana",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 45,
    "rank": 45,
    "name": "Shivam Dube",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 46,
    "rank": 46,
    "name": "Nitish Kumar Reddy",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 47,
    "rank": 47,
    "name": "Harshit Rana",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 48,
    "rank": 48,
    "name": "Venkatesh Iyer",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 49,
    "rank": 49,
    "name": "Tilak Varma",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 50,
    "rank": 50,
    "name": "Noor Ahmad",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.5
  },
  {
    "id": 51,
    "rank": 51,
    "name": "Ravi Bishnoi",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 52,
    "rank": 52,
    "name": "Avesh Khan",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 53,
    "rank": 53,
    "name": "Mayank Yadav",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 54,
    "rank": 54,
    "name": "Jofra Archer",
    "prevTeam": "RR",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 55,
    "rank": 55,
    "name": "Dhruv Jurel",
    "prevTeam": "RR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 56,
    "rank": 56,
    "name": "Shimron Hetmyer",
    "prevTeam": "RR",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 57,
    "rank": 57,
    "name": "Sandeep Sharma",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 58,
    "rank": 58,
    "name": "David Miller",
    "prevTeam": "LSG",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 59,
    "rank": 59,
    "name": "Aiden Markram",
    "prevTeam": "LSG",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 60,
    "rank": 60,
    "name": "Marcus Stoinis",
    "prevTeam": "PBKS",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 61,
    "rank": 61,
    "name": "Glenn Maxwell",
    "prevTeam": "PBKS",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 62,
    "rank": 62,
    "name": "Marco Jansen",
    "prevTeam": "PBKS",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 63,
    "rank": 63,
    "name": "Liam Livingstone",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 64,
    "rank": 64,
    "name": "Tim David",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 65,
    "rank": 65,
    "name": "Krunal Pandya",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 66,
    "rank": 66,
    "name": "Mitchell Starc",
    "prevTeam": "DC",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 67,
    "rank": 67,
    "name": "T Natarajan",
    "prevTeam": "DC",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 68,
    "rank": 68,
    "name": "Jake Fraser-McGurk",
    "prevTeam": "DC",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 69,
    "rank": 69,
    "name": "Tristan Stubbs",
    "prevTeam": "DC",
    "overseas": true,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 70,
    "rank": 70,
    "name": "Quinton de Kock",
    "prevTeam": "KKR",
    "overseas": true,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 71,
    "rank": 71,
    "name": "Anrich Nortje",
    "prevTeam": "KKR",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 72,
    "rank": 72,
    "name": "Ramandeep Singh",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 73,
    "rank": 73,
    "name": "Angkrish Raghuvanshi",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 74,
    "rank": 74,
    "name": "Deepak Chahar",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 75,
    "rank": 75,
    "name": "Naman Dhir",
    "prevTeam": "MI",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 76,
    "rank": 76,
    "name": "Will Jacks",
    "prevTeam": "MI",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 77,
    "rank": 77,
    "name": "Mitchell Santner",
    "prevTeam": "MI",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 78,
    "rank": 78,
    "name": "Ryan Rickelton",
    "prevTeam": "MI",
    "overseas": true,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 79,
    "rank": 79,
    "name": "Prasidh Krishna",
    "prevTeam": "GT",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 80,
    "rank": 80,
    "name": "Washington Sundar",
    "prevTeam": "GT",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 81,
    "rank": 81,
    "name": "Rahul Tewatia",
    "prevTeam": "GT",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 82,
    "rank": 82,
    "name": "Shahrukh Khan",
    "prevTeam": "GT",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 83,
    "rank": 83,
    "name": "Devon Conway",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 84,
    "rank": 84,
    "name": "Rachin Ravindra",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 85,
    "rank": 85,
    "name": "Sam Curran",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 86,
    "rank": 86,
    "name": "Khaleel Ahmed",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 87,
    "rank": 87,
    "name": "Rahul Chahar",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 88,
    "rank": 88,
    "name": "Adam Zampa",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 89,
    "rank": 89,
    "name": "Harshal Patel",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 90,
    "rank": 90,
    "name": "Wanindu Hasaranga",
    "prevTeam": "RR",
    "overseas": true,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 91,
    "rank": 91,
    "name": "Maheesh Theekshana",
    "prevTeam": "RR",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 92,
    "rank": 92,
    "name": "Nitish Rana",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 93,
    "rank": 93,
    "name": "Tushar Deshpande",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 94,
    "rank": 94,
    "name": "Lockie Ferguson",
    "prevTeam": "PBKS",
    "overseas": true,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 95,
    "rank": 95,
    "name": "Prabhsimran Singh",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 96,
    "rank": 96,
    "name": "Shashank Singh",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 97,
    "rank": 97,
    "name": "Ashutosh Sharma",
    "prevTeam": "DC",
    "overseas": false,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 98,
    "rank": 98,
    "name": "Mohit Sharma",
    "prevTeam": "DC",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 99,
    "rank": 99,
    "name": "Mukesh Kumar",
    "prevTeam": "DC",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 100,
    "rank": 100,
    "name": "Jitesh Sharma",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 1.0
  },
  {
    "id": 101,
    "rank": 101,
    "name": "Aarav Sharma",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 102,
    "rank": 102,
    "name": "Rohan Reddy",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 103,
    "rank": 103,
    "name": "Karthik Joshi",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 104,
    "rank": 104,
    "name": "Liam Mitchell",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 105,
    "rank": 105,
    "name": "Pranav Bhat",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 106,
    "rank": 106,
    "name": "Siddharth Mehta",
    "prevTeam": "DC",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 107,
    "rank": 107,
    "name": "Vikram Thakur",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 108,
    "rank": 108,
    "name": "Noah Carter",
    "prevTeam": "GT",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 109,
    "rank": 109,
    "name": "Nikhil Mishra",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 110,
    "rank": 110,
    "name": "Varun Singh",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 111,
    "rank": 111,
    "name": "Arjun Gupta",
    "prevTeam": "MI",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 112,
    "rank": 112,
    "name": "Ethan Brooks",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 113,
    "rank": 113,
    "name": "Manish Mittal",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 114,
    "rank": 114,
    "name": "Harsh Iyer",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 115,
    "rank": 115,
    "name": "Devansh Verma",
    "prevTeam": "RR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 116,
    "rank": 116,
    "name": "Jack Dawson",
    "prevTeam": "DC",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 117,
    "rank": 117,
    "name": "Anirudh Nair",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 118,
    "rank": 118,
    "name": "Raghav Rao",
    "prevTeam": "GT",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 119,
    "rank": 119,
    "name": "Kunal Menon",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 120,
    "rank": 120,
    "name": "Oliver Hayes",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 121,
    "rank": 121,
    "name": "Saurabh Malhotra",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 122,
    "rank": 122,
    "name": "Yash Yadav",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 123,
    "rank": 123,
    "name": "Tanmay Dubey",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 124,
    "rank": 124,
    "name": "Harry Clarke",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 125,
    "rank": 125,
    "name": "Chirag Kaur",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 126,
    "rank": 126,
    "name": "Piyush Agarwal",
    "prevTeam": "DC",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 127,
    "rank": 127,
    "name": "Aryan Pillai",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 128,
    "rank": 128,
    "name": "George Bennett",
    "prevTeam": "GT",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 129,
    "rank": 129,
    "name": "Dhruv Subramanian",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 130,
    "rank": 130,
    "name": "Ishaan Patel",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 131,
    "rank": 131,
    "name": "Kabir Kulkarni",
    "prevTeam": "MI",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 132,
    "rank": 132,
    "name": "Charlie Reid",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 133,
    "rank": 133,
    "name": "Madhav Deshmukh",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 134,
    "rank": 134,
    "name": "Naveen Choudhary",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 135,
    "rank": 135,
    "name": "Omkar Saini",
    "prevTeam": "RR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 136,
    "rank": 136,
    "name": "Sam Harper",
    "prevTeam": "DC",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 137,
    "rank": 137,
    "name": "Pratham Pandey",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 138,
    "rank": 138,
    "name": "Rishi Tiwari",
    "prevTeam": "GT",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 139,
    "rank": 139,
    "name": "Shubh Chauhan",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 140,
    "rank": 140,
    "name": "Ben Fletcher",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 141,
    "rank": 141,
    "name": "Tejas Bansal",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 142,
    "rank": 142,
    "name": "Uday Shetty",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 143,
    "rank": 143,
    "name": "Vedant Sharma",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 144,
    "rank": 144,
    "name": "Lucas Morgan",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 145,
    "rank": 145,
    "name": "Akash Reddy",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 146,
    "rank": 146,
    "name": "Bhavesh Joshi",
    "prevTeam": "DC",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 147,
    "rank": 147,
    "name": "Chetan Bhat",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 148,
    "rank": 148,
    "name": "Daniel Foster",
    "prevTeam": "GT",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 149,
    "rank": 149,
    "name": "Darshan Mehta",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 150,
    "rank": 150,
    "name": "Gaurav Thakur",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 151,
    "rank": 151,
    "name": "Himanshu Mishra",
    "prevTeam": "MI",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 152,
    "rank": 152,
    "name": "Ryan Cooper",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 153,
    "rank": 153,
    "name": "Jayant Singh",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 154,
    "rank": 154,
    "name": "Aarav Agarwal",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 155,
    "rank": 155,
    "name": "Rohan Pillai",
    "prevTeam": "RR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 156,
    "rank": 156,
    "name": "Jake Turner",
    "prevTeam": "DC",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 157,
    "rank": 157,
    "name": "Karthik Subramanian",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 158,
    "rank": 158,
    "name": "Pranav Patel",
    "prevTeam": "GT",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 159,
    "rank": 159,
    "name": "Siddharth Kulkarni",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 160,
    "rank": 160,
    "name": "Dylan Price",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 161,
    "rank": 161,
    "name": "Vikram Deshmukh",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 162,
    "rank": 162,
    "name": "Nikhil Choudhary",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 163,
    "rank": 163,
    "name": "Varun Saini",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 164,
    "rank": 164,
    "name": "Callum Ward",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 165,
    "rank": 165,
    "name": "Arjun Pandey",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 166,
    "rank": 166,
    "name": "Manish Tiwari",
    "prevTeam": "DC",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 167,
    "rank": 167,
    "name": "Harsh Chauhan",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 168,
    "rank": 168,
    "name": "Nathan Bell",
    "prevTeam": "GT",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 169,
    "rank": 169,
    "name": "Devansh Bansal",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 170,
    "rank": 170,
    "name": "Anirudh Shetty",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 171,
    "rank": 171,
    "name": "Raghav Sharma",
    "prevTeam": "MI",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 172,
    "rank": 172,
    "name": "Jordan Kelly",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 173,
    "rank": 173,
    "name": "Kunal Reddy",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 174,
    "rank": 174,
    "name": "Saurabh Joshi",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 175,
    "rank": 175,
    "name": "Yash Bhat",
    "prevTeam": "RR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 176,
    "rank": 176,
    "name": "Matt Hughes",
    "prevTeam": "DC",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 177,
    "rank": 177,
    "name": "Tanmay Mehta",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 178,
    "rank": 178,
    "name": "Chirag Thakur",
    "prevTeam": "GT",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 179,
    "rank": 179,
    "name": "Piyush Mishra",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 180,
    "rank": 180,
    "name": "Aaron Cox",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 181,
    "rank": 181,
    "name": "Aryan Singh",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 182,
    "rank": 182,
    "name": "Dhruv Gupta",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 183,
    "rank": 183,
    "name": "Ishaan Mittal",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 184,
    "rank": 184,
    "name": "Kyle Henderson",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 185,
    "rank": 185,
    "name": "Kabir Iyer",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 186,
    "rank": 186,
    "name": "Madhav Verma",
    "prevTeam": "DC",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 187,
    "rank": 187,
    "name": "Naveen Nair",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 188,
    "rank": 188,
    "name": "Tyler Ross",
    "prevTeam": "GT",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 189,
    "rank": 189,
    "name": "Omkar Rao",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 190,
    "rank": 190,
    "name": "Pratham Menon",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 191,
    "rank": 191,
    "name": "Rishi Malhotra",
    "prevTeam": "MI",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 192,
    "rank": 192,
    "name": "Blake Sanders",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 193,
    "rank": 193,
    "name": "Shubh Yadav",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 194,
    "rank": 194,
    "name": "Tejas Dubey",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 195,
    "rank": 195,
    "name": "Uday Kaur",
    "prevTeam": "RR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 196,
    "rank": 196,
    "name": "Connor Gray",
    "prevTeam": "DC",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 197,
    "rank": 197,
    "name": "Vedant Agarwal",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 198,
    "rank": 198,
    "name": "Akash Pillai",
    "prevTeam": "GT",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 199,
    "rank": 199,
    "name": "Bhavesh Subramanian",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 200,
    "rank": 200,
    "name": "Finn Walker",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 201,
    "rank": 201,
    "name": "Chetan Patel",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 202,
    "rank": 202,
    "name": "Darshan Kulkarni",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 203,
    "rank": 203,
    "name": "Gaurav Deshmukh",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 204,
    "rank": 204,
    "name": "Sean O'Connor",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 205,
    "rank": 205,
    "name": "Himanshu Choudhary",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 206,
    "rank": 206,
    "name": "Jayant Saini",
    "prevTeam": "DC",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 207,
    "rank": 207,
    "name": "Aarav Mishra",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 208,
    "rank": 208,
    "name": "Aiden Walsh",
    "prevTeam": "GT",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 209,
    "rank": 209,
    "name": "Rohan Singh",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 210,
    "rank": 210,
    "name": "Karthik Gupta",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 211,
    "rank": 211,
    "name": "Pranav Mittal",
    "prevTeam": "MI",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 212,
    "rank": 212,
    "name": "Rohan Silva",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 213,
    "rank": 213,
    "name": "Siddharth Iyer",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 214,
    "rank": 214,
    "name": "Vikram Verma",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 215,
    "rank": 215,
    "name": "Nikhil Nair",
    "prevTeam": "RR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 216,
    "rank": 216,
    "name": "Kusal Fernando",
    "prevTeam": "DC",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 217,
    "rank": 217,
    "name": "Varun Rao",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 218,
    "rank": 218,
    "name": "Arjun Menon",
    "prevTeam": "GT",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 219,
    "rank": 219,
    "name": "Manish Malhotra",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 220,
    "rank": 220,
    "name": "Dilshan Perera",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 221,
    "rank": 221,
    "name": "Harsh Yadav",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 222,
    "rank": 222,
    "name": "Devansh Dubey",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 223,
    "rank": 223,
    "name": "Anirudh Kaur",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 224,
    "rank": 224,
    "name": "Nadeem Khan",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 225,
    "rank": 225,
    "name": "Raghav Agarwal",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 226,
    "rank": 226,
    "name": "Kunal Pillai",
    "prevTeam": "DC",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 227,
    "rank": 227,
    "name": "Saurabh Subramanian",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 228,
    "rank": 228,
    "name": "Zain Abbas",
    "prevTeam": "GT",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 229,
    "rank": 229,
    "name": "Yash Patel",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 230,
    "rank": 230,
    "name": "Tanmay Kulkarni",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 231,
    "rank": 231,
    "name": "Chirag Deshmukh",
    "prevTeam": "MI",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 232,
    "rank": 232,
    "name": "Hamza Tariq",
    "prevTeam": "RCB",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 233,
    "rank": 233,
    "name": "Piyush Choudhary",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 234,
    "rank": 234,
    "name": "Aryan Saini",
    "prevTeam": "SRH",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 235,
    "rank": 235,
    "name": "Dhruv Pandey",
    "prevTeam": "RR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 236,
    "rank": 236,
    "name": "Rehan Siddiqui",
    "prevTeam": "DC",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 237,
    "rank": 237,
    "name": "Ishaan Tiwari",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 238,
    "rank": 238,
    "name": "Kabir Chauhan",
    "prevTeam": "GT",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 239,
    "rank": 239,
    "name": "Madhav Bansal",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 240,
    "rank": 240,
    "name": "Tabish Malik",
    "prevTeam": "CSK",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 241,
    "rank": 241,
    "name": "Naveen Shetty",
    "prevTeam": "MI",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 242,
    "rank": 242,
    "name": "Omkar Sharma",
    "prevTeam": "RCB",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 243,
    "rank": 243,
    "name": "Pratham Reddy",
    "prevTeam": "KKR",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 244,
    "rank": 244,
    "name": "Kieron Edwards",
    "prevTeam": "SRH",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 245,
    "rank": 245,
    "name": "Rishi Joshi",
    "prevTeam": "RR",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 246,
    "rank": 246,
    "name": "Shubh Bhat",
    "prevTeam": "DC",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 247,
    "rank": 247,
    "name": "Tejas Mehta",
    "prevTeam": "PBKS",
    "overseas": false,
    "role": "WK",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 248,
    "rank": 248,
    "name": "Shai Brooks",
    "prevTeam": "GT",
    "overseas": true,
    "role": "BAT",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 249,
    "rank": 249,
    "name": "Uday Thakur",
    "prevTeam": "LSG",
    "overseas": false,
    "role": "BOWL",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  },
  {
    "id": 250,
    "rank": 250,
    "name": "Vedant Mishra",
    "prevTeam": "CSK",
    "overseas": false,
    "role": "AR",
    "matches": null,
    "runs": null,
    "wickets": null,
    "sr": null,
    "avg": null,
    "basePrice": 0.5
  }
];

let state = {
  season: 1,
  phase: "auction",
  teams: INITIAL_TEAMS.map(t => ({ ...t, purse: DEFAULT_PURSE, squad: [] })),
  queue: BASE_PLAYERS.map(p => ({ ...p, lastPrice: null })),
  soldPlayers: [],
  unsoldPlayers: [],
  currentIndex: 0,
  currentBid: 0,
  hasBid: false,
  leadingTeamId: null,
  timer: 20,
  timerInterval: null,
  selectedTeamId: 0,
  bidLogs: [],
  lastSeasonSquads: {}
};

function getIncrement(amountCr) {
  if (amountCr < 2.0) return 0.10;
  if (amountCr < 12.0) return 0.25;
  return 0.50;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function formatCr(n) {
  return `₹${round2(n).toFixed(2)} Cr`;
}

function currentPlayer() {
  return state.queue[state.currentIndex] || null;
}

function overseasCount(team) {
  return team.squad.filter(p => p.overseas).length;
}

function canTeamBid(team, player, bidAmount) {
  if (state.phase === "retention" || !player) return false;
  if (team.squad.length >= MAX_SQUAD) return false;
  if (player.overseas && overseasCount(team) >= MAX_OVERSEAS) return false;
  if (state.leadingTeamId === team.id && state.hasBid) return false;
  return team.purse >= bidAmount;
}

function addLog(msg) {
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  state.bidLogs.unshift(`[${time}] ${msg}`);
  if (state.bidLogs.length > 60) state.bidLogs.pop();
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function resetTimerForLot() {
  stopTimer();
  state.timer = 20;
  updateTimerUI();
}

function updateTimerUI() {
  document.getElementById("timerValue").textContent = state.timer;
  const circle = document.getElementById("timerCircle");
  const offset = CIRCLE_CIRCUMFERENCE * (1 - Math.max(0, state.timer) / 20);
  circle.style.strokeDashoffset = offset;

  const callStatus = document.getElementById("callStatus");
  if (state.timer === 20 && !state.timerInterval) {
    callStatus.textContent = "Ready for bids";
    circle.style.stroke = "#38bdf8";
  } else if (state.timer > 10) {
    callStatus.textContent = state.hasBid ? "Bidding open..." : "Awaiting bid...";
    circle.style.stroke = "#38bdf8";
  } else if (state.timer > 5) {
    callStatus.textContent = "Going once...";
    circle.style.stroke = "#facc15";
  } else if (state.timer > 0) {
    callStatus.textContent = "Going twice...";
    circle.style.stroke = "#f97316";
  } else {
    callStatus.textContent = state.hasBid ? "SOLD!" : "UNSOLD!";
    circle.style.stroke = state.hasBid ? "#22c55e" : "#ef4444";
  }
}

function startTimer() {
  if (!currentPlayer() || state.phase === "retention") return;
  if (state.timerInterval) return;
  state.timerInterval = setInterval(() => {
    state.timer -= 1;
    updateTimerUI();
    if (state.timer <= 0) {
      stopTimer();
      if (state.hasBid && state.leadingTeamId !== null) {
        finalizeSale();
      } else {
        finalizeUnsold();
      }
    }
  }, 1000);
}

function placeBid(teamId) {
  const player = currentPlayer();
  const team = state.teams.find(t => t.id === teamId);
  if (!player || !team) return;

  const inc = getIncrement(state.currentBid);
  const nextBid = state.hasBid ? round2(state.currentBid + inc) : player.basePrice;

  if (!canTeamBid(team, player, nextBid)) {
    addLog(`${team.code} cannot bid ${formatCr(nextBid)} on ${player.name}.`);
    render();
    return;
  }

  state.currentBid = nextBid;
  state.hasBid = true;
  state.leadingTeamId = team.id;
  state.timer = 20;
  addLog(`${team.code} bid ${formatCr(nextBid)} for ${player.name}`);
  startTimer();
  render();
}

function finalizeSale() {
  const player = currentPlayer();
  const team = state.teams.find(t => t.id === state.leadingTeamId);
  if (!player || !team) return;

  stopTimer();
  team.purse = round2(team.purse - state.currentBid);
  const soldRecord = {
    ...player,
    season: state.season,
    boughtTeam: team.code,
    price: state.currentBid,
    retained: false
  };
  team.squad.push(soldRecord);
  state.soldPlayers.push(soldRecord);
  addLog(`SOLD: ${player.name} to ${team.code} for ${formatCr(state.currentBid)}`);
  advanceLot();
}

function finalizeUnsold() {
  const player = currentPlayer();
  if (!player) return;

  stopTimer();
  state.unsoldPlayers.push({ ...player, season: state.season });
  addLog(`UNSOLD: ${player.name}`);
  advanceLot();
}

function advanceLot() {
  state.currentIndex += 1;
  state.hasBid = false;
  state.leadingTeamId = null;

  const next = currentPlayer();
  if (next) {
    state.currentBid = next.basePrice;
    resetTimerForLot();
  } else {
    state.currentBid = 0;
    resetTimerForLot();
  }
  render();
}

function startAcceleratedRound() {
  if (state.unsoldPlayers.length === 0) return;
  const toReAuction = state.unsoldPlayers.map(p => ({ ...p }));
  state.unsoldPlayers = [];
  state.queue = toReAuction;
  state.currentIndex = 0;
  state.phase = "accelerated";
  state.hasBid = false;
  state.leadingTeamId = null;
  state.currentBid = state.queue[0].basePrice;
  addLog(`Started Accelerated Round (${toReAuction.length} players).`);
  resetTimerForLot();
  render();
}

function advanceToNextSeason() {
  stopTimer();
  state.lastSeasonSquads = {};
  state.teams.forEach(t => {
    state.lastSeasonSquads[t.code] = t.squad.map(p => ({ ...p }));
    t.purse = DEFAULT_PURSE;
    t.squad = [];
  });

  state.season += 1;
  state.phase = "retention";
  state.soldPlayers = [];
  state.unsoldPlayers = [];
  state.queue = BASE_PLAYERS.map(p => ({ ...p }));
  state.currentIndex = 0;
  state.hasBid = false;
  state.leadingTeamId = null;
  state.currentBid = state.queue[0].basePrice;
  addLog(`Season ${state.season}: Retention phase open (max 6, max 2 OS, +₹2.00 Cr).`);
  render();
}

function openRetentionModal() {
  const body = document.getElementById("retentionBody");
  body.innerHTML = "";
  state.teams.forEach(team => {
    const prevSquad = state.lastSeasonSquads[team.code] || [];
    const box = document.createElement("div");
    box.className = "ret-team-box";
    box.innerHTML = `<strong>${team.code} — ${team.name}</strong> <span class="hint">(Retained: ${team.squad.length}/${MAX_RETENTIONS}, OS: ${overseasCount(team)}/${MAX_OVERSEAS_RETENTIONS}, Purse: ${formatCr(team.purse)})</span>`;

    if (prevSquad.length === 0) {
      const p = document.createElement("p");
      p.className = "hint";
      p.textContent = "No players from previous season.";
      box.appendChild(p);
    } else {
      prevSquad.forEach(pl => {
        const isRetained = team.squad.some(s => s.id === pl.id);
        const retPrice = round2((pl.price || pl.basePrice) + RETENTION_HIKE);
        const row = document.createElement("div");
        row.className = "ret-player-item";
        row.innerHTML = `<span>${pl.name} (${pl.overseas ? "OS" : "IND"}) — ${formatCr(retPrice)}</span>`;
        const btn = document.createElement("button");
        btn.className = isRetained ? "btn btn-danger btn-xs" : "btn btn-success btn-xs";
        btn.textContent = isRetained ? "Release" : "Retain";
        btn.onclick = () => toggleRetention(team, pl, retPrice);
        row.appendChild(btn);
        box.appendChild(row);
      });
    }
    body.appendChild(box);
  });
  document.getElementById("retentionModal").classList.remove("hidden");
}

function toggleRetention(team, pl, retPrice) {
  const idx = team.squad.findIndex(s => s.id === pl.id);
  if (idx >= 0) {
    const removed = team.squad.splice(idx, 1)[0];
    team.purse = round2(team.purse + removed.price);
    state.soldPlayers = state.soldPlayers.filter(s => !(s.id === pl.id && s.boughtTeam === team.code && s.retained));
  } else {
    if (team.squad.length >= MAX_RETENTIONS) return alert("Max 6 retentions reached.");
    if (pl.overseas && overseasCount(team) >= MAX_OVERSEAS_RETENTIONS) return alert("Max 2 overseas retentions reached.");
    if (team.purse < retPrice) return alert("Insufficient purse.");
    team.purse = round2(team.purse - retPrice);
    const rec = { ...pl, season: state.season, boughtTeam: team.code, price: retPrice, retained: true };
    team.squad.push(rec);
    state.soldPlayers.push(rec);
  }
  openRetentionModal();
  render();
}

function startSeasonAuctionFromRetention() {
  const retainedIds = new Set(state.soldPlayers.filter(p => p.retained).map(p => p.id));
  state.queue = BASE_PLAYERS.filter(p => !retainedIds.has(p.id)).map(p => ({ ...p }));
  state.currentIndex = 0;
  state.phase = "auction";
  state.hasBid = false;
  state.leadingTeamId = null;
  state.currentBid = state.queue[0] ? state.queue[0].basePrice : 0;
  addLog(`Season ${state.season} live auction started (${state.queue.length} players).`);
  resetTimerForLot();
  render();
}

function exportCSV(filename, headers, rows) {
  const lines = [headers.join(",")];
  rows.forEach(r => {
    lines.push(r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","));
  });
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

function render() {
  document.getElementById("seasonBadge").textContent = `Season ${state.season}`;
  document.getElementById("phaseBadge").textContent =
    state.phase === "retention" ? "Retention Phase" :
    state.phase === "accelerated" ? "Accelerated Round" : "Live Auction";

  document.getElementById("retentionBanner").classList.toggle("hidden", state.phase !== "retention");

  // Render Horizontal Square Team Grid
  const grid = document.getElementById("teamsGrid");
  grid.innerHTML = "";
  const player = currentPlayer();
  const nextBid = player ? (state.hasBid ? round2(state.currentBid + getIncrement(state.currentBid)) : player.basePrice) : 0;

  state.teams.forEach(team => {
    const card = document.createElement("div");
    card.className = "team-square";
    if (state.leadingTeamId === team.id && state.hasBid) card.classList.add("active-leader");
    if (state.selectedTeamId === team.id) card.classList.add("selected");
    card.onclick = (e) => {
      if (e.target.tagName === "BUTTON") return;
      state.selectedTeamId = team.id;
      render();
    };

    const keyHtml = team.key !== null ? `<span class="key-badge">${team.key}</span>` : "";
    card.innerHTML = `
      <div class="team-top">
        <div class="team-code-wrap">${keyHtml}<span class="team-code">${team.code}</span></div>
        <span class="team-purse">${formatCr(team.purse)}</span>
      </div>
      <div class="team-meta">
        <span>Squad: ${team.squad.length}/${MAX_SQUAD} (min ${MIN_SQUAD})</span>
        <span>OS: ${overseasCount(team)}/${MAX_OVERSEAS}</span>
      </div>
    `;

    const bidBtn = document.createElement("button");
    bidBtn.className = "team-bid-btn";
    bidBtn.textContent = player ? `Bid ${formatCr(nextBid)}` : "Done";
    bidBtn.disabled = !canTeamBid(team, player, nextBid);
    bidBtn.onclick = () => placeBid(team.id);
    card.appendChild(bidBtn);
    grid.appendChild(card);
  });

  // Top Stage Player Details
  if (player) {
    document.getElementById("lotCounter").textContent = `Rank #${player.rank} • Lot ${state.currentIndex + 1} / ${state.queue.length} • Base ${formatCr(player.basePrice)}`;
    document.getElementById("playerName").textContent = player.name;
    document.getElementById("playerRoleMeta").textContent =
      `Prev: ${player.prevTeam} • M: ${player.matches ?? "—"} • Runs: ${player.runs ?? "—"} • Wkts: ${player.wickets ?? "—"} • SR: ${player.sr ?? "—"} • Avg: ${player.avg ?? "—"}`;
    const osTag = document.getElementById("overseasTag");
    osTag.textContent = player.overseas ? "Overseas" : "Domestic";
    osTag.className = `tag ${player.overseas ? "tag-overseas" : "tag-domestic"}`;
    document.getElementById("roundTag").textContent = state.phase === "accelerated" ? "Accelerated" : "Standard";
    document.getElementById("currentBidDisplay").textContent = formatCr(state.currentBid);
    const leader = state.teams.find(t => t.id === state.leadingTeamId);
    document.getElementById("leadingTeamDisplay").textContent = leader ? leader.code : "—";
    document.getElementById("nextIncrementDisplay").textContent = `+${formatCr(getIncrement(state.currentBid))}`;
  } else {
    document.getElementById("lotCounter").textContent = "Complete";
    document.getElementById("playerName").textContent = "Round Completed";
    document.getElementById("playerRoleMeta").textContent = "Export Sold/Unsold CSVs, run Accelerated Round, or advance Season.";
    document.getElementById("currentBidDisplay").textContent = "—";
    document.getElementById("leadingTeamDisplay").textContent = "—";
    document.getElementById("nextIncrementDisplay").textContent = "—";
  }

  // Queue
  const qList = document.getElementById("queueList");
  qList.innerHTML = "";
  const remaining = state.queue.slice(state.currentIndex + 1);
  document.getElementById("queueCount").textContent = `${remaining.length} left`;
  remaining.slice(0, 40).forEach(p => {
    const item = document.createElement("div");
    item.className = "queue-item";
    item.innerHTML = `<span>#${p.rank} ${p.name}</span><span>${formatCr(p.basePrice)} • ${p.overseas ? "OS" : "IND"}</span>`;
    qList.appendChild(item);
  });

  // Logs & Tally
  const bidLog = document.getElementById("bidLog");
  bidLog.innerHTML = "";
  state.bidLogs.forEach(l => {
    const li = document.createElement("li");
    li.textContent = l;
    bidLog.appendChild(li);
  });

  document.getElementById("soldCount").textContent = state.soldPlayers.filter(p => !p.retained).length;
  document.getElementById("unsoldCount").textContent = state.unsoldPlayers.length;
  document.getElementById("retainedCount").textContent = state.soldPlayers.filter(p => p.retained).length;

  // Squad Viewer
  const selTeam = state.teams.find(t => t.id === state.selectedTeamId);
  document.getElementById("selectedTeamLabel").textContent = selTeam ? selTeam.code : "—";
  const sv = document.getElementById("squadViewer");
  if (!selTeam || selTeam.squad.length === 0) {
    sv.textContent = "No players acquired yet.";
  } else {
    sv.innerHTML = "";
    selTeam.squad.forEach(p => {
      const row = document.createElement("div");
      row.className = "squad-row";
      row.innerHTML = `<span>${p.name} (${p.overseas ? "OS" : "IND"})${p.retained ? " [R]" : ""}</span><strong>${formatCr(p.price)}</strong>`;
      sv.appendChild(row);
    });
  }

  document.getElementById("btnStartAccelerated").disabled = state.unsoldPlayers.length === 0 || state.phase === "accelerated";
}

// Event bindings
document.getElementById("btnStartTimer").onclick = startTimer;
document.getElementById("btnPauseTimer").onclick = stopTimer;
document.getElementById("btnForceSold").onclick = () => {
  if (state.hasBid && state.leadingTeamId !== null) finalizeSale();
  else addLog("No active bid to mark SOLD.");
  render();
};
document.getElementById("btnForceUnsold").onclick = finalizeUnsold;
document.getElementById("btnNextLot").onclick = advanceLot;
document.getElementById("btnStartAccelerated").onclick = startAcceleratedRound;
document.getElementById("btnNextSeason").onclick = advanceToNextSeason;
document.getElementById("btnOpenRetention").onclick = openRetentionModal;
document.getElementById("btnCloseRetention").onclick = () => document.getElementById("retentionModal").classList.add("hidden");
document.getElementById("btnStartSeasonAuction").onclick = startSeasonAuctionFromRetention;

document.getElementById("btnAddTeam").onclick = () => document.getElementById("addTeamModal").classList.remove("hidden");
document.getElementById("btnCancelAddTeam").onclick = () => document.getElementById("addTeamModal").classList.add("hidden");
document.getElementById("btnConfirmAddTeam").onclick = () => {
  const name = document.getElementById("newTeamName").value.trim();
  const code = document.getElementById("newTeamCode").value.trim().toUpperCase();
  const purse = parseFloat(document.getElementById("newTeamPurse").value) || DEFAULT_PURSE;
  if (!name || !code) return;
  const newId = state.teams.length;
  state.teams.push({ id: newId, code, name, key: null, purse, squad: [] });
  addLog(`Added team: ${code} (${name}) — ${formatCr(purse)}`);
  document.getElementById("addTeamModal").classList.add("hidden");
  document.getElementById("newTeamName").value = "";
  document.getElementById("newTeamCode").value = "";
  render();
};

document.getElementById("btnExportSold").onclick = () => {
  exportCSV(
    `ipl_season_${state.season}_sold_players.csv`,
    ["Season", "Player", "Overseas", "Bought Team", "Price (Cr)", "Retained"],
    state.soldPlayers.map(p => [p.season, p.name, p.overseas ? "Yes" : "No", p.boughtTeam, p.price.toFixed(2), p.retained ? "Yes" : "No"])
  );
};

document.getElementById("btnExportUnsold").onclick = () => {
  exportCSV(
    `ipl_season_${state.season}_unsold_players.csv`,
    ["Season", "Player", "Overseas", "Prev Team", "Base Price (Cr)"],
    state.unsoldPlayers.map(p => [p.season, p.name, p.overseas ? "Yes" : "No", p.prevTeam, p.basePrice.toFixed(2)])
  );
};

// Keyboard 0-9 shortcuts
window.addEventListener("keydown", (e) => {
  if (["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
  if (e.key >= "0" && e.key <= "9") {
    const team = state.teams.find(t => t.key === e.key);
    if (team) placeBid(team.id);
  }
});

// Boot Season 1
state.currentBid = state.queue[0].basePrice;
resetTimerForLot();
render();
