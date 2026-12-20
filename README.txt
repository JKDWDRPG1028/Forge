FORGE V8.5 — PREVIOUS MARTIAL ARTS TRAINING
===========================================
For V8.4 users: export progress in Data, extract the small update-only ZIP,
and upload all five root-level files together into the existing GitHub Pages
repository. Replace files with matching names and keep other files in place.
For an earlier version or a fresh installation, use the complete ZIP.
Never upload private JSON backups to GitHub. Reopen/reload until the header
shows v8.5. Keep the same site address and browser storage.

Train > Martial Arts & Grip > Add or edit previous training.
Alternatively, open Progress > Martial Arts & Grip.
Enter cumulative previous minutes for Wooden Dummy and Iron Palm, excluding
any practice already logged by a FORGE timer. Save replaces the prior totals
rather than incrementing them, preventing duplicate entries on repeat saves.
Enter 0 to clear a prior total. Both previous and timed minutes are included in
lifetime time and individual training levels; the two disciplines are separate.
Past time is an aggregate (no invented dates or Iron Palm medium split).
No tokens, Embarkment XP, activity days, Hearthmarks, PRs, muscle XP, recovery
deadlines or other game rewards result from saving prior minutes.
The exact Path of Mastery v11 level curve is used: required total minutes for
level L = 25 * L * (L + 3), from level 0 to 100, with level progress bars.
For example, level 8 begins at 2,200 minutes; level 9 begins at 2,700 minutes.
The game still rewards actual completed timers exactly as in v8.4;
the separate time-based levels do not affect overall Warrior progression.
Prior totals are included in the local save and JSON export/restore.

Verification: migration, all level boundaries, repeat/revised/cleared totals,
backup validation, previous-only game isolation, newly completed timer rewards,
martial timer and existing game-credit regressions passed. Mobile CSS is
responsive, but a live browser render was unavailable in this environment.
This ZIP has not been deployed.

Previous V8.4 release notes (use v8.5 installation instructions above):
FORGE V8.4 — MARTIAL ARTS & GRIP
================================
For V8.3 users: export progress in Data, extract the small update-only ZIP, and
upload all eight root-level files together to the existing GitHub Pages repo.
Replace files with matching names and leave everything else in place.
For earlier versions or a fresh install, use the complete ZIP.
Do not upload your private JSON data. Reopen/reload after deployment until the
header says v8.4. Use the same site address and browser storage.

Train > Martial Arts & Grip (collapsed by default).
Wooden Dummy and Rice Bucket: 8 embarkment XP per full active minute.
Iron Palm: Bean bag 5, Rock bag 10, Solid stone 15, Steel plate 20 XP/minute.
These are user-selected game scoring values, not physiological measures or
recommended training progressions. Striking rigid surfaces is not advised.
No daily cap for these three activities. Gym/cardio XP limits remain unchanged,
and martial credits do not consume the gym/cardio cap. Tokens still require
100 XP. No WDPI, IPPI, new achievements, new muscle XP or rank system.
Pause/resume/finish/discard; background elapsed time persists until paused.
Confirm before saving; if accidentally left running, discard rather than
record false time. Only whole active minutes in a finished session earn XP;
shorter durations are still logged. A timed session of at least one active
minute counts toward Hearthmark activity and existing active-day game gates.
Lifetime activity totals, Iron Palm medium-specific totals, Calendar WD/IP/Grip
markers and completed logs are saved with the existing local JSON data.
Soreness readiness and recovery journal are accessible; no arbitrary recovery
countdown or hypertrophy XP is inferred from practice duration.

Verification: automated migration, six rates, uncapped same-day XP, existing
cardio/gym cap, active timer reload, pause/resume, discard, duplicate prevention,
validation, calendar, progress, Hearthmark and game regressions all passed.
The mobile layout is responsive CSS; live browser rendering could not be
tested in this environment because the Chromium executable was unavailable.
The update has not been deployed to the repository.

Previous V8.3 release notes (use v8.4 installation instructions above):
FORGE V8.3 — REALM INTERFACE UPDATE
====================================
If you already have V8.2.1, use the small update-only ZIP: extract all files and upload to your existing GitHub Pages repository root together, replacing files of the same name. If using any older version, use the full ZIP. Export progress in Data first. Reopen/reload until the app reads v8.3. Use the same site address and browser. Never upload a personal JSON backup to GitHub.

What's changed (interface only):
- New Game Home: the most relevant ready action appears first; other pending actions stay in a collapsible list. With nothing to claim, the dashboard suggests a context-sensitive existing activity (first dungeon, affordable upgrade, eligible equipment, free vessel, available quest, etc.). All recommendations are optional and use existing requirements. No auto-reward, auto-training, or new gameplay systems.
- Six clearly labeled game destinations: Home, Adventure (dungeons, equipment, companions), Harbor (voyages, fleet, fishing), Village (buildings, farm, mead hall, world map), Trade (market, gallery), Records (quests, saga, world journal).
- Smaller app navigation while playing, with Train, Game Home, and all other app tabs accessible via a menu. Original navigation returns outside the game. Existing artwork, maps and Norse colors unchanged.
- Reduced duplicate panels: construction and regional projects in Buildings, trading and adventure visitor in Market, warrior blessings and crafting in Equipment. Farm and inn upgrade panels and saga archive collapse after unlocking; individual trades start closed. No features removed.
- All stored data, transactions, XP, equipment stats, loot rates, difficulty, currency and recovery rules unchanged. Original data format and V8.2.1 loot expansion preserved. Tested migration and all game destinations with existing saves and fresh placement, as well as existing game and training regression suites. Mobile CSS designed for narrow screens; live physical-device rendering not verified because browser executable was unavailable.

Previous V8.2.1 release notes (use V8.3 installation instructions above):
FORGE V8.2.1 — LOOT VARIETY PATCH
=================================
For V8.2 users: the small update-only ZIP contains all seven changed files. Extract them and upload together to the root of your existing GitHub Pages repository. Replace matching files; keep all other files. For older installations use the complete ZIP. Export progress first. Reopen/reload until the header says v8.2.1. Do not upload your personal save JSON.
20 new valuables in six existing rarity buckets. Existing six valuables remain. New voyages and dungeons use the expanded pool; each existing reward roll keeps its original grade, quantity, material chance, and silver value. Dungeon rarity availability remains as before. Existing in-flight voyages and active dungeon runs retain their original loot. New variants can be sold individually or via Sell all valuables in Trading hall; unowned variants are hidden to keep the interface compact. Existing grade icons are reused. No treasury codex, new currencies, tabs, images, mechanics, XP changes, or upgrade cost changes.
 
