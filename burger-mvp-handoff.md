# Burger Game MVP Handoff Document

## Overview

This document is the authoritative handoff for designing and building a mobile-first burger cooking game MVP. The product is a portrait-orientation, one-handed, mobile-native kitchen tactics game built for short sessions, readable mastery, and generous progression. It is explicitly not a direct clone of Papa's-style station micromanagement and not a freemium grind machine modeled around player pain. The target implementation stack for the MVP is React Native, chosen to fit the existing commercial app pipeline and keep development costs down while enabling fast iteration.[cite:76][cite:81][cite:121]

The game uses timed levels, a streak-first reward structure, and a premium-integrity monetization model with a free entry slice and a one-time unlock for the full game. The intended emotional loop is pressure, recovery, momentum, and protection of momentum. The game should feel clean, fast, fair, and generous, with the player's skill reducing resource consumption rather than monetization pressure forcing spend.[cite:57][cite:61][cite:126][cite:35]

## Product Vision

The product vision is a mobile-native cooking game where mastery comes from sequencing, prioritization, and timing rather than drag precision or hand coordination burden. The player should feel like they are running a smart, efficient burger counter under pressure, not wrestling with UI or performing tiny garnish tasks. Sessions should be short enough to fit naturally into mobile life, but deep enough to make improvement visible and satisfying over repeated play.[cite:54][cite:39][cite:47]

The experience should preserve the tension and readability that make time-management games compelling, but modernize the formula through portrait ergonomics, one-thumb viability, reduced dexterity tax, and a cleaner economy. The best mobile retention reference is the positive tension structure seen in Royal Match, where players protect valuable momentum states through clear, rational spending decisions, but the monetization implementation here should remain aligned to a one-time unlock philosophy.[cite:57][cite:61][cite:126][cite:35]

## Design Constitution

The following constitution is binding unless explicitly amended. All future human and AI contributors should treat these rules as defaults that must be defended, not suggestions that can be casually drifted away from.

### Purpose

This game is a portrait, one-handed, mobile-native kitchen tactics game built around short sessions, readable mastery, generous progression, and premium integrity. It is not a port of older restaurant games, and it is not a freemium extraction product.[cite:54][cite:35]

### Pillar 1: One-thumb first

The game must be comfortably playable one-handed on a modern iPhone in portrait orientation. High-frequency actions must be thumb-reachable, low-precision, and executable with tap, swipe, or press-and-hold only. If a mechanic depends on tiny targets, edge-of-screen gymnastics, or regular two-handed correction, it violates the product vision.[cite:47][cite:49][cite:54]

### Pillar 2: Skill over dexterity

Challenge must come from sequencing, prioritization, timing, queue management, and tradeoffs under pressure, not fiddly assembly or drag accuracy. If mastery depends on physical coordination more than decision quality, the design is wrong for this product.[cite:54][cite:118][cite:119]

### Pillar 3: Short satisfying sessions

A normal level should fit into roughly 60 to 120 seconds and feel complete, replayable, and interruption-friendly. Complexity should emerge through layered systems and progression, not from bloated input sequences inside a single order.[cite:39][cite:33]

### Pillar 4: Timed core loop

The game uses an overall level timer as the primary pacing and fail-state mechanic. Time is intentionally part of the design because it creates readable urgency, supports bonus-time mechanics, and gives resource systems a clear object to manipulate. Secondary pressure systems may support the timer, but should not overwhelm it or replace it with chaotic micro-timers everywhere.[cite:147][cite:111][cite:140]

### Pillar 5: Generous economy

The player should feel rich, respected, and in control. Reward cadence should be frequent and trust-building. Skillful play should reduce how quickly protective resources are consumed. The game should create clear reasons to spend resources, but should not create artificial starvation to force spending.[cite:57][cite:61][cite:64][cite:128]

### Pillar 6: Premium integrity

