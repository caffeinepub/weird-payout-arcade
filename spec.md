# Specification

## Summary
**Goal:** Build a weird-themed, multi-level arcade game with replayable levels, in-game payout rewards, simulated ad placements/revenue, A-coin boost purchases, and LAN-style room-code matchmaking.

**Planned changes:**
- Create a playable game loop with at least 3 distinct levels, each showing objectives, win/lose conditions, a results screen, progression, and level replay.
- Add an in-game payout balance earned deterministically from gameplay actions, plus a visible reward history log; persist per signed-in user across refreshes.
- Implement at least 4 ad placements (menu, between levels, in-level, results) with rotation from a local, curated, rights-cleared ad creative library stored in-app.
- Provide ad categories for Snapple, Coke, Frito-Lay, Sears, Macys, Costco, Milton Bradley, Fisher-Price, and Video Game Commercials using brand-safe, non-infringing “brand-inspired” creatives; add a debug UI to filter/rotate by category.
- Track ad impressions (timestamp, placement, ad ID) and show a running simulated ad-revenue counter; expose backend query methods for impression counts and simulated revenue totals.
- Add multiplayer “Room Code (LAN-style)” matchmaking: create/join room, lobby roster, ready-up, and synchronized match start from the same level/seed.
- Add A-coin packages (at least 3) with simulated prices, purchasing to increase A-coin balance and activate a payout boost; persist purchases/balances across refreshes and display boost status in HUD/results.
- Apply a cohesive “weird” visual theme across menus, gameplay HUD, lobby, and results screens (avoiding default/template styling).
- Add an assets pipeline referencing images from `frontend/public/assets/generated` for game art and ad creatives (no runtime fetching of external ad URLs).

**User-visible outcome:** Players can play a weird multi-level game (with replays), earn and review in-game payouts (with optional A-coin boosts), see rotating in-game ads and simulated ad revenue, and optionally create/join a room-code match to start a synchronized multiplayer session.