Previous V8.2 release notes (unchanged except use the V8.2.1 installation instructions above):
FORGE V8.2 — THE LIVING REALM UPDATE
====================================
Installation: export your local progress in Data before updating.
If you already use V8.0 or V8.1, use the smaller update-only ZIP: extract all files and upload them together to the existing GitHub Pages repository root, replacing files of the same name. For a fresh or older installation use the complete ZIP. All artwork and app files are at the ZIP root. Do not upload any personal backup JSON. Wait for Pages deployment, then reopen/reload the app; header must say v8.2. Keep your website address and browser storage. The same local save is reused automatically; restore only if needed.

Game changes:
- Sea cargo: each valuable rolls independently; material grade is rolled separately. Early base cargo stays intact; extended cargo is +30/60/110% (floor), with +5/10/15 percentage points material chance. Late-route cargo reduced to moderate inflation; specialty materials by destination; quoted expected resale value excludes crafting materials. All existing voyages keep their original rewards/timers/costs; no reduction of existing silver/items.
- Ship and harbor gates: either the existing Discipline requirement OR logged active training days. Ship tiers 2–7 use 8/20/40/70/110/160 days; harbor slots 2 and 3 use 15/50 days. No price or XP requirement bypass. Final ship opens The Shattered Crown, a 36h route (72h fully extended before crew shortcuts), with a unique relic-oriented material bundle.
- Trade districts: three permanent projects per settlement, costing 800/2,200/5,500 silver plus materials, at halls 4/5/6. Each stage increases that settlement's region-specific voyage bonus. The level is recorded for newly launched voyages. Settlements in eight regions have different specialty bundles. Upgrades move with relocation; no passive silver or extra cosmetic purchases.
- Dungeons: four additional encounter families (secret cache, broken crossing, wandering trader, cursed reliquary), themed routes, four rune puzzle styles, individual boss counterplay, and more dangerous unguarded heavy hits on Heroic/Mythic. Only newly started adventures use the new rules. Original dungeons remain accessible when overgeared; difficulty is not artificially scaled to fitness or gender. Heroic and Mythic clear rewards include exclusive crafting cores (not awarded for retreat); Normal later rooms can yield iron rather than equipment. Existing gear and trophies preserved.
- Mead hall: original 90 fictional tales intact; Keeper of the Sagas collection title and quest. Separate recurring travelers visit even after the archive is full. Six rotating visitor roles, material deals, crop requests, skald clues, smith fragments and voyage seals. Visitors wait for your decision and refresh after 24/18/12 hours by inn tier; no missed visitor penalties. Clues persist until a victorious return from the specified site, unlocking additional materials and fragments.
- Farm: individual and bulk planting, two bone meal choices (20% faster growth or +50% of base yield, rounded up), harvest-all and pack-all. Unpacked crops fill visitor requests. No spoilage; existing crops keep their exact planted yield and maturity. New delivery accounting prevents ration duplication.
- Blacksmith: dismantle only spare gear to get slot-specific components and iron. Forge an optional Heroic/Mythic attunement using exclusive cores and fragments. Three choices: Edge, Ward, Focus; one active across the warrior, previously purchased options permanently unlocked and reactivated free (eligible equipment required). No additional equipment slots or compulsory crafting.
- Seven new lifetime quests (42 total), five non-expiring realm charters, separate Outer Realms oath. Charters open again seven days after claiming; abandon without penalty. Original quest IDs and oath progress remain.
- Fitness app code, exercise planner, training XP, readiness, recovery, cardio credit (1:1 subject to previous caps), token cost (100 eligible XP), cosmetics and Hearthmarks unchanged. Existing data and artwork retained. New game screens reuse the original Norse art assets; no large images added.

Validation:
- Actual state-changing test actions and persistent reloads: V8.1 active voyage and dungeon preserved byte-for-byte across update; grandfathered voyage paid once; 5,080 new voyage configurations validated; strict rejection of altered quantity/time/grade/provision; costs, crops, visitor requests, charters, clue redemption, salvage, attunement switching, new and old quest claims, all game tabs rendered using a DOM test harness. Cardio 1:1 and both training day gates exercised; original fishing / 96h Hearthmark logic and all 90 lore entries checked; visitors continue after 90.
- Prepared high-level fixture completed all 12 Outer Realms sites on all three difficulties through production save-validating actions; Mythic can require retries. This is a capability test, not a prediction of fresh player success.
- 18 seeded simulations: 9 twice-daily 180-day accounts, 3 once-daily 180-day accounts, 6 twice-daily 365-day accounts. 4,350 simulated days. Fresh saves; production training and game actions, with rendering and disk writes stubbed for speed and full backup validation at snapshots. Simulated cardio-only, strength-only and mixed workouts, mixed hypothetical existing Discipline habits. No injected loot or gear in long simulations. New purchase policy uses extra wealth for projects and founding (up to four settlements in year-one simulations), plus optional charters, visitor trades and reforging. Comparison with earlier audit is indicative, not a controlled same-spending experiment. Actual experience varies with decisions and random loot.
- Browser executable could not launch in the available environment. Logic, saved-state and generated DOM markup verified; actual mobile layout and live GitHub deployment were not tested.


180 days, median of 3 per profile:
  cardio: ship tier 5/7, silver 162, settlements 1, projects 0, visits 10, dungeon clears 14, defeats 0.
  mixed: ship tier 6/7, silver 1061, settlements 3, projects 5, visits 39, dungeon clears 49, defeats 1.
  lifting: ship tier 5/7, silver 149, settlements 3, projects 5, visits 36, dungeon clears 55, defeats 4.

365 days, median of 2 per profile:
  cardio: ship tier 6/7, silver 1568, settlements 1, projects 2, visits 17, dungeon clears 24, defeats 0.
  mixed: ship tier 7/7, silver 20283.5, settlements 4, projects 9, visits 90.5, dungeon clears 62, defeats 1.5.
  lifting: ship tier 7/7, silver 27526, settlements 4, projects 10, visits 91, dungeon clears 76.5, defeats 15.

NOTE: A full copy of the prior release notes follows for reference.

FORGE V8.1 — CARDIO EMBARKMENT CREDIT
- Each earned cardio conditioning XP now contributes one full embarkment XP for Einherjar and Valkyrie alike.
- Existing 60 conditioning XP/day and shared 400 embarkment XP/day caps remain; 100 eligible XP = one embarkment token.
- Existing saves: recorded cardio embarkment credits are topped up to the new rate using available daily cap headroom. No duplicate top-ups, no lost balances, no change to already-spent tokens. Older cardio records with no recorded credit are not retroactively credited.
- Muscle XP, leg bonus rules, workout planning, recovery, settlements, and saved custom exercises otherwise remain unchanged.
- If already on V8.0, extract the update-only ZIP and upload the root-level files to the same GitHub Pages repository. Back up current progress first. No restore is required for users who already imported their expanded exercise save.