The monetization model is free-to-trust with a one-time unlock for the full game. The game must not rely on forced ads, pay-to-win tuning, pain-point consumables, or systems designed primarily to create payment pressure. Optional cosmetic or content expansions later are acceptable if they do not compromise the core economic fairness.[cite:35][cite:68]

### Pillar 7: MVP discipline

The MVP exists to prove the burger loop, portrait ergonomics, level timer tension, streak-first economy, and premium unlock fit. Features that do not strengthen those proofs should be cut from the MVP.[cite:81][cite:102]

### Non-goals

The MVP will not:

- Require landscape play.[cite:54]
- Depend on drag-and-drop as a core interaction.[cite:54][cite:47]
- Use tiny visual distinctions as the main source of difficulty.[cite:54]
- Stretch engagement primarily through grind, timer walls, or currency starvation.[cite:57][cite:128]
- Add social, guild, PvP, or large live-ops systems to the MVP.[cite:81]
- Copy Papa's station fiddliness or Cooking Fever-style economy bloat.[cite:54]

### Default pushback rule

Every proposed feature or change must identify which pillar it strengthens. If it weakens a pillar or introduces a non-goal, the default response is rejection plus a compliant alternative. Changes that intentionally violate the constitution require an explicit override or ADR with a clear tradeoff statement.[cite:95][cite:103][cite:120]

## Core Game Concept

The player runs a compact burger counter during short lunch-rush style levels. Customers appear in a queue with readable order cards. The player manages a small number of stations under an overall timer, aiming to complete enough successful orders to hit the level goal before time runs out. Performance depends on correctly sequencing grill work, assembly, fry timing, and service decisions while preserving streaks and avoiding waste.[cite:147][cite:118][cite:54]

The fantasy is not culinary realism. It is tactical kitchen flow. The player is rewarded for pattern recognition, batching, forward planning, and protecting momentum under pressure. The game should feel closer to an arcade tactics puzzle than to a simulation-heavy restaurant builder.[cite:118][cite:119]

## Target Audience and Value Proposition

The game is built for players who enjoy cooking and time-management games but are turned off by awkward landscape controls, excessive fiddliness, and freemium bloat. It should also appeal to players who enjoy generous but tense mobile economies where win streaks, reward ladders, and visible momentum create strong “one more run” energy.[cite:54][cite:57][cite:61]

The value proposition is straightforward: a modern, one-thumb burger game with real skill expression, short sessions, clear stakes, and respectful monetization. The product should feel premium in integrity, even before the one-time unlock is purchased.[cite:35][cite:57]

## Platform and Technical Direction

The MVP should be built in React Native to align with the existing team workflow and keep velocity high across iOS-focused mobile development. React Native remains a viable platform for MVP delivery when the product is scoped to casual 2D interaction, deterministic logic, and careful performance discipline rather than engine-scale rendering. Current ecosystem guidance emphasizes the New Architecture era, Hermes-oriented performance, and intentionally chosen state management rather than framework sprawl.[cite:76][cite:78][cite:82][cite:121]

The implementation should assume iOS first, portrait only, and touch interaction only. The experience should be optimized for modern iPhone screens, with comfortable one-handed interaction as a primary requirement rather than a nice-to-have.[cite:47][cite:49][cite:54]

## Core Loop

The core loop for a single level is:

1. Enter a level with an optional pre-level prep decision.
2. Read the queue and immediately start burger and fry production.
3. Sequence actions across grill, assembly, and serve stations while the overall level timer counts down.
4. Complete enough successful orders to satisfy the level goal before time expires.
5. Earn rewards based on win/loss, order quality, speed, and current streak ladder.
6. Decide whether to spend protective resources on streak preservation or continue effects after a failure.
7. Progress into the next level, where difficulty or new mechanics slightly increase.[cite:127][cite:147][cite:135]

The player should understand, at all times, what the goal is, how much time remains, how their streak is doing, and what they are protecting by winning this level.[cite:140][cite:126]

## Level Structure

