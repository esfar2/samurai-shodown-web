# Samurai Shodown Web — Phase 1 Foundation Design

> **Version:** v1.0 | **Author:** Kimi Code CLI | **Date:** 2026-07-03
> **Status:** Approved | **Classification:** Internal Use Only

## 1. Context

This document is the design specification for **Phase 1: Foundation** of the `samurai-shodown-web` project. It is derived from the full Product Requirements Document (`samurai_shodown_prd.md`) and intentionally scopes the first deliverable to a small, testable, working slice of the full game.

The full PRD describes a 24-week, commercial-scale browser fighting game. Phase 1 establishes the core engine, input, collision, and basic combat so later phases have a stable foundation.

## 2. Goals

1. Create the `samurai-shodown-web` repository with Vite + TypeScript + PixiJS v8.
2. Run a deterministic 60fps game loop with fixed timestep.
3. Support keyboard and gamepad input.
4. Implement a minimal character state machine.
5. Implement AABB collision (pushboxes, hitboxes, hurtboxes).
6. Enable two placeholder characters to move, jump, attack, block, and win/lose rounds.
7. Establish unit-test coverage for engine logic with Vitest.
8. Set up a single CI workflow (lint, typecheck, test, build).

## 3. Scope

### 3.1 In Scope

| Area | Phase 1 Deliverable |
|------|---------------------|
| Repo | `samurai-shodown-web` initialized, PRD imported, design doc committed |
| Build | Vite + TypeScript + PixiJS v8 + Vitest |
| Game loop | Fixed 60fps with accumulator, capped delta |
| Input | Keyboard (arrows + A/S/D/F) + Gamepad API |
| State machine | IDLE, WALK, CROUCH, JUMP, ATTACK, BLOCK_STAND, BLOCK_CROUCH, HIT_STUN, KNOCKDOWN |
| Collision | Pushbox separation, hitbox vs hurtbox, hitbox vs block hurtbox |
| Combat | Standing/crouching/jumping normal attacks; health; K.O.; round reset; basic blocking |
| Characters | 2 test characters (Haohmaru + one other) with minimal frame data |
| Stage | 1 static placeholder background |
| Assets | CC0 placeholder sprites and SFX |
| UI | Health bars, timer, round indicators, minimal menu |
| Tests | Unit tests for loop, collision, state machine, damage, blocking |
| CI | One GitHub Actions workflow |

### 3.2 Out of Scope

- Backend/signaling server (Phase 5).
- Special moves, Rage Gauge, WFT, Rage Explosion (Phase 2).
- Weapon Clash, disarm, unarmed combat (Phase 2).
- Just Defense, Guard Break, Lightning Blade (Phase 2).
- Arcade/VS/Online/Practice/Tutorial/Gallery modes beyond a test harness.
- Full 12-character roster.
- Parallax backgrounds, visual effects beyond basic hit flash.
- Voice acting and music.
- Deploy workflows, Docker, issue templates.

## 4. Architecture

### 4.1 High-Level Structure

```
src/
  main.ts              → entry point, boot, start game loop
  Game.ts              → scene manager, mode switching
  GameLoop.ts          → fixed timestep, accumulator, RAF
  InputManager.ts      → poll keyboard + gamepad, produce InputState
  Renderer.ts          → PixiJS application, 320x224 internal resolution, scaling
  Match.ts             → owns two Characters, stage, round rules, camera
  Character.ts         → state machine, position, velocity, frame data lookup
  CharacterData.ts     → frame data and constants for test characters
  CollisionSystem.ts   → AABB overlap, pushbox resolution, hit detection
  HUD.ts               → health bars, timer, round dots
  config.ts            → game constants (FPS, resolution, gravity, etc.)
  types/
    GameTypes.ts       → shared enums and interfaces
    InputTypes.ts      → InputState, GameButton, etc.
  utils/
    MathUtils.ts       → clamp, lerp, AABB helpers
```

### 4.2 Module Responsibilities

| Module | Responsibility |
|--------|----------------|
| `main.ts` | Initialize Pixi, load assets, instantiate `Game`, attach to DOM. |
| `Game.ts` | Hold current scene/menu/match; handle transitions. |
| `GameLoop.ts` | Manage `requestAnimationFrame`, fixed timestep updates, render interpolation. |
| `InputManager.ts` | Abstract keyboard/gamepad into a single `InputState` per frame. |
| `Renderer.ts` | Render the Pixi stage at 320×224 with nearest-neighbor scaling. |
| `Match.ts` | Update both characters, run collision, check round/match end. |
| `Character.ts` | Own state machine, animation frame, hitboxes/hurtboxes, health. |
| `CharacterData.ts` | Static frame data for test characters. |
| `CollisionSystem.ts` | Resolve pushbox overlap and detect hit/hurt interactions. |
| `HUD.ts` | Draw UI overlay on top of gameplay. |

## 5. Core Systems

### 5.1 Game Loop

- `FPS = 60`, `FRAME_TIME = 1000 / 60`.
- Accumulator pattern:
  - `delta = min(now - last, FRAME_TIME * 3)`.
  - Accumulate `delta`.
  - While `accumulator >= FRAME_TIME`, call `update(FRAME_TIME)` and decrement.
  - Render once per animation frame with `interpolation = accumulator / FRAME_TIME`.
- Deterministic update order every frame:
  1. Poll input.
  2. Update both characters.
  3. Resolve collisions.
  4. Apply damage and K.O. checks.
  5. Update camera.
  6. Render.

### 5.2 Input