FORGE V8.0 — WORKOUT ARCHITECT UPDATE
- Recommend order now plans around movement patterns, complexity, estimated synergist fatigue and readiness, with an explicit first-lift muscle priority.
- Auto-selection favors below-target weekly volume and avoids excessive same-pattern variants. Review the recommendation before training.
- Existing Custom entries appear in the relevant split by largest assigned muscle (explicit full-body movements remain in Custom). Custom shows all entries.
- Remaining-session reassessment uses actual logged work and original priority, preserves finished/performed exercise positions and resistance modes.
- No changes to XP, recovery timer formula, progression or settlement systems.
- The separately supplied private expanded backup contains new exercises. Restore locally in Data; do NOT upload a private backup to GitHub. Public app files contain no personal records.
- Muscle percentages are estimated game allocations, not measured activation. Recommendations are heuristics, not medical clearance or a guarantee of optimal training.

FORGE V7.9 — THE CARTOGRAPHER'S ATLAS
=====================================
Art-only expansion: all three maps (16 settlement sites, 12 Uncharted
North sites, and 12 Outer Realms sites) have newly generated high-detail
hand-inked Norse charts on aged parchment, with coastal contours,
mountains, forests, rivers, ruins, villages, ships and compass roses.
Live game names, clickable numbered markers, ownership/clear states,
chapter gates and route lines remain separate from the art. Adventure
maps now offer 1x / 1.5x / 2x scrollable zoom. Settlement zoom continues
to work. Unknown adventure regions retain the faded parchment fog;
unlocked map sectors alone reveal full ink detail. The original IDs,
saved game data, costs, quests, training, unlock chains and all gameplay
are unchanged. Small display-only marker offsets align a handful of
coastal locations with the illustrated landforms.

New art files: world-parchment-v79.webp, north-parchment-v79.webp,
outer-parchment-v79.webp (1440px wide). Created using the built-in image
generator, with each original map as a geographic reference and the
user's parchment map solely as a stylistic reference. Prompt:
"Restyle the original geography as a hand-drawn medieval Norse field
chart: aged tan parchment, crisp black-brown pen-and-ink, traced shores,
hatched cliffs, clustered pines, crosshatched peaks, rivers, ruins,
Nordic longhouses and ships, compass rose. Preserve the original relative
islands and terrain, landscape framing; no labels or UI pins."
The generated artwork is compressed to local WebP and cached offline.
Dynamic labels are rendered at runtime (all settlement labels where
space permits; adventure labels at zoomed scales, selected at overview).

Validation: all three maps and their fog, labels and lines rendered in
native canvas. V7.8 adventure regression (migration, quests, all 36
new-region difficulty/site combinations, rewards and reload) passed.
No real mobile browser test was possible because the Chromium binary
was missing in the local testing environment.

INSTALLATION: export your current FORGE data. When already on V7.8,
extract the update-only ZIP and upload every individual file into your
current GitHub Pages repository, replacing matching filenames. Use the
full ZIP otherwise. No subdirectories. After deployment, refresh or
close/reopen the home-screen shortcut. Keep the same Pages URL.
Old version-specific artwork/scripts may remain in the repository.

FORGE V7.8 — BEYOND THE HORIZON
================================
Adventure expansion: 24 sites (12 original + 12 Outer Realms), 12 bosses,
35 one-time saga milestones and 72 site/difficulty combinations. Clear
The Last Horizon to discover the Outer Realms, then follow its branching
map. The added areas contain 8–12 chambers, additional mandatory combat,
stronger enemies and six new named bosses with distinct attack sequences.
Map and fog art are new procedural relief graphics; existing dungeon
environment art and boss sprites are reused as themed color variants.
The original 12 sites retain their earlier encounter engine and loot rules.
The original 12-site Mythic Legacy oath remains intact.

Quest examples: bosses 2 -> 4, sites discovered 8 -> 16, chambers 50 -> 175,
enemies 15 -> 50, equipment recovered 6 -> 20, crafts 3 -> 10,
dungeon clears 5 -> 15 and 50 -> 125. The new lifetime challenges extend
to 250 dungeon clears and 1,000 explored chambers. All quests are grouped
in collapsible sections. First Steps and Steady Oath retain their targets.
Some reward amounts increase with the new requirements; earned/claimed
old milestone IDs retain their original requirements and reward amounts.
Old unclaimed but already achieved quests remain claimable at the original
amount; previously claimed rewards cannot be collected again. All new
quests track lifetime counters, including existing history. Save migration
extends the site and mastery arrays with 12 zero entries; no changes to
old workouts, XP, recovery, equipment, settlement balances or active runs.
New late-game Normal/Heroic boss signature loot caps at Legendary;
Mythic signature loot can reach Mythic. Entry token costs are unchanged.

Tests: V7.7 active run + old quest migration, repeat-claim protection,
new map unlocking, the 36 new site/difficulty combinations, and 5 seeded
end-to-end campaigns using earned equipment/coins (72 clear combinations,
83–97 total runs including defeats). Existing equipment, micro-training,
custom movement, collapsible equipment, recovery/activity and crop/voyage
economy regression suites passed. Actual iOS browsing was not tested.
INSTALLATION: Export your current data first. Extract either the full ZIP
or, when already on V7.7, the update-only ZIP. Upload all extracted
files directly into the existing repository, replacing matching files.
Do not change your Pages URL or clear the browser's local data. Wait for
deployment, refresh, and close/reopen the home-screen shortcut if needed.

FORGE V7.7 — VOYAGE & CONSTRUCTION ECONOMY
==========================================
Extended voyage reward balance:
  Time extension     Additional valuables     Material discovery chance
  Standard           none                     original
  +25%               +35% (floor)             base +5 percentage points
  +50%               +75% (floor)             base +10 percentage points
  +100%              +150% (floor)            base +15 percentage points
Material chance is capped at 95%. Valuable cargo is the base quantity plus
the rounded-down bonus, and all valuables retain the one rolled rarity.
Material bundle sizes, rarity odds, regional goods, voyage seals, route
eligibility, crew speed bonuses and 1-token entry are unchanged.
Choices with zero additional cargo remain disabled. The UI previews the
exact cargo count, materials probability, duration and ration cost.
Ration cost still uses the existing time and extra cargo formula, so more
cargo costs somewhat more food; archive discounts remain 10/15/20%.

Example: a tier-6 Drakkar on the Far Northern Sea (24h base, 14 cargo)
now carries 14/18/24/35 valuables, with material chance 80/85/90/95%.
At max extension it travels for 48h without crew, consumes 55 sea rations
(44 at the maximum archive discount), and returns 35 valuables rather
than 28. All V7.6/V7.6.1 voyages already launched keep their exact old
duration, ration payment and original rolled cargo. New extensions
snapshot rewardVersion 2; the validator also accepts the original
unversioned voyage reward schema. No save migration deducts resources.