Each level is a short, self-contained lunch rush. The default target duration should be around 75 to 100 seconds during early and mid-MVP content, with some easier levels shorter and some challenge levels slightly longer. The player loses when the level timer expires before the success condition is met. Secondary soft failures, such as angry customers leaving or burning food, should matter because they reduce scoring efficiency and make the level harder to recover, but they should not dominate the design more than the main timer.[cite:147][cite:111][cite:114]

The win condition for MVP should be one of two simple forms:

- Hit a target number of successful orders before time expires.
- Hit a target score before time expires.

Start with one, not both, during first balancing passes. A target successful order count is easier to reason about and clearer for early tuning. A score target is more flexible later when combo and quality systems are expanded.[cite:118][cite:147]

## Core Pressure Systems

The primary pressure system is the overall level timer. This provides the main fail state, the basic emotional rhythm, and the cleanest resource interaction via bonus time and continue effects.[cite:147]

The supporting pressure systems are:

- Customer patience, which decays over time and falls faster when neglected.
- Food quality decay, especially for fries and overheld finished items.
- Queue complexity, which rises as more customers wait and order variety increases.
- Mistake recovery cost, such as wasted patties or assembly corrections consuming valuable seconds.[cite:118][cite:119][cite:114]

These systems exist to support the timer, not replace it. The player should feel pressure from the kitchen state without having to read six separate panic meters at once.[cite:118][cite:54]

## Stations and Player Actions

The first restaurant should use exactly three active stations during most play:

1. Grill station.
2. Assembly station.
3. Serve station.

A fries component should exist but be visually and mechanically folded into this structure rather than creating a fourth equally demanding station on day one. It can begin as an automatic timed basket action or a contextual side-panel action attached to assembly or serve.[cite:54][cite:39]

### Grill station

The grill station is the main production station.

Core actions:

- Tap an empty grill slot to place a raw patty.
- Tap a cooking patty to pull it when ready.
- Optional: auto-flip if the doneness model is simplified to a single timing bar.
- Optional later: tap once to flip and once to pull if testing shows it remains one-thumb friendly.

The MVP should strongly prefer a simple single-doneness success band and an overcooked fail band rather than undercook, medium, well-done, and micro-precision variants. Burnt patties should be recoverable through waste and replacement, not catastrophic.[cite:54][cite:119]

### Assembly station

The assembly station is where prepared components become a completed order.

Core actions:

- Tap highlighted ingredients in the required sequence.
- Completed assembly auto-snaps into a tray or bag.
- Missing or extra ingredient errors should be detectable immediately.

Do not use drag-and-drop for the MVP. Taps are faster, more accessible, and easier to tune for one-thumb play.[cite:47][cite:49][cite:54]

### Serve station

The serve station finalizes an order.

Core actions:

- Tap a finished tray that matches a queued customer.
- Optional later: swipe the order card downward into a serve zone.
- Serve feedback should clearly communicate perfect, good, sloppy, or late.

Serving should be satisfying and fast. It is the release valve that converts pressure into reward.[cite:118]

### Fries subsystem

Fries should begin as a low-complexity, high-value side system.

Core actions:

- Tap fry basket to start a batch.
- Tap ready fries to collect and attach to an order.
- If held too long, fries become stale and lose quality or become unusable.

The fry mechanic adds valuable sequencing pressure without becoming another full recipe tree.[cite:118][cite:119]

## Input Grammar

The game should use a deliberately small interaction vocabulary:

- Tap: place, select, collect, serve.
- Swipe: optional serve or quick-dismiss utility interactions only.
- Press-and-hold: rare emergency or power actions.

No pinching, rotating, tiny drag paths, or chained gesture complexity should exist in the MVP. This is a thumb game, not a hand game.[cite:47][cite:49][cite:54]

## MVP Content Scope

The initial burger restaurant should be tightly constrained.

### Queue and station limits

- 3 grill slots.
- 4 customer queue slots visible at once.
- 1 fries batch slot.
- 1 completed-order holding area.

