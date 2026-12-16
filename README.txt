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