Construction and ship upgrades: starter hall, dock, ship, farm, inn,
first adventure building tier and starter extra slot/skiff retain their
old prices. Later upgrades increase timber/stone/iron progressively
from about 25% to 100% (rounded to whole materials); exact amounts are
shown in the build interface. Hall of Gods costs 28 timber, 24 stone,
16 iron and its original 2 relics (was 14/12/8/2). Jarl's Flagship costs
72 timber, 40 iron and original 2 relics (was 36/20/2). Upgrade prices
for mid and late docks, 3rd embarkment capacity, farms and mead halls
are raised too. Adventure buildings tiers 2 and 3 require 25% and 50%
more ordinary materials, rounded up. Silver and relic requirements,
discipline gates, equipment crafting costs, market exchange prices,
cosmetic currency and existing owned upgrades remain intact.
No workout, recovery, XP, dungeon combat or art changes.

Verification: automated V7.6.1 active extended voyage/active dungeon,
crops, lore, workouts and save/reload preservation; exact old and new
voyage claims, malformed snapshot rejection, 1,536 valid route/tier/
extension/rarity/material combinations, material odds and archive
discount, exact upgrade cost enforcement. Training, micro-training,
custom exercises, Hearthmarks, cosmetics, arsenal and collapse suites
also passed. A small illustrative progression simulation (3 seeds,
starting with no silver/materials/food, using legitimate voyage/market/
farm actions, but supplied training-token and discipline fixtures)
reached the flagship in 34-35 standard voyages or 30-33 voyages with
extended departures when provisioned. This tests economy feasibility,
not real workout or expected player completion times. No actual iPhone
browser or live GitHub Pages deployment tested.

Installation: export progress first. If using V7.6 or V7.6.1, extract
the update-only ZIP and upload all seven individual root-level files
to your existing GitHub Pages directory. It includes the V7.6.1 Push
art for users updating directly from V7.6. If using an earlier version,
use the full release ZIP. Keep the same URL and browser storage.
All scripts and artwork are flat and included. Refresh or reopen
after deployment; export a new backup after V7.7 loads. Older app
versions cannot validate new active V7.7 extended voyage snapshots.

FORGE V7.6.1 — PUSH ART REFINEMENT
================================
Visual-only adjustment: the Push artwork now depicts a standing stone-weighted
overhead press, replacing the deadlift-like image. The new 336 x 168 WebP is
approximately 13 KB, smaller than the old 224 x 112 asset. The illustration
was generated using the existing Norse banner as reference, preserving its
warm firelight, timber-and-shield setting and Viking character while changing
the exercise. The Push card aligns to the image top to keep the overhead
weights visible on wide displays. The service worker cache version is updated.
No changes to training, recovery, XP, game mechanics or saved data.

Installation: export progress first. If running V7.6, upload the four
individual files in the update-only ZIP to the same GitHub Pages directory,
replacing matching files. Otherwise use the full ZIP. Refresh after deployment;
use the existing URL and do not clear local storage. Artwork and package
contents checked; actual iPhone display and deployment not tested.

FORGE V7.6 — HEARTH & HARVEST
=============================
Settlement > Mead hall: construct a Wayfarer's Inn when the local Hall
reaches level 2. Upgrade through three tiers at Hall levels 2, 3 and 5,
using silver and materials. Each inn welcomes a randomly selected traveler
from a shared pool of 90 unique fictional Norse-inspired short tales
across six categories. The first traveler arrives in 1–2 hours; later
visitors arrive in 10–18, 7–12 or 4–8 hours depending on the inn tier.
Visitors wait until heard, and no tale can be collected twice across
settlements. Each new tale builds the global Saga Archive, illustrated
at 1, 30 and 60 collected tales. At 15, 45 and 75 recorded tales, sea
ration costs for extended voyages decrease by 10%, 15% and 20%.
The stories are original fantasy, not historical teachings.

Settlement > Farm: build a Hearth Garden at Hall level 2 and upgrade
through three stages, adding two, three and then four independently
planted plots. Eight crops unlock across the tiers: barley (4h), peas
(6h), turnips (2h); rye (8h), oats (12h), cabbage (10h); carrots (16h)
and apples (24h). Seed costs 2–8 Silver. Crop growth times are game
values, not real growing advice. Bone meal is an optional fertilizer at
planting: pay 4 extra Silver to shorten the entire growth timer by 20%.
It does not increase yield and cannot be applied twice. Crops grow while
offline, never spoil and must be harvested manually. Farm upgrades
increase future yields, not crops already planted. The shared pantry
turns harvested crops into sea rations at 1–3 rations per crop.

Harbor > Plan voyage: choose standard or +25%, +50% or +100% duration.
Each extension costs sea rations and one ordinary Embarkment Token (not
an extra token). Extra valuables equal the floor of base cargo times
extension fraction. Options that add no cargo are disabled. The loot
rarity and original materials, regional goods and voyage seals are
unchanged; crew reductions still apply. Silver, seeds and materials
are virtual only. Farm and inn activity does not create workout XP,
resume Hearthmarks, consume Hearthmarks, or change recovery timers.
Sea rations do not replace the dungeon's original provisions.

Original Norse-inspired artwork: two optimized transparent WebP atlases
contain the three staged designs for each of the inn, farm and archive,
eight distinct crop icons and four traveler portraits. Generated from
prompts for grounded timber-and-masonry pixel art in the prior game's
perspective and lighting. Art is displayed in the illustrated Harbor
districts and the new dedicated tabs, and cached with the app. Files
are art-heritage-buildings-v76.webp and art-heritage-items-v76.webp.
No runtime artwork service, external image requests or nested folders.

Verification: automated V7.5 save migration with active voyage and
dungeon, all 90 unique stories, eight crops, building gates, timers,
bone meal cost and duration, offline harvest, exact ration conversion,
voyage extension and crew timing, multiple settlements, duplicate and
early action prevention, corrupted save rejection, existing workout,
micro-training, equipment, cosmetics and collapse regression suites.
Image atlases visually inspected. Browser test attempted; Chromium
binary unavailable, so real browser and iPhone interaction unverified.

Installation: export progress first. If you already run V7.5, extract
the update-only ZIP and upload its nine individual root-level files to
the SAME GitHub Pages location. Otherwise extract the full ZIP and
upload all files. Replace matching files; old unused script files can
remain. Keep your existing Pages URL and browser storage, refresh or
reopen after deployment, and export a fresh backup when V7.6 loads.
Existing V7.5 data migrates automatically; do not restore an older
backup unless necessary. Older versions cannot validate V7.6 progress.

FORGE V7.5 — MICRO-TRAINING
===========================
Train > Micro-Training opens an optional quick-log panel. Select an exercise
from the same grouped exercise library (including custom exercises), or tap
Push-up, Pull-up or Bodyweight squat. The squat shortcut uses the existing
squat definition in bodyweight mode to avoid splitting its XP cap or changing
older exercise libraries. Enter resistance type, reps (1–300), and RIR (0–10).
Confirm the set was actually completed, then log it. No timer or minimum
duration; each set saves independently. The confirmation is self-reported,
not independent proof of activity. Finish/discard a regular active workout
before logging a micro-set to prevent overlapping session entries.