### Core burger order set

- Plain burger.
- Cheeseburger.
- Double burger.
- Bacon burger.
- Burger combo with fries.
- VIP or rush order variant.

These six order shapes are enough to create meaningful variation without turning the recipe space into noise.[cite:54][cite:33]

### Order attributes

- Patty count: single or double.
- Cheese: yes or no.
- Bacon: yes or no.
- Fries: yes or no.
- Optional early later unlock: sauce profile or special topping.

The first 20 to 30 minutes of play should avoid more than 3 modifiers on a card.[cite:54]

## Difficulty Progression

Progression should be layered. New levels should introduce one wrinkle at a time rather than compound multiple new demands simultaneously. This follows the same “unlock depth gradually” structure that works well in layered progression systems and was already identified as a key design preference.[cite:33][cite:35]

A sample 20-level MVP sequence:

1. Plain burgers only.
2. Cheeseburgers introduced.
3. Double patties introduced.
4. Streak bonus tutorialized.
5. Fries introduced.
6. First flagged hard level plus pre-level Prep Token option.
7. Bacon burgers introduced.
8. VIP customer type introduced.
9. Customer patience becomes more visible.
10. First challenge level with tight timer.
11. Combo meals emphasized.
12. Waste or burnt-patty recovery introduced.
13. Queue pressure increases to 4 customers.
14. Mastery chest milestone.
15. Service streak bonus improved.
16. Rush wave formatting introduced.
17. Premium save tutorial appears on first meaningful fail state.
18. Inspection-style level with stricter quality needs.
19. Mixed-menu stress test.
20. Restaurant capstone level.[cite:33][cite:135][cite:147]

## Scoring and Performance

The MVP scoring model should be simple enough to understand but rich enough to support mastery.

Recommended scoring components:

- Base points per completed order.
- Bonus for fast service.
- Bonus for perfect assembly.
- Bonus for combo meal completion.
- Multiplier from active win streak ladder or in-level service chain.
- Penalty for waste, burnt food, or abandoned customers.

Avoid opaque formulas in the UI. The player should understand why a run felt strong or weak.[cite:118][cite:140]

## Timer Design

Time is central to the genre feel and should remain central here. The overall level timer should be large, readable, and positioned where it can be checked at a glance without competing with thumb interaction zones. Time pressure should escalate naturally as the level nears its end, and this escalation should be supported with music, UI urgency cues, and reward tension rather than hidden manipulation.[cite:147][cite:111]

Because time is kept in the core loop, it also becomes a clean target for systems to manipulate:

- Bonus time can be awarded for strong streak play or clutch moments.
- Continues can restore or extend time.
- Pre-level prep can grant extra starting seconds on challenge days.
- Some levels can trade time for better rewards.[cite:147][cite:127]

## Streak-First Economy

The recommended meta structure is a streak-first economy modeled after the positive tension pattern seen in strong puzzle games. Successful puzzle games frequently use short-cycle streak ladders and loss-aversion mechanics to make repeated wins feel more meaningful and losses more costly in a way players can understand immediately.[cite:135][cite:126][cite:140]

The core pattern is:

- Winning builds momentum.
- Momentum improves rewards.
- Losing damages momentum.
- Different resources exist to protect or restore different layers of momentum.[cite:126][cite:128]

### Win streak ladder

The MVP should use a visible 5-step ladder:

- Win 1: +10 percent coin bonus.
- Win 2: +20 percent coin bonus.
- Win 3: +35 percent coin bonus and 1 Prep Token.
- Win 4: +50 percent coin bonus and mastery chest progress boost.
- Win 5 and beyond: capped +50 percent coin bonus plus recurring streak drops.

This is long enough to create protectable value and short enough to feel attainable.[cite:135][cite:136]

### Protectable states

The player should be visibly protecting:

- Their current win streak.
- Their multiplier rewards.
- Their mastery chest progress.
- Their flagged challenge-day payoff.

