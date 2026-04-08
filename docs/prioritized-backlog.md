# HoldDown Prioritized Backlog

This backlog is organized to help HoldDown move from concept MVP to a launchable product with clear sequencing. Priorities use a simple scale:

- `P0`: Must-have for MVP
- `P1`: High-value next step after MVP
- `P2`: Important, but not blocking early launch
- `P3`: Future expansion

Each ticket includes a goal, scope, and acceptance criteria so it can become implementation work quickly.

## P0: Core MVP

### HD-001: Build landing and navigation shell

Priority: `P0`
Owner: Frontend

Goal:
Create the main app shell that introduces HoldDown and supports navigation between core screens.

Scope:

- Welcome hero
- Navigation tabs
- Mobile-first responsive layout
- HoldDown brand framing

Acceptance Criteria:

- User can navigate between all MVP screens
- Layout works on phone and desktop widths
- Landing copy clearly explains surf-specific value

### HD-002: Create onboarding assessment flow

Priority: `P0`
Owner: Frontend / Product

Goal:
Collect user inputs needed to personalize early training.

Scope:

- Experience level
- Typical wave size
- Confidence after wipeouts
- Comfortable dry-land hold
- Main goal

Acceptance Criteria:

- User can complete and save assessment
- Inputs persist locally
- Assessment data updates recommended training path

### HD-003: Personalize default training track

Priority: `P0`
Owner: Product / Frontend

Goal:
Map onboarding answers to a recommended starting track.

Scope:

- Beginner track
- Intermediate recovery track
- Heavy surf prep track
- Basic rules for assignment

Acceptance Criteria:

- Assessment outputs a recommended track
- Track recommendation is visible on home screen
- Users can override track manually

### HD-004: Build guided training session timer

Priority: `P0`
Owner: Frontend

Goal:
Deliver the core training loop through a timed guided session.

Scope:

- Phase-based timer
- Session title and duration
- Start and reset controls
- Phase labels

Acceptance Criteria:

- User can start a session and see phases progress correctly
- Session ends in a completed state
- Reset restores default state cleanly

### HD-005: Add three MVP training tracks

Priority: `P0`
Owner: Product / Content

Goal:
Ship the first surf-specific training options.

Scope:

- Beginner Calm Set
- Recovery Between Sets
- Heavy Surf Prep

Acceptance Criteria:

- Each track has its own duration, copy, and phase sequence
- User can select any track
- Recommended track changes with profile

### HD-006: Build hold-down simulation mode

Priority: `P0`
Owner: Frontend / Product

Goal:
Create the signature surf-specific feature that differentiates HoldDown.

Scope:

- One-wave hold-down scenario
- Two-wave set scenario
- Long turbulence scenario
- Phase-based simulation player

Acceptance Criteria:

- User can choose and run a scenario
- Simulation phases update correctly
- Completion updates user progress

### HD-007: Add haptics support where available

Priority: `P0`
Owner: Frontend

Goal:
Make transitions feel embodied and surf-relevant on supported devices.

Scope:

- Vibrate on phase change
- Safe fallback on unsupported devices

Acceptance Criteria:

- Supported devices vibrate on key transitions
- Unsupported devices continue normally without errors

### HD-008: Build progress dashboard

Priority: `P0`
Owner: Frontend

Goal:
Give users a reason to feel progress after completing sessions.

Scope:

- Longest hold
- Recovery score
- Streak
- Confidence trend
- Readiness badge

Acceptance Criteria:

- Progress metrics update after session completion
- Values persist locally
- Dashboard is readable on mobile

### HD-009: Add safety academy screen

Priority: `P0`
Owner: Product / Content

Goal:
Make safe use central to the product.

Scope:

- Dry-land-first guidance
- Never train in water alone
- Blackout risk warning
- Urge vs danger framing

Acceptance Criteria:

- Safety section is visible and easy to reach
- Safety copy is direct and unambiguous
- Product does not present unsafe performance messaging

### HD-010: Persist user profile and progress locally

Priority: `P0`
Owner: Frontend