XP: 10 base muscle XP for every valid micro-set, including high RIR, using the
normal muscle allocation. A shared cap allows five base-XP-paying sets per
exercise per local day, combining micro and normal sets. Further sets are
recorded with recovery but zero base XP. Existing normal-session qualifying
rules, daily 400 Embarkment XP cap, personal records and completion bonuses
are unchanged. Micro-sets contribute to Embarkment Tokens and training days
and resume Hearthmarks prospectively. They do not award formal workout,
PR, rotation or leg-day bonuses. Hard sets (0–4 RIR) count in weekly qualifying
volume; lighter sets are tracked separately. Micro-sets do not feed the
formal performance-comparison/deload learning algorithm.

Recovery: for each affected muscle, estimate a fresh normal three-set
session at the same movement, resistance and RIR using existing exercise
fatigue, learning and reported readiness factors. Add 10% of that reference
window to remaining training recovery (rounded to milliseconds; 96h cap
never shortens any existing deadline). If three-set reference load is below
the normal recovery threshold, no window is added. Repeated micro-sets add
small increments rather than resetting longer timers or anatomy colors.
Existing independent moderate (12h minimum) and severe (24h minimum)
readiness holds remain unchanged, including same-day non-stacking rules.
These are configurable game estimates, not measurements of recovery or
medical guidance.

Progress has separate collapsible Micro-Training history, lifetime sets,
reps and XP per exercise, and the most recent 100 entries. All entries are
available in Calendar with a distinct Micro label; days with micro-training
are not inferred rest days. Backup and restore preserve the entries.

V7.4.1 verified migration, 10% recovery math, mixed daily caps, confirmation,
high RIR, readiness holds, history/calendar, backup/reload, active dungeon,
Hearthmark timing, and existing arsenal/fitness regression tests passed.
Automated simulated DOM and JavaScript tests, not physical iPhone testing.

Installation: export progress first. If running V7.4.1, extract the
update-only ZIP and upload its four root-level files into the existing
GitHub Pages directory. Otherwise use the full ZIP. Keep the same URL and
do not clear browser storage.

Earlier V7.4.1 notes follow.
--------------------------------------------------------------
FORGE V7.4.1 — WARRIOR'S LEGACY DISCLOSURE FIX
=============================================
Warrior's Legacy starts collapsed when entering Equipment or Explore.
Selecting equipment, changing a recipe, changing blessings or performing
other actions within that view preserves the current disclosure state.
Leaving and re-entering the view starts collapsed again.
No gameplay, equipment, workout, recovery, artwork or saved data changes.

For V7.4 users, extract the update-only ZIP and upload all four files
to your existing GitHub Pages directory. Otherwise use the full ZIP.
Export a backup before updating and keep the same published address.

FORGE V7.4 — THE WARRIOR'S ARSENAL
=================================
Installation: Export progress in Data first. If you already run V7.3.1,
the update-only archive contains eight root-level files. Otherwise extract
the full archive. Upload the extracted files to the SAME GitHub Pages
directory, replacing matching names. Keep your website address and do not
clear site storage. Open the site again once Pages finishes deploying.

The existing seven equipment slots and all 42 original item IDs are unchanged.
Six additional slots, each with Common, Uncommon, Rare, Epic, Legendary and
Mythic equipment, bring the total to 13 slots and 78 items:
  Bracers   — stronger guard and a counter on the next strike after blocking.
  Gauntlets — strike strength and guard penetration.
  Cloak     — loot luck, heavy/piercing defense, and late-tier scouting.
  War Belt  — improved draught healing and a late-tier extra starting draught.
  Leg Armor — maximum health and defense.
  Runic Relic — stronger skill and Legendary/Mythic Oathstrike.
All 36 new images use one compact transparent WebP sprite atlas.
Game benefits are fictional and do not affect fitness or recovery calculations.

Training gates: Common, Uncommon and Rare have no extra training gate.
Epic: relevant rank 4 OR 15 active training days OR 2 Heroic territories.
Legendary: rank 7 OR 40 active training days OR 5 Heroic territories.
Mythic: rank 10 OR 80 active training days OR 8 Heroic territories.
Bracers: forearms/brachialis; gauntlets: forearms/biceps; cloak:
conditioning; war belt: core; leg armor: any listed leg muscle; relic:
discipline. A qualifying alternative is sufficient. Gate applies to equip
and craft. Loot can still be obtained, held or sold when not yet eligible.
Standard blacksmith tiers, silver/material costs, seals and blueprints still
apply. New loot comes from the same expeditions and merchants (30% additional
arsenal slot pool). No new Hearthmark cosmetics or costs.

A full Mythic set of six additional slots adds at most +3 strike, +2 defense,
+9 health, +4 skill, +3 luck, +1 draught and up to +1 scouting (scouting
caps at 3). Guard improves by up to 6 percentage points; a successful block
can prime a +3 strike counter, guard penetration increases by up to 8 points,
heavy/piercing mitigation up to 6%, and draught healing up to 6 points.
Late Normal foes get a 2% HP boost, Heroic 3.5% HP and 2% attack, and Mythic
6% HP and 4% attack (rounded). New adventures snapshot these rules.
An active pre-7.4 expedition keeps its original stats, RNG and loot rules;
the inventory migrates by appending empty slots without changing old IDs.

Checks: JavaScript regression and targeted save / restore tests passed,
all 78 icons rendered individually; 150 simulated no-funded-gear campaigns
(149 cleared all Normal bosses within 40 attempts, median 13 for successes)
and 100 simulated trained campaigns (all completed all tiers, median 36
attempts). No trained run acquired all 13 Mythic items by campaign completion.
These are automated simulations, not human playtests or iPhone testing.
The new sprite atlas uses original generated art, cropped to individual
transparent icons and optimized for offline use; existing assets retained.

Earlier V7.3.1 notes follow.
--------------------------------------------------------------
FORGE V7.3.1 — CUSTOM LIBRARY ORGANIZATION
The Your custom exercises section now groups custom movements by the largest
muscle allocation using the same category order and tie-breaking rule as
Choose Exercises. Groups begin collapsed; expand any group to edit or delete
its movements. Group expansion is retained during the current app session.
No changes to exercise definitions, stored records, XP or game mechanics.

For an existing V7.3 installation, extract the update-only ZIP and replace
its five files in the same GitHub Pages directory. Otherwise use the full ZIP.
Export your progress before installing; keep the same website address.
Earlier V7.3 notes follow.
--------------------------------------------------------------
FORGE V7.3 — HEARTH & HERITAGE
=============================
Export your existing progress from Data before installing. Extract the ZIP
and upload every file into the same GitHub Pages directory, replacing matching
files. Commit and reopen the same website. Do not clear site storage.

- Hearthmarks: a new home starts with the existing 96-hour grace period.
  After that, only a completed logged lifting or cardio workout extends
  income. Light working sets count; readiness, recovery notes and warmups
  alone do not. No retroactive income in inactive gaps. Already-earned marks
  and income accrued under the old rules through migration are retained.