Losing should hurt because it breaks momentum, not because the economy starves the player.[cite:126][cite:57]

## Currencies and Spend Logic

The MVP should use only three currencies or value layers.

### Coins

Coins are the main soft currency. They are earned frequently and generously, and used for low-stakes upgrades, cosmetics, and selected prep options. Frequent coin rewards help create the “player feels rich” emotion that underpins a trust-based economy.[cite:57][cite:64]

Uses:

- Kitchen upgrades.
- Cosmetic unlocks.
- Cheap pre-level prep options.
- Small retry conveniences that do not protect streaks.

### Prep Tokens

Prep Tokens are pre-level advantage resources used before flagged hard levels or challenge days. Their purpose is foresight spending. The player sees a difficult level coming and chooses a kitchen advantage to improve their odds. This is analogous to pre-level booster logic in puzzle games, where the spend is deliberate and understandable before the failure state occurs.[cite:127][cite:61]

Uses:

- Start with one cooked burger ready.
- Extra fry basket buffer.
- Slower customer patience decay for the first 20 seconds.
- One free burnt-patty save.
- +5 starting seconds on certain challenge days.

### Gold Tickets

Gold Tickets are the premium-feeling protective resource. Even if earned generously, they must feel precious because they protect meaningful momentum. Puzzle economy analysis consistently highlights premium spend around loss aversion, such as protecting streaks, multipliers, or near-won runs.[cite:126][cite:140]

Uses:

- Continue after a failed level with +12 seconds and partial kitchen recovery.
- Preserve the streak ladder after one failure.
- Retry a challenge day without losing mastery-chain progress.

For MVP, Gold Tickets should not be purchasable endlessly in a way that undermines premium integrity. They can exist in the free segment as a taste of the protection model and become more available through progression after the full unlock.[cite:35][cite:126]

## Monetization Model

The commercial model should be free-to-trust with a one-time unlock for the full game. The free segment should include enough meaningful content to prove the game is real and good, not a crippled demo. A reasonable free slice is the first restaurant or the first 30 to 45 minutes of structured progression.[cite:35][cite:68]

After the free slice, the one-time unlock grants:

- Full access to the game progression.
- All core restaurant levels and future base content updates in the same product line.
- Full reward track access and full mastery system.
- Ongoing accumulation and utility for premium-feeling protective resources.

The game should not rely on forced ads or endless consumable purchases. Optional cosmetics or later expansion packs are acceptable only if they do not distort core balance.[cite:35][cite:57]

## Reward Philosophy

The reward model should feel abundant. The player should regularly receive coins, streak rewards, mastery progress, and occasional protective resources. Royal Match analyses repeatedly highlight restrained pressure paired with frequent rewards and event structures as a core part of the perceived fairness loop.[cite:57][cite:61][cite:67]

This game should mimic the emotional structure, not the business model. Rewards should feel like positive reinforcement for engagement and competence, not bait for future monetization pain.[cite:57][cite:64]

## Reward Systems for MVP

The MVP should include the following reward systems:

- Post-level coin payout.
- Win streak ladder rewards.
- Daily login or daily service chest.
- Restaurant mastery bar with milestone chests.
- Mission board with simple rotating objectives.

Do not build expiring seasonal battle passes for MVP. If a pass-like progression exists, it should be permanent and tied to restaurant mastery or franchise progression rather than FOMO expiration.[cite:67][cite:57]

## Upgrades

Upgrades should reduce friction or open meaningful tactical options, not just lengthen grind.

Good upgrade categories:

- Grill recovery or cook window forgiveness.
- Fry hold-time extension.
- Slight patience decay reduction.
- Faster serve feedback or bagging animation.
- Small starting-time bonus on certain level types.
- Increased mastery rewards.

Avoid upgrades that trivialize the entire game or create the feeling that spending is mandatory to clear content. Skill should remain the dominant factor in preserving resources and building streaks.[cite:128][cite:57]