- `InputState` is a single byte/number of bit flags:
  - bit 0: up
  - bit 1: down
  - bit 2: left
  - bit 3: right
  - bit 4: lightSlash
  - bit 5: mediumSlash
  - bit 6: heavySlash
  - bit 7: kick
- Keyboard default bindings:
  - Move: Arrow keys
  - Light Slash: `A`
  - Medium Slash: `S`
  - Heavy Slash: `D`
  - Kick: `F`
- Gamepad polling via `navigator.getGamepads()` each frame.
- No motion-input buffer in Phase 1 (added in Phase 2).
- SOCD cleaning: last-input priority for left+right.

### 5.3 Character State Machine

States:

```typescript
enum CharacterState {
  IDLE,
  WALK_FORWARD,
  WALK_BACKWARD,
  CROUCH,
  CROUCH_IDLE,
  JUMP_RISE,
  JUMP_APEX,
  JUMP_FALL,
  ATTACK_STAND,
  ATTACK_CROUCH,
  ATTACK_AIR,
  BLOCK_STAND,
  BLOCK_CROUCH,
  HIT_STUN_STAND,
  HIT_STUN_CROUCH,
  HIT_STUN_AIR,
  KNOCKDOWN,
}
```

Each state has:
- `canEnter(currentState, input)`
- `onEnter(character)`
- `onUpdate(character, input)`
- `onExit(character)`
- `isInterruptible` flag (recovery frames are not).

Transition triggers: input, state timer expiry, animation end, hit detection.

### 5.4 Collision

Box definition (relative to character position):

```typescript
interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}
```

Collision types:
- `pushbox`: prevents character overlap.
- `hurtbox`: vulnerable area; `vulnerability: 'all' | 'high' | 'low'`.
- `hitbox`: active attack area; carries damage, hitstun, blockstun, pushback, hitLevel.

Resolution order per frame:
1. Pushbox separation (move characters apart if overlapping).
2. Hitbox → opponent hurtbox (if not blocking or wrong block level).
3. Hitbox → opponent block hurtbox (if blocking correctly).
4. Weapon Clash detection is **out of scope** for Phase 1.

### 5.5 Combat

- Health = 100.
- Damage values (approximate, balance later):
  - Light Slash: 8%
  - Medium Slash: 14%
  - Heavy Slash: 28%
  - Kick: 6%
- Attack frame data: startup / active / recovery.
- Block:
  - Hold back: blocks high/mid.
  - Hold down-back: blocks low.
  - Chip damage = 5% of base damage.
  - Pushback on block.
- K.O. when health ≤ 0; round reset after ~2s.
- Match is best of 3 rounds.

## 6. Assets

### 6.1 Visuals

- Use CC0 placeholder sprites from OpenGameArt (e.g., a generic fighter base).
- Minimum animations per character: idle, walk, crouch, jump, light attack, medium attack, heavy attack, hitstun, knockdown, block.
- Color-swap or tint to distinguish Player 1 and Player 2.
- One static stage background (CC0).

### 6.2 Audio

- Minimal SFX: light hit, heavy hit, block, swing.
- Synthesized or CC0 placeholders.
- No music or voice in Phase 1.

## 7. UI/HUD

- Health bars: top-left (P1) and top-right (P2), mirrored.
- Timer: center top, 60s countdown.
- Round indicators: small dots below timer.
- Minimal main menu: "Local VS" button that loads the test match.

## 8. Testing

- Test framework: Vitest.
- Tests mirror `src/` structure under `tests/`.
- Required test coverage:
  - GameLoop accumulator behavior.
  - AABB overlap detection.
  - Character state transitions.
  - Damage calculation.
  - Blocking rules (high/low, chip damage).
  - Input state bit packing.

## 9. CI/CD

Single GitHub Actions workflow `.github/workflows/ci.yml`:

1. Checkout code.
2. Setup Node.js 20.
3. `npm ci`
4. `npm run lint`
5. `npm run typecheck`
6. `npm run test`
7. `npm run build`

No deploy workflows or Docker in Phase 1.

## 10. Dependencies

| Package | Purpose |
|---------|---------|
| `pixi.js` | WebGL 2D rendering |
| `vite` | Build tool / dev server |
| `typescript` | Type safety |
| `vitest` | Unit testing |
| `eslint` | Linting |
| `prettier` | Formatting |

## 11. Risks & Mitigation

| Risk | Mitigation |
|------|------------|
| PixiJS v8 API changes | Pin exact version; consult official docs. |
| Gamepad API inconsistencies | Test with Xbox/PS controllers; provide keyboard fallback. |
| Performance on mid-tier GPUs | Keep internal resolution low; batch draws. |
| Placeholder assets don't fit style | Acceptable for Phase 1; original art in Phase 3. |

## 12. Open Questions

1. Which second test character should be implemented alongside Haohmaru? (Recommend Nakoruru for variety.)
2. Which CC0 asset pack should be used for placeholders? (To be decided when sourcing assets.)
3. Should the repo be public or private? (Default: public for open-source visibility.)

## 13. Exit Criteria

Phase 1 is complete when:

- [ ] Repository exists locally with design doc and PRD committed.
- [ ] `npm install`, `npm run dev`, `npm run test`, and `npm run build` all succeed.
- [ ] Game loop runs at 60fps in browser.
- [ ] Two characters can be controlled by keyboard and gamepad.
- [ ] Characters can move, crouch, jump, and perform normal attacks.
- [ ] Blocking reduces damage to chip damage and applies pushback.
- [ ] Health depletes and K.O. triggers round reset.
- [ ] HUD shows health, timer, and round indicators.
- [ ] All engine logic has unit tests passing.

---

*Derived from `samurai_shodown_prd.md` v1.0.*