- Shield/sail prices are now 45, 100, 200, 350 and 600 Hearthmarks by tier.
  Already-owned designs stay owned; existing mastery gates stay in effect.
- Gallery adds 10 wood finishes, 10 banners and 9 grounds styles (including
  the respective default options). Preview and purchase once, then equip
  on individual available ships or settlements. Cosmetics do not change
  XP, combat, income rate, loot or sailing time. Original image assets kept.
- Extra: Personalized Warrior Progression opens collapsed; selecting an
  exclusion keeps the panel open until navigation.
- Train > Custom exercise library: create, edit name/category/type/muscle
  allocations and delete. A movement with past records is archived instead
  of destroying its training history; it can be restored. Edits affect
  future workouts only; a rename starts a separate named PR series. Prior
  workout set allocations and recorded XP/recovery/PRs stay intact.
  Finish or abandon an active session before editing/deleting library entries.
- No new art downloads, services, fees or external dependencies.
  Tested V7.1/V7.2 migration, readiness and rest gaps, light workout
  restart and exact 96-hour cutoff, prices/ownership/equip, custom
  create/edit/archive/restore/delete, backup validation/rollback, all tabs,
  180-day training profiles, and native canvas rendering of all 70
  ship-tier/wood combinations plus banner/grounds variations. Physical
  iPhone and full live browser execution were unavailable.

Historical V7.2 and earlier notes follow; superseded where different.
--------------------------------------------------------------
FORGE V7.2 — THE WARRIOR'S LEGACY
=================================
Installation: export your current progress JSON first. Extract the ZIP and
upload ALL individual files directly to your existing GitHub Pages directory.
Replace matching files, commit changes, and open the same site URL. Do not
delete website storage or reset progress. The archive contains no folders.

V7.2 changes:
- Fitness earns shared embarkment credit: 100 eligible XP per token, half of
  earned cardio Conditioning XP eligible, daily game-only credit cap 400.
  Future same-day PR XP is incremental per exercise, preventing session
  splitting from multiplying rewards. Prior XP and token balances retained.
- Choose two of six training-based blessings; tiers at 2/4/7/10/15/25.
  Overall Warrior level provides modest capped health/skill benefit.
  No exercise or overall rank is mandatory. Stats and gear traits snapshot
  when launching a saga. Oathstrike is a limited-use game ability.
- Free introductory mission, then Normal/Heroic/Mythic 1/2/3 tokens.
  Alternative access gates, boss phases, piercing attacks, revised mitigation,
  distinct rune puzzles, event choices, scouting, loot and first-clear rewards.
- Voyage seals, regional goods and eight regional specialties; alternative
  seal purchase. Legendary crafting costs one seal; Mythic needs three seals
  plus an appropriate Heroic boss blueprint. Previously owned gear retained.
- Settlement charters, premium cosmetic eligibility, sustained-training
  recruitment alternatives, companion talents, difficulty contracts and
  honorary Legacy oaths without resets. Fishing is now once per 24 hours,
  up to four sellable fish; surplus becomes optional expedition provisions.
- Old active dungeons keep their original combat, loot and token rules.
  Old voyages and fishing claims retain original rewards. Existing assets,
  history, exclusions, ranks, settlements and save key remain intact.
- V7.1 artwork assets are unchanged. No new remote assets or dependencies.
  All game balances are fictional; exercise/recovery decisions do not depend
  on game rewards. Rest remains allowed. No physical progress lost on defeat.

Verification: genuine V7.1 save migration, active trips and battles, backup
restore, conflicted save rollback, all tabs, multi-home three-slot sailing,
crafting, market, ability and stale action validation; 180-day PPL, Custom,
and cardio-only fitness simulations; 150 normal campaigns, 100 extended
untrained campaigns, 100 trained campaigns, seeded isolated encounters;
native canvas render of all existing game art. Actual devices and human
playtesting were not available. Economy numbers may warrant later tuning.

Earlier release notes (historical, superseded where different):
--------------------------------------------------------------
FORGE 4.0 — stabilization update
Upload all files to the existing GitHub Pages directory. Export your existing data before updating. Storage key forge-v1 remains unchanged. Existing XP is not recalculated. New daily set and cardio XP caps apply to future workouts. Recovery and effective volume are heuristic estimates. Protein goal defaults to 150 g for new entries and is adjustable. Backup date records export request, not confirmed download. Internal snapshots are not substitutes for external backups.
Remaining work: historical workout editing/recalculation, full knowledge rewrite, adaptive recovery evidence improvements, permanent achievement dates, comprehensive browser and migration testing.

V4.1: validated startup and snapshot recovery, pre-restore recovery control, bodyweight PR tolerance (2 lb or 2%), daily split bonus limits, distinct-session recovery evidence, cached comparisons, consistent effective-volume recommendations, readiness draft retention, optional custom cardio muscles, minimized rest dock and workout input drafts. Existing XP and storage key retained. Recovery estimates are heuristic. Export a backup before updating.

V4.2: muscle-specific readiness with independent severity, localized recommendation and recovery adjustments, Fair sleep option, and readiness history for cardio and lifting. Assessments alone do not change countdowns. Legacy global soreness is retained for old records.

V4.4: Calendar automatically labels past days without workouts as Rest Day from the first recorded workout onward. These are inferred labels, not saved workouts; no XP or recovery changes. Today and future dates are not automatically classified.

V4.4: Daily readiness in Recovery Forge, shared with workout planning and calendar history. Zero additional cardio fatigue leaves existing timers unchanged.

V4.5: Norse artwork, root-level WebP files, visual-only toggle stored separately. Upload every file together. Existing training data unchanged.

V4.6 Adaptive Readiness: separate 12h moderate / 24h severe soreness holds, once per severity per muscle per local day; escalation allowed, no shortening or stacking, calendar audit trail. Training deadlines and learning remain separate. Existing artwork retained.

V4.7: Custom completion up to 30 XP for 3 exercises, 6 qualifying sets and all planned exercises completed with qualifying sets. PPL rotation remains PPL-only. Independent soreness cycling starts at Mild. Readiness deadline index is rebuilt on state replacement or extension. Historical XP unchanged. Timed resistance not added.

V4.8: Choose exercises groups by largest allocation, including custom exercises. Ties follow muscle list order. Selection counts and expanded groups retained during planning. No changes to training calculations or saved schema.

V4.9: Norse SVG warrior redesign, with braided hair, beard, leather trim and shaded muscle regions. Existing selectable muscle paths and recovery behavior retained.

V5.0: four root-level character artworks with independently selectable translucent muscle overlays. Overlay alignment is illustrative, not anatomical measurement.

V5.1: individually traced front/back character muscle contours, softer borderless overlays. Artwork and saved data unchanged. Some muscle regions are approximated over clothing; mirrored sides are approximate.

V5.2: brighter recovery green, subtle muscle dividers and persistent white selected-muscle outline on both views. Artwork and muscle paths unchanged.