## Customer Types

Customer variety should emerge through a small number of meaningful behavioral modifiers.

Recommended MVP customer archetypes:

- Standard customer, baseline behavior.
- Impatient customer, faster patience decay.
- Big tipper, rewards fast accurate service.
- Combo customer, wants burger plus fries.
- VIP customer, higher score and stronger frustration penalty.

Keep customer presentation readable. Behavior should be graspable at a glance from iconography and subtle animation rather than extra text blocks.[cite:118]

## Level Flags and Hard Levels

The game should clearly identify some levels as more difficult. Royal Match-style pre-level spend tension works because the player knows a hard level is coming and sees a reason to use a preparatory resource.[cite:127][cite:61]

Possible level flags:

- Rush Hour.
- Inspection Day.
- VIP Visit.
- Combo Frenzy.
- Tight Timer.

When a level is flagged, the player should be offered optional Prep Token usage before starting.[cite:127]

## User Interface and Screen Layout

The UI must be portrait-first and one-thumb viable. The lower two-thirds of the screen should contain nearly all high-frequency interaction zones. Important read-only state like timer, streak, score target, and queue should remain readable at a glance but not interfere with input.[cite:47][cite:49][cite:54]

A recommended layout:

- Top bar: timer, target progress, streak indicator, pause.
- Upper-middle: customer queue cards.
- Center: grill station.
- Lower-middle: assembly controls.
- Bottom: serve area and contextual action affordances.

The design should be optimized for the natural thumb zone rather than symmetrical screen aesthetics.[cite:47][cite:49]

## UX Requirements

The UX should prioritize:

- Large tap targets, at least 44x44 points on iOS-aligned sizing guidance.[cite:47]
- Clear immediate feedback for every action.
- Distinct visual states for raw, cooking, ready, perfect, stale, burnt, and served.
- Very low input ambiguity.
- High readability under pressure.
- Minimal text during live play.

Error states should be recoverable and understandable. The player should almost never wonder what happened or why a result occurred.[cite:118][cite:140]

## Audio and Juice Direction

The moment-to-moment feel will depend heavily on satisfying feedback. Even in MVP, the game should have strong micro-feedback for patty placement, readiness, serving, perfect streak moments, and near-loss saves. Timer urgency, positive serve sounds, and streak escalation audio can amplify the pressure-release loop created by the timed structure.[cite:147][cite:111]

Audio and juice should support readability, not overwhelm it. Avoid cluttered soundscapes that make the kitchen feel noisy instead of crisp.

## Art Direction Notes

Art assets will be produced externally, but the implementation team still needs clear functional requirements. Art should prioritize readable silhouettes, clear state transitions, and UI legibility over realism. Ingredients, patties, fries, and customers should be stylized enough to read instantly on a phone screen. Every interactive object needs obvious visual state changes.[cite:54][cite:47]

The art system should support:

- Clean restaurant UI with strong contrast.
- Readable order cards.
- Characterful but not noisy customer designs.
- Distinct states for kitchen items.
- A premium-feeling casual aesthetic rather than noisy hypercasual clutter.

## Technical Architecture

The recommended React Native architecture should separate deterministic game logic from the rendered UI. Casual game guidance for React Native consistently points to performance-sensitive architecture, deliberate state boundaries, and avoiding unnecessary rerenders as crucial for smooth play.[cite:75][cite:76][cite:78][cite:82]

### Recommended stack

- React Native with current architecture support.[cite:76][cite:88]
- TypeScript for all gameplay logic.
- Zustand for session and meta state where fast updates are needed.[cite:75]
- Reanimated for motion and touch feedback.[cite:82][cite:86]
- Minimal backend dependency for MVP, ideally none for core gameplay.

Skia should only be introduced if the art or animation plan truly requires it. Standard image composition is safer for the first pass.[cite:82]

### Layered architecture

Use three logical layers:

1. Pure game domain layer.
2. Thin presentation/UI layer.
3. Meta progression and economy layer.

