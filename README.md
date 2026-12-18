# IPL Auction Host Dashboard

A single-screen (100vh), zero-scroll desktop web application for hosting multi-season IPL-style player auctions, built with vanilla HTML, CSS, and JavaScript and preloaded with 250 ranked players.

## Features

- Single-Screen Broadcast Layout (100vh): Zero-scroll desktop view featuring a full-width Player Spotlight & Live Stage on top, a horizontal 5x2 square team grid in the middle, and a compact 3-column bottom strip (Upcoming Queue, Live Bid History, and Squad Inspector / Tally).
- 250 Ranked Players: Tiered auction pool with verified IPL 2026 & career leaders at the top:
  - #1 - #25: ₹2.00 Cr base price (25 marquee players)
  - #26 - #50: ₹1.50 Cr base price (25 established players)
  - #51 - #100: ₹1.00 Cr base price (50 core players)
  - #101 - #250: ₹0.50 Cr (50L) base price (150 named domestic & overseas players)
- 10 Franchises + Custom Teams: Starts with CSK, MI, RCB, KKR, SRH, RR, DC, PBKS, GT, and LSG at a ₹125.00 Cr purse each, plus an + Add Team modal.
- Dynamic Bid Increments:
  - +₹0.10 Cr (₹10L) below ₹2.00 Cr
  - +₹0.25 Cr (₹25L) from ₹2.00 Cr to ₹12.00 Cr
  - +₹0.50 Cr (₹50L) above ₹12.00 Cr
- 20-Second Animated Timer: Resets on every valid bid and cycles through Going once... (10s), Going twice... (5s), and SOLD! / UNSOLD! at 0s.
- Multi-Season Play & Retentions: Season 1 starts with 0 players per team. Clicking Advance to Next Season resets purses to ₹125 Cr and opens a Retention Phase (up to 6 players per team, max 2 overseas, at previous price + ₹2.00 Cr).
- Squad Rules & Keyboard Controls: Enforces 18-25 squad size (max 8 overseas), no undo bids, and keys 0-9 mapped directly to the 10 franchises.
- Accelerated Round & CSV Exports: Re-auction unsold players in an accelerated round and export separate Sold and Unsold player CSVs with one click.

## Project Structure

IPL_auction_project/
- index.html (Single-screen layout & modals)
- style.css (Dark broadcast theme & 100vh grid)
- app.js (Auction engine & 250-player pool)
- README.md (Project documentation)
- data/
  - ipl_250_ranked_players-v2.csv (Standalone 250-player ranked CSV)

## How to Run

1. Clone or download this repository:
   git clone https://github.com/Syam132/IPL_auction_project.git
2. Open index.html directly in your browser (or launch it with Live Server in VS Code).
3. No build step, Node server, or external dependencies required.

## Keyboard Shortcuts

0 - CSK
1 - MI
2 - RCB
3 - KKR
4 - SRH
5 - RR
6 - DC
7 - PBKS
8 - GT
9 - LSG

## Built With

- HTML5 & CSS3 (CSS Grid, SVG animations)
- Vanilla JavaScript (ES6+, DOM manipulation, setInterval, Blob CSV exports)