V5.3: Codex unlocks by discipline level; previously studied entries remain accessible. New stone-lifting PNG icons. Existing iOS home-screen shortcuts may need to be re-added after exporting a backup.

V5.4: derived overall soreness, readiness hold color progression, 100 distinct Codex lessons (existing studied indices retained), discipline history in Extra, Uruz anvil icons.

V5.5: Asgardian visual skin, root-level SVG corner ornaments and CSS. Existing artwork toggle also controls new skin. No changes to application logic or storage.

V5.6: Optional exclusions (up to three) affect only overall level. Qualifying Legs or completed Custom with full Legs coverage earns +20 discipline and +15 conditioning XP once per local day, prospectively.

V5.7: Front lat overlays on both figures; Core replaces Abs at the same index (12), expands front overlay to obliques; adds cable woodchop, dumbbell side bend and Pallof press. Existing XP, recovery and backup indices unchanged.

V6.0 — LEGACY OF THE NORTH (Settlement expansion)
Upload every file in this archive into the SAME existing FORGE GitHub Pages directory, replacing matching names. All files are at the archive root. You can leave older version-specific files in the repository; index.html now loads settlement-v60.js and app-v60.js. Keep the existing GitHub Pages URL and export a JSON backup before updating.

Settlement: earn 1 expedition token per 250 newly logged muscle XP (including qualifying training bonuses), with unused XP and tokens accumulating. Prior muscle XP remains unchanged and does not retroactively produce tokens. Conditioning, discipline and loot do not produce expedition XP. An expedition spends one token, not muscle XP. One expedition at a time; a reward is fixed on departure and can be claimed once when the timer ends, even after closing the app. Durations are 30 minutes, 2 hours, 4 hours and 8 hours; deeper destinations unlock by overall level OR upgrading the hall. All rewards are fictional in-game items, not real money. Common 55%, Uncommon 25%, Rare 14%, Epic 5%, Legendary 0.9%, Mythic 0.1%; building materials are found directly on 20% of trips. Every trip brings silver, which can be traded for materials (including rare relics) without relying exclusively on luck.

Six hall stages, three dock stages, three ship stages, original pixel-art visuals, inventory, market and a 40-event journal. Fishing unlocks at the first dock, lasts one hour, can launch every four hours, and requires no token. Dock and ship upgrades improve the yield. Fish trade for silver. The system is an asynchronous visual expedition game, not a controllable dungeon combat game.

All progress is saved with the existing forge-v1 data and included in JSON export, validated on restore, and available offline after the updated service worker caches the files. Older backup files have no settlement fields and create a new settlement when restored; restoring an older snapshot or backup rewinds settlement progress along with training records. Export a fresh backup after updating and regularly thereafter. Device time is used for timers; local saves and clocks are not server-authoritative. No new external network requests, accounts, purchases, or dependencies.

Verification performed: JavaScript syntax and ZIP integrity checks; actual app logic executed in a simulated DOM with persistent storage, controlled time, backup restores and conflicting storage writes. 60-day Push/Pull/Legs/Cardio/rest comparison against V5.7 confirmed unchanged training fields. Actual canvas scenes rendered and visually inspected separately. A real iOS/Safari or headless browser test was unavailable in this environment; verify the installed app on your device.

V6.1 — THE 16-BIT EDITION
Visual-only expansion of V6.0. Brand-new original 16-bit-style male/female front/back warrior sprites and 12 Norse scene illustrations created with the built-in image generation tool as two sprite atlases (prompts: four full-body front/back Norse warrior anatomical pose reference; twelve Norse landscape, training, character, recovery, codex, glory and vault scene tiles). Raster tiles were cropped and optimized into low-resolution palette-limited WebP art. Four pixel corner ornaments, two achievement-status icons and a molten Uruz anvil icon are original pixel artwork. Interactive muscle map contours were retraced against the new character sprites, including front lats and Core; same numeric IDs, click/tap targets, recovery colors, keyboard roles and white selected-muscle outline. Covered anatomy is approximate, as before. Subtle moving waterfall, water highlights and campfire in the existing Settlement scene respect reduced-motion preferences. All artwork is at the archive root.

No changes to earning rules, training statistics, recovery intelligence, readings, settlements, expedition logic, backups or saved data schema. Maintain the same GitHub Pages URL; export a backup before updating and upload every file, overwriting existing names. It is safe to leave prior version-specific files in the repository; the v6.1 service worker replaces the old offline cache when installed, and old version files are no longer requested. The application may need a refresh after deploying. An existing iOS home-screen shortcut may retain the previous icon; export a backup first if updating the shortcut. Saved workout data size does not change solely because artwork is smaller.

Verification: syntax and archive integrity, required asset references, visual raster overlay alignment review, existing settlement/backup simulation (including offline timers and double-claim guards), 60-day side-by-side workout and recovery comparison against the previous stable training engine. Real iOS/Safari interaction and service worker behavior not independently verified.

V6.2 — AGE OF EXPLORATION
Upload every extracted file in the full archive into your existing FORGE repository directory, overwriting matching names. If V6.1 is already installed and working, the separate update-only archive contains just the six changed files and can be uploaded instead. Do not upload the ZIP itself. Keep the same URL and export a current Data vault backup before updating.
 
Progress: Personal records and Workout history now start collapsed whenever Progress is opened. All fitness calculation rules, muscle IDs, recovery, discipline, codex and XP are unchanged. The game is optional and separately accessed from Settlement.

World: Select one of 16 marked sites across eight regions of a zoomable pixel map. First placement is free and preserves a legacy village. Additional settlements cost increasing silver and begin with a starter hall and skiff. Relocation costs silver, retains upgrades and is blocked while that harbor has outstanding voyages or fishing. Each settlement has independent hall, dock, fleet, and one to three embarkment slots. Extra slots and higher-tier vessels require Discipline levels, construction and silver/materials.

Embarkments: Every 100 newly earned muscle XP across all groups yields one Embarkment token; the XP itself is never spent. Existing unused tokens, remaining credit, and in-flight voyages are migrated without re-earning already spent tokens. Seven vessel tiers unlock seven voyage routes from 30 minutes to 24 hours. Longer routes give better rarity distributions, material chances and cargo; every new voyage yields sellable valuables. Six troop types have individualized workout-record or activity prerequisites and silver recruitment costs. Troops can be assigned to one voyage at a time, reduce travel time by up to 20% combined, and never reduce the reward quality. Rewards are decided on departure, with no repeat claims. Existing fishing is retained. Timed expeditions are asynchronous, not manually controlled combat.

Hearthmarks: Each placed settlement passively produces vanity-only currency based on its hall tier. The account-wide income clock pauses 96 hours after the last qualifying workout, documented recovery entry or daily readiness check-in. This deliberately permits necessary recovery without penalizing it. Future production resumes when a new qualifying activity is recorded; the inactive gap is not credited. Earned Hearthmarks never expire, cannot buy gameplay upgrades, and unlock 20 shield and 20 sail designs in addition to both starter designs. Each unlocked design is available across the fleet; equip on an idle vessel. Animated scenes respect reduced-motion preferences. All progress remains local, has no monetary value and is included in the Data vault backup.