The pure game domain layer should contain no view logic. It should be testable in isolation through TypeScript unit tests and simulation scripts.[cite:75][cite:78]

## State Model

Recommended domain objects:

- `SessionState`: level timer, score, streak state, reward modifiers, fail/win status.
- `KitchenState`: grill slots, fry slot, ready components, held food quality.
- `QueueState`: active customers, patience values, pending templates, served count.
- `MetaState`: coins, prep tokens, gold tickets, upgrades, unlocks, mastery progress, premium unlock state.
- `Config`: level parameters, recipe templates, reward tables, tuning constants.

This model should support deterministic simulation without requiring a rendered screen.[cite:75][cite:80]

## Tick Model and Timing

The business logic should run on a deterministic tick loop, for example 5 to 10 updates per second, while animations interpolate smoothly on the client side. This keeps the game logic reasoned, testable, and stable under AI-assisted development, where hidden coupling between animation and logic can quickly produce bugs.[cite:80][cite:82]

Avoid tying game correctness directly to rendering frame rate. Logic should remain stable even if visual performance fluctuates temporarily.[cite:82][cite:89]

## Performance Requirements

Because React Native is being used for a casual game rather than a traditional app, performance discipline is essential. RN guidance in 2026 emphasizes careful architecture, minimal rerenders, and avoiding overly chatty state updates, especially in performance-sensitive interactive experiences.[cite:76][cite:78][cite:82]

Practical requirements:

- Keep active gameplay state updates tightly scoped.
- Use selectors to avoid rerendering the whole screen on every tick.
- Avoid overly nested component trees in gameplay screens.
- Keep asset sizes optimized for mobile.
- Profile early on real iPhones, not only simulators.[cite:78][cite:82][cite:89]

## Save and Data Model

The MVP should support local persistence for meta progression, unlocks, and settings. Core gameplay should be offline-capable. No backend should be required to play levels, earn rewards locally, or progress through the free slice.[cite:81][cite:87]

Persist:

- Currency balances.
- Unlock state.
- Upgrade state.
- Restaurant progression.
- Streak state if intentionally persistent across sessions.
- Settings and accessibility preferences.

Be explicit about whether streaks persist across app closes or reset daily. For MVP, a persistent streak may be more motivating if it is not too punishing to lose.[cite:140][cite:145]

## Accessibility and Comfort

The game should support:

- Large readable UI.
- High contrast option if needed.
- Color-independent state cues for food status.
- Reduced haptics or reduced motion settings.
- Left- or right-thumb comfort through centered or adaptable controls if practical.

The product goal is broad mobile comfort, not niche speedrunner precision.[cite:47][cite:49]

## Telemetry and Balancing Metrics

The MVP should collect only the most useful metrics needed to validate the design:

- Level completion rate by level.
- Average remaining time on successful clears.
- Average fail reason, time expiration, patience collapse, waste spiral.
- Prep Token spend rate before flagged levels.
- Gold Ticket spend rate on continues and streak saves.
- Streak ladder distribution.
- Session length.
- Retry rate.
- Free-to-unlock conversion rate.

These metrics are sufficient to determine whether the timer pressure, reward generosity, and difficulty curve are working.[cite:81][cite:84][cite:126]

## AI-Assisted Development Workflow

The project will be built in an AI-augmented workflow. Because AI-generated implementation can drift quickly without strong constraints, all agents and developers should be given the constitution, this handoff document, and a short set of mandatory implementation rules. Good documentation practice emphasizes keeping the vision clear, concise, and directly attached to production decisions rather than letting it become shelfware.[cite:97][cite:102][cite:120]

### Mandatory AI instructions

Every AI coding context should include these rules:

- Treat the constitution as binding.
- Push back on ideas that violate one-thumb play, timed core loop clarity, premium integrity, or MVP discipline.
- Do not introduce drag-and-drop, landscape assumptions, or unnecessary meta currencies.
- Keep gameplay logic deterministic and separated from UI.
- Prefer simpler readable systems over clever complexity.
- When a request conflicts with the constitution, explain the conflict and propose a compliant alternative.
- Only proceed with a violating change if explicitly told that a constitution override is approved.[cite:120][cite:95][cite:103]

## Suggested Repository Structure

A practical repo layout:

```text
/docs/
  game-constitution.md
  burger-mvp-handoff.md
  mvp-spec.md
  /adr/
    ADR-001-platform-and-input.md
    ADR-002-timed-core-loop.md
    ADR-003-monetization-model.md
/src/
  /game/
    core/
    state/
    systems/
    balance/
  /ui/
    screens/
    components/
    animations/
  /meta/
    economy/
    progression/
    persistence/
/assets/
  art/
  audio/
  data/
```

This split keeps design governance, ADRs, game logic, and UI concerns understandable for both humans and AI.[cite:95][cite:103]

## ADR Recommendations

Create early ADRs for:

- React Native as MVP platform.
- Portrait and one-thumb interaction policy.
- Timed level loop as primary fail state.
- One-time unlock monetization model.
- Three-currency economy cap.

ADR practice is useful here because major product decisions should not be rediscovered or casually reversed later.[cite:95][cite:98][cite:103]

## Build Order

Recommended implementation sequence:

1. Write the constitution and core handoff files into the repo.
2. Implement the pure TypeScript game domain.
3. Build a graybox playable level with placeholder UI.
4. Add timer, queue, grill, fries, serve loop.
5. Tune 5 to 10 sample levels.
6. Add streak ladder and currencies.
7. Add pre-level prep flow and post-failure protection flow.
8. Integrate art and juice.
9. Add local persistence.
10. Run TestFlight balancing pass.[cite:81][cite:82][cite:121]

## Initial Graybox Success Criteria

A graybox prototype is successful when:

- It is fun to play five times in a row.
- The player can understand the loop without explanation after a short tutorial.
- One-handed portrait play feels natural.
- Levels usually finish within the intended time window.
- The player feels tension from the timer without feeling physically overwhelmed.
- Streak rewards are noticeable and worth protecting.
- Losing creates a rational desire to preserve momentum, not frustration at artificial unfairness.[cite:147][cite:135][cite:126]

## Open Questions to Resolve During First Sprint

The following questions should be resolved through prototype testing rather than theory alone:

- Should patties require a flip action, or is a single doneness pull cleaner?
- Should the win condition be target orders or target score for MVP?
- How generous should bonus-time effects feel before they trivialize the timer?
- Should Gold Tickets preserve streak automatically or offer the player a choice between continue and streak save?
- Should streaks persist across app restarts?
- Should fries be introduced early or slightly later in the first restaurant?

These are tuning questions, not vision questions. They should be explored without violating the constitution.[cite:120][cite:147]

## First Sprint Deliverables

The first sprint should aim to deliver:

- Constitution committed to repo.
- This handoff document committed to repo.
- One graybox playable level in React Native.
- Basic state model and deterministic tick loop.
- Grill, assembly, and serve interactions with placeholder visuals.
- One timer-based fail condition.
- One win condition.
- Basic post-run result screen.

If the first sprint tries to do more than that, scope is already drifting.[cite:81][cite:121]

## Summary Direction

The MVP should be a portrait, one-thumb, burger rush game built around a readable level timer, short high-quality sessions, a visible win streak ladder, and a generous but disciplined premium-integrity economy. The product should feel modern, respectful, and tactically satisfying, with skillful play preserving valuable momentum states and protective resources rather than spending being required to survive.[cite:54][cite:57][cite:126][cite:35]

Everything in implementation should serve that outcome. If a future idea makes the game fiddlier, grindier, more manipulative, less readable, or less one-hand friendly, it is probably wrong unless the team explicitly chooses to break the constitution for a clearly stated reason.[cite:120][cite:54]