Goal:
Retain user state between visits without backend complexity.

Scope:

- Profile storage
- Progress storage
- Safe fallback for corrupt data

Acceptance Criteria:

- Returning users keep assessment data
- Returning users keep progress state
- App recovers gracefully from invalid local data

## P1: Retention and Usability

### HD-011: Add session history

Priority: `P1`
Owner: Frontend

Goal:
Help users see a record of completed training.

Scope:

- Date completed
- Session type
- Duration
- Completion status

Acceptance Criteria:

- Completed sessions appear in history
- History persists locally
- History is visible from progress or home

### HD-012: Add post-session check-in flow

Priority: `P1`
Owner: Product / Frontend

Goal:
Capture emotional and recovery feedback after training.

Scope:

- Stress rating
- Recovery rating
- Confidence for next surf
- Optional session note

Acceptance Criteria:

- User is prompted after session completion
- Responses update readiness and confidence views
- Check-in can be skipped

### HD-013: Add audio-guided cues

Priority: `P1`
Owner: Frontend / Audio

Goal:
Make sessions feel coached rather than mechanical.

Scope:

- Voice or tone cues at phase changes
- Optional mute setting
- Separate training and simulation cue styles

Acceptance Criteria:

- User hears cues during session playback
- Audio can be disabled in settings
- App remains usable if audio fails to load

### HD-014: Add pause and resume controls

Priority: `P1`
Owner: Frontend

Goal:
Improve usability during interruptions.

Scope:

- Pause current timer
- Resume from paused state
- Preserve phase and remaining time

Acceptance Criteria:

- User can pause and resume both training and simulation
- Timer state remains accurate

### HD-015: Build settings and preferences screen

Priority: `P1`
Owner: Frontend

Goal:
Let users control reminders and session behavior.

Scope:

- Audio on or off
- Haptics on or off
- Reminder preference
- Reset local data

Acceptance Criteria:

- Preferences persist locally
- Changes affect sessions immediately where relevant

### HD-016: Add reminders and habit loop messaging

Priority: `P1`
Owner: Product / Frontend

Goal:
Encourage repeated weekly usage.

Scope:

- Pre-surf reminder
- Weekly training reminder
- Home dashboard encouragement states

Acceptance Criteria:

- User can opt into reminders
- Reminder messaging is surf-specific
- Home screen reflects consistency and next-step cues

### HD-017: Improve progress model with readiness score

Priority: `P1`
Owner: Product / Frontend

Goal:
Track meaningful surf readiness rather than raw hold numbers alone.

Scope:

- Confidence trend weighting
- Session consistency weighting
- Recovery check-in weighting

Acceptance Criteria:

- Readiness score changes based on user behavior
- Score explanation is visible in UI

## P1: Structured Product Depth

### HD-018: Build programs screen

Priority: `P1`
Owner: Frontend / Product

Goal:
Turn isolated sessions into goal-based plans.

Scope:

- Program catalog
- Program details
- Current week state
- Next session recommendation

Acceptance Criteria:

- User can browse available programs
- User can enroll in a program
- Home screen shows the current plan

### HD-019: Add three structured programs

Priority: `P1`
Owner: Product / Content

Goal:
Translate core use cases into repeatable training journeys.

Scope:

- Overhead Surf Confidence
- Faster Between-Set Recovery
- Bigger Day Readiness

Acceptance Criteria:

- Each program contains multiple sessions
- Programs have a clear weekly cadence
- Program difficulty aligns with onboarding profile

### HD-020: Add adaptive plan recommendations

Priority: `P1`
Owner: Product / Frontend

Goal:
Make plans feel personalized over time.

Scope:

- Adjust plan based on confidence
- Adjust based on completed sessions
- Adjust based on check-in feedback

Acceptance Criteria:

- Plan suggestions update after progress changes
- Users understand why recommendations changed

## P2: Monetization and Analytics

### HD-021: Define free vs premium access rules

Priority: `P2`
Owner: Product

Goal:
Create a premium model without making the free product feel empty.

Scope:

- Free session limits
- Premium programs
- Premium simulations
- Premium analytics

Acceptance Criteria:

- Clear rules exist for which features are locked
- Premium messaging aligns with product value

### HD-022: Add paywall screen and upgrade flow

Priority: `P2`
Owner: Frontend / Product

Goal:
Introduce paid conversion at the right moment.

Scope:

- Upgrade prompt
- Feature comparison
- Premium bundle messaging

Acceptance Criteria:

- Locked features route to paywall
- Benefits are clearly surf-specific
- User can dismiss without blocking core experience

### HD-023: Add richer analytics events

Priority: `P2`
Owner: Frontend / Data

Goal:
Measure product usage and conversion behavior.

Scope:

- Onboarding completion
- Session starts and completions
- Simulation usage
- Program enrollment
- Upgrade interest

Acceptance Criteria:

- Key product events are defined and emitted
- Event naming is consistent across flows

### HD-024: Create premium training bundles

Priority: `P2`
Owner: Product / Content

Goal:
Package value around surf-specific outcomes.

Scope:

- 30-Day Hold-Down Prep
- Big Wave Readiness
- Pre-Season Surf Reset

Acceptance Criteria:

- Bundles have distinct messaging and outcomes
- Bundles are visible in premium areas

## P2: Trust and Content

### HD-025: Expand safety academy into lesson cards

Priority: `P2`
Owner: Content

Goal:
Increase trust and education depth.

Scope:

- Short lesson modules
- Beginner lesson progression
- Surf-specific safety topics

Acceptance Criteria:

- Users can open and complete multiple lessons
- Lessons are clearly written for surfers

### HD-026: Add coach or expert voice to content

Priority: `P2`
Owner: Product / Content

Goal:
Improve credibility with recognized surf or breathwork expertise.

Scope:

- Coach introductions
- Expert notes
- Program attribution

Acceptance Criteria:

- At least one part of the product references expert-backed guidance
- Attribution feels trustworthy, not promotional

## P3: Platform and Expansion

### HD-027: Add backend user accounts and sync

Priority: `P3`
Owner: Full-stack

Goal:
Move beyond local-only storage.

Scope:

- User auth
- Cloud sync
- Cross-device progress

Acceptance Criteria:

- Users can log in and keep progress across devices

### HD-028: Build native mobile app

Priority: `P3`
Owner: Mobile

Goal:
Improve habit strength and mobile quality once the product loop is validated.

Scope:

- Native iOS app
- Background audio
- Better haptics
- Offline access

Acceptance Criteria:

- Core training loop works natively
- Native app improves session completion and reuse

### HD-029: Add wearables and health integrations

Priority: `P3`
Owner: Mobile / Integrations

Goal:
Add recovery depth once the base product is working.

Scope:

- Apple Health
- Heart rate recovery support
- Wearable sync

Acceptance Criteria:

- Recovery data can be imported where supported
- Value is clearly explained to users

### HD-030: Build coach and surf school dashboard

Priority: `P3`
Owner: Full-stack / Product

Goal:
Open a B2B path for training organizations.

Scope:

- Coach accounts
- Athlete roster
- Program assignment
- Team progress view

Acceptance Criteria:

- Coaches can track athlete completion and confidence trends
- Dashboard supports multiple athletes cleanly

## Suggested Sprint Order

### Sprint 1

- HD-001
- HD-002
- HD-003
- HD-004
- HD-005

### Sprint 2

- HD-006
- HD-007
- HD-008
- HD-009
- HD-010

### Sprint 3

- HD-011
- HD-012
- HD-013
- HD-014
- HD-015

### Sprint 4

- HD-016
- HD-017
- HD-018
- HD-019
- HD-020

### Sprint 5

- HD-021
- HD-022
- HD-023
- HD-024
- HD-025
- HD-026

## Recommended Next Five Tickets

If we were building right now, I’d tackle these next:

1. HD-011: Add session history
2. HD-012: Add post-session check-in flow
3. HD-013: Add audio-guided cues
4. HD-015: Build settings and preferences screen
5. HD-018: Build programs screen