Verification: syntax checks, archive integrity, root-level asset references, legacy migration, controlled-time offline voyages and income, independent harbors and crew, personal-record prerequisites, unlock and purchase controls, double-claim protection, backup validation, conflict protection, and a 60-day differential simulation against the original fitness logic (48 workout logs, including 12 cardio days). Canvas artwork rendered and reviewed separately. Actual iPhone/Safari UI interaction and deployed GitHub service-worker behavior were not tested here. Local device clock and saved data are not server-authoritative. Export regularly, and test the update in your actual browser.

V7.0 — THE NORSE SAGAS
Installation: Export your existing FORGE data before updating. Extract the full ZIP and upload EVERY file at the same existing GitHub Pages repository path, replacing matching names. All files are at the root. The new entry point is index.html with app-v70.js, exploration-v70.js, sagas-v70.js and sagas-v70.css. Older version-specific files can remain; the new service worker uses its own cache version. No server, account, network requests outside the app origin, or paid assets are required. Refresh after deployment. Do not delete existing site data.

The Adventure button in Settlement opens a separate playable RPG. Place your first settlement on the existing world map if you have not already done so. Twelve linked adventure locations are discovered on a successful return from earlier rooms; six contain named bosses. Each location has Normal, Heroic and Mythic difficulty; clear the previous difficulty to unlock the next. Higher difficulty increases enemy strength and high-rarity gear odds. There are 36 site/difficulty combinations, repeatable adventures, 14 milestone quests and 6 optional rotating contracts. Periodic visitors arrive after safe returns and stay until you accept or dismiss their offers.

One free introductory dungeon entry is available for every save; later entries spend one Embarkment token, shared with the existing timed sea voyages. Fitness XP itself is never spent. Active dungeon choices are saved immediately, can be resumed indefinitely and have no real-time deadline. A single active manual dungeon is allowed across the world, separate from the existing timed per-harbor ship capacity. Choose among different chamber routes, manage party health, strike, guard, use a runic skill, consume healing draughts, solve rune sequences, choose random encounter outcomes, and retreat whenever you choose. Returning safely secures collected valuables, equipment and companion XP. Defeat discards only unbanked loot; existing progress and equipment remain safe. A successful boss return earns a trophy and unlocks further routes. Higher tiers and boss rewards have better loot odds. Rewards are fictional with no real-world monetary value.

42 original equipment designs across seven slots and six rarities; equip, sell or craft gear. The existing six recruitable troops retain their voyage benefits and now have named dungeon companion roles and up to 20 companion levels; choose up to one companion initially and two with a tier-2 barracks. Companions cannot serve on a sea voyage and dungeon simultaneously. Seven independent three-tier settlement buildings have functional bonuses; hall, dock, shipyard, fishing, Hearthmarks, twenty unlockable sails and twenty shield designs are all retained. Settlement relocation remains blocked while its dungeon or voyages are active. World and adventure progress are preserved in the existing local JSON backup and internal snapshot; restoring an older backup also rewinds game progress. Older versions cannot read V7.0 adventure progress; use a fresh V7.0 backup after updating.

Original programmatically rendered pixel-art maps, portraits, equipment, buildings and dungeon scenes; turn-based chamber navigation, not a free-roaming action game. Some boss art shares sprite geometry with different themes. All gameplay assets are built into the root-level scripts, so the package remains small. No additional artwork folders. The fitness engine is unchanged.

Verification: syntax and ZIP/asset checks; V6.2 world migration; V6.0/6.1 legacy migration and all V6.2 world regression tests; simulated manual dungeon choices, persistent combat turns, shared token balance, stale-action protection, retreats, defeat, all 12 Normal sites, six bosses, Heroic and Mythic gate and final boss, gear crafting and resource safeguards, companion availability, building gates, contracts and one-time visitor/quest rewards, backup restoration and conflicting storage rollback. A 60-day comparison with V5.7 (48 sessions, 12 cardio included) produced identical fitness state. Separate balance simulation used seeded token credit with only loot-earned gear and no artificially injected crafting materials; all Normal sites were completed. Native canvas scenes were rendered and reviewed. A headless Chromium launch was attempted but the actual browser executable was missing. Real iOS/Safari interaction and deployed service-worker behavior remain unverified; check the game on your device. Local device state is not tamper-proof.

V7.1 — THE ILLUSTRATED NORTH
A visual-only expansion of V7.0. The fitness, XP, readiness, recovery,
save/restore, world progression, economy, and dungeon rules are identical.
The V7.0 art is retained as an offline/loading fallback. The existing user
data key and backup schema are unchanged.

Fresh original pixel-art atlases were generated for eight Norse hero/companion
characters, twelve creature sprites (six ordinary environment archetypes and
six unique bosses), 42 equipment pieces, sixteen trading/event props, sixteen
building/dock/longhouse pieces, eight vessel pieces, and twelve environmental
paintings. Images were requested as detailed, recognizable grounded Nordic
pixel art, consistent in lighting and perspective, isolated transparent
atlas grids except for panoramic environment paintings. The finished asset
paths are the root-level art-warriors-v71.webp, art-monsters-v71.webp,
art-gear-v71.webp, art-props-v71.webp, art-buildings-v71.webp,
art-ships-v71.webp, and art-scenes-v71.webp. The two relief maps and fog
overlay are world-map-v71.webp, saga-map-v71.webp, and saga-fog-v71.webp.
No third-party asset downloads or runtime external image services are needed.
The seven ship hulls grow with their actual tier; equipped shield and sail
designs are drawn on the vessels, with 20 unlockable plus one starting
design of each. Hall level six extends the level-five great hall with
fortified sides. Building tiers use extensions and banners; the two genders
and six companions have consistent base looks, with equipped item artwork
shown separately (not misleadingly painted onto their bodies). The twelve
dungeons share six environment archetypes with unique boss sprites.
Maps preserve the same locations and lock/unlock rules, and unknown saga
territories are covered by fog. All artwork is local WebP with a small
number of root-level files, cached for offline use. No cloud service needed.

Installation: make and keep a current JSON export. Extract the archive and
upload ALL individual files at the same GitHub Pages directory, replacing
matching files. Do not change your Pages URL or delete the site's local data.
Refresh once the deployment finishes; a previously installed shortcut may
need to be closed and reopened for the new service worker to take over.
The new scripts are art-atlas-v71.js and art-v71.js and art-v71.css; all
prior gameplay scripts remain unchanged. Checks performed: legacy expedition
and economy regression suite, saga progression/combat/backup regression suite,
60-day fitness comparison, and native canvas render checks of every art atlas,
both maps, all vessel tiers, cosmetic designs, boss scenes, equipment and
buildings. A real iPhone/Safari session was not available for testing.
