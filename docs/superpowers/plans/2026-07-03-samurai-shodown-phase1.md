# Samurai Shodown Web — Phase 1 Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the core engine foundation: Vite + TypeScript + PixiJS project, 60fps fixed-timestep loop, keyboard/gamepad input, character state machine, AABB collision, basic combat, health/K.O., and a minimal local VS test match with placeholder assets.

**Architecture:** Single-page Vite app with a deterministic fixed-timestep game loop. Game state lives in plain TypeScript objects; PixiJS renders them. Modules communicate through well-defined types in `src/types/`. No backend in Phase 1.

**Tech Stack:** Vite 5.x, TypeScript 5.x, PixiJS v8, Vitest, ESLint, Prettier.

## Global Constraints

- Node.js 20+ LTS.
- TypeScript strict mode enabled.
- Internal gameplay resolution: 320×224; render with nearest-neighbor scaling.
- Game loop: fixed 60fps (`FRAME_TIME = 1000 / 60`).
- No external backend dependencies in Phase 1.
- All non-trivial logic must have a unit test.
- Commit after each task.

---

## Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `vitest.config.ts`
- Create: `.eslintrc.cjs`
- Create: `.prettierrc`
- Create: `public/index.html`
- Create: `src/main.ts`
- Modify: `.gitignore` (ensure `node_modules`, `dist` ignored)

**Interfaces:**
- Consumes: none.
- Produces: runnable `npm install`, `npm run dev`, `npm run test`, `npm run build`.

- [ ] **Step 1: Write `package.json`**

```json
{
  "name": "samurai-shodown-web",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "lint": "eslint src tests --ext .ts",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write 'src/**/*.ts' 'tests/**/*.ts'"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@typescript-eslint/eslint-plugin": "^7.0.0",
    "@typescript-eslint/parser": "^7.0.0",
    "eslint": "^8.57.0",
    "prettier": "^3.2.0",
    "typescript": "^5.4.0",
    "vite": "^5.2.0",
    "vitest": "^1.4.0",
    "jsdom": "^24.0.0"
  },
  "dependencies": {
    "pixi.js": "^8.0.0"
  }
}
```

- [ ] **Step 2: Write `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "module": "ESNext",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src", "tests"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 3: Write `tsconfig.node.json`**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts", "vitest.config.ts"]
}
```

- [ ] **Step 4: Write `vite.config.ts`**

```typescript
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': '/../src',
    },
  },
});
```

- [ ] **Step 5: Write `vitest.config.ts`**

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.test.ts'],
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
```

- [ ] **Step 6: Write `.eslintrc.cjs`**

```javascript
module.exports = {
  root: true,
  env: { browser: true, es2022: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  rules: {
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
  },
};
```

- [ ] **Step 7: Write `.prettierrc`**

```json
{
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2
}
```

- [ ] **Step 8: Write `public/index.html`**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Samurai Shodown Web</title>
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        background: #000;
        overflow: hidden;
      }
      #game {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      canvas {
        image-rendering: pixelated;
      }
    </style>
  </head>
  <body>
    <div id="game"></div>
    <script type="module" src="/../src/main.ts"></script>
  </body>
</html>
```

- [ ] **Step 9: Write minimal `src/main.ts`**

```typescript
import { Game } from './Game';

const container = document.getElementById('game');
if (!container) throw new Error('Missing #game container');

const game = new Game(container);
game.start();
```

- [ ] **Step 10: Install dependencies and verify commands**

Run:
```bash
npm install
npm run typecheck
npm run lint
npm run test
npm run build
```

Expected: all commands succeed (tests may have no files yet).

- [ ] **Step 11: Commit**

```bash
git add package.json tsconfig.json tsconfig.node.json vite.config.ts vitest.config.ts .eslintrc.cjs .prettierrc public/index.html src/main.ts .gitignore
git commit -m "chore: scaffold Vite + TypeScript + PixiJS project"
```

---

## Task 2: Game Loop

**Files:**
- Create: `src/GameLoop.ts`
- Create: `src/Game.ts`
- Create: `src/types/GameTypes.ts`
- Create: `tests/engine/GameLoop.test.ts`

**Interfaces:**
- Consumes: none.
- Produces: `GameLoop` class with `start(update, render)`, `stop()`.

- [ ] **Step 1: Write failing test**

```typescript
import { describe, it, expect, vi } from 'vitest';
import { GameLoop } from '../../src/GameLoop';

describe('GameLoop', () => {
  it('calls update with fixed timestep', async () => {
    const loop = new GameLoop();
    const update = vi.fn();
    const render = vi.fn();
    loop.start(update, render);

    await new Promise((r) => setTimeout(r, 100));
    loop.stop();

    expect(update).toHaveBeenCalled();
    expect(update.mock.calls[0][0]).toBeCloseTo(1000 / 60, 5);
  });
});
```

Run:
```bash
npm run test -- tests/engine/GameLoop.test.ts
```
Expected: FAIL (GameLoop not defined).

- [ ] **Step 2: Implement `src/GameLoop.ts`**

```typescript
export class GameLoop {
  private rafId: number | null = null;
  private lastTime = 0;
  private accumulator = 0;
  private readonly fps = 60;
  private readonly frameTime = 1000 / 60;
  private readonly maxDelta = this.frameTime * 3;

  start(update: (dt: number) => void, render: (interpolation: number) => void): void {
    this.lastTime = performance.now();
    const tick = (now: number) => {
      const delta = Math.min(now - this.lastTime, this.maxDelta);
      this.lastTime = now;
      this.accumulator += delta;
      while (this.accumulator >= this.frameTime) {
        update(this.frameTime);
        this.accumulator -= this.frameTime;
      }
      render(this.accumulator / this.frameTime);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  getFps(): number {
    return this.fps;
  }

  getFrameTime(): number {
    return this.frameTime;
  }
}
```

- [ ] **Step 3: Implement `src/Game.ts` skeleton**

```typescript
import { GameLoop } from './GameLoop';

export class Game {
  private loop: GameLoop;

  constructor(private container: HTMLElement) {
    this.loop = new GameLoop();
  }

  start(): void {
    this.loop.start(
      (dt) => this.update(dt),
      (interp) => this.render(interp),
    );
  }

  private update(_dt: number): void {
    // TODO: game state update
  }

  private render(_interpolation: number): void {
    // TODO: render
  }
}
```

- [ ] **Step 4: Add `src/types/GameTypes.ts`**

```typescript
export interface Vec2 {
  x: number;
  y: number;
}

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}
```

- [ ] **Step 5: Run tests**

```bash
npm run test -- tests/engine/GameLoop.test.ts
```
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/GameLoop.ts src/Game.ts src/types/GameTypes.ts tests/engine/GameLoop.test.ts
git commit -m "feat(engine): add fixed 60fps game loop"
```

---

## Task 3: Input System

**Files:**
- Create: `src/types/InputTypes.ts`
- Create: `src/InputManager.ts`
- Create: `tests/input/InputManager.test.ts`

**Interfaces:**
- Consumes: browser `KeyboardEvent`, `navigator.getGamepads()`.
- Produces: `InputState` bit flags per frame.

- [ ] **Step 1: Write `src/types/InputTypes.ts`**

```typescript
export enum InputBit {
  UP = 1 << 0,
  DOWN = 1 << 1,
  LEFT = 1 << 2,
  RIGHT = 1 << 3,
  LIGHT_SLASH = 1 << 4,
  MEDIUM_SLASH = 1 << 5,
  HEAVY_SLASH = 1 << 6,
  KICK = 1 << 7,
}

export type InputState = number;

export enum GameButton {
  UP = 'up',
  DOWN = 'down',
  LEFT = 'left',
  RIGHT = 'right',
  LIGHT_SLASH = 'lightSlash',
  MEDIUM_SLASH = 'mediumSlash',
  HEAVY_SLASH = 'heavySlash',
  KICK = 'kick',
}

export function isInputPressed(state: InputState, bit: InputBit): boolean {
  return (state & bit) === bit;
}
```

- [ ] **Step 2: Write failing test**

```typescript
import { describe, it, expect } from 'vitest';
import { InputManager } from '../../src/InputManager';
import { InputBit } from '../../src/types/InputTypes';

describe('InputManager', () => {
  it('packs keyboard state into bit flags', () => {
    const manager = new InputManager();
    manager.handleKeyDown('ArrowRight');
    manager.handleKeyDown('KeyA');
    const state = manager.poll();
    expect(state & InputBit.RIGHT).toBe(InputBit.RIGHT);
    expect(state & InputBit.LIGHT_SLASH).toBe(InputBit.LIGHT_SLASH);
  });

  it('applies SOCD cleaning for opposite directions', () => {
    const manager = new InputManager();
    manager.handleKeyDown('ArrowLeft');
    manager.handleKeyDown('ArrowRight');
    const state = manager.poll();
    expect(state & InputBit.LEFT).toBe(0);
    expect(state & InputBit.RIGHT).toBe(InputBit.RIGHT);
  });
});
```

Run:
```bash
npm run test -- tests/input/InputManager.test.ts
```
Expected: FAIL.

- [ ] **Step 3: Implement `src/InputManager.ts`**

```typescript
import { GameButton, InputBit, InputState } from './types/InputTypes';

const DEFAULT_KEYBOARD_BINDINGS: Record<GameButton, string> = {
  [GameButton.UP]: 'ArrowUp',
  [GameButton.DOWN]: 'ArrowDown',
  [GameButton.LEFT]: 'ArrowLeft',
  [GameButton.RIGHT]: 'ArrowRight',
  [GameButton.LIGHT_SLASH]: 'KeyA',
  [GameButton.MEDIUM_SLASH]: 'KeyS',
  [GameButton.HEAVY_SLASH]: 'KeyD',
  [GameButton.KICK]: 'KeyF',
};

export class InputManager {
  private keys = new Map<string, boolean>();
  private lastPressed = new Map<string, number>();
  private counter = 0;

  constructor(
    private bindings: Record<GameButton, string> = DEFAULT_KEYBOARD_BINDINGS,
  ) {
    window.addEventListener('keydown', (e) => this.handleKeyDown(e.code));
    window.addEventListener('keyup', (e) => this.handleKeyUp(e.code));
  }

  handleKeyDown(code: string): void {
    this.keys.set(code, true);
    this.lastPressed.set(code, ++this.counter);
  }

  handleKeyUp(code: string): void {
    this.keys.set(code, false);
  }

  poll(): InputState {
    const gp = this.pollGamepad();
    const raw = {
      up: this.isPressed(GameButton.UP) || !!(gp & InputBit.UP),
      down: this.isPressed(GameButton.DOWN) || !!(gp & InputBit.DOWN),
      left: this.isPressed(GameButton.LEFT) || !!(gp & InputBit.LEFT),
      right: this.isPressed(GameButton.RIGHT) || !!(gp & InputBit.RIGHT),
      lightSlash: this.isPressed(GameButton.LIGHT_SLASH) || !!(gp & InputBit.LIGHT_SLASH),
      mediumSlash: this.isPressed(GameButton.MEDIUM_SLASH) || !!(gp & InputBit.MEDIUM_SLASH),
      heavySlash: this.isPressed(GameButton.HEAVY_SLASH) || !!(gp & InputBit.HEAVY_SLASH),
      kick: this.isPressed(GameButton.KICK) || !!(gp & InputBit.KICK),
    };
    const cleaned = this.applySOCD(raw);
    let state = 0;
    if (cleaned.up) state |= InputBit.UP;
    if (cleaned.down) state |= InputBit.DOWN;
    if (cleaned.left) state |= InputBit.LEFT;
    if (cleaned.right) state |= InputBit.RIGHT;
    if (cleaned.lightSlash) state |= InputBit.LIGHT_SLASH;
    if (cleaned.mediumSlash) state |= InputBit.MEDIUM_SLASH;
    if (cleaned.heavySlash) state |= InputBit.HEAVY_SLASH;
    if (cleaned.kick) state |= InputBit.KICK;
    return state;
  }

  private isPressed(button: GameButton): boolean {
    return !!this.keys.get(this.bindings[button]);
  }

  private pollGamepad(): InputState {
    let state = 0;
    const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of gamepads) {
      if (!gp) continue;
      const x = gp.axes[0] ?? 0;
      const y = gp.axes[1] ?? 0;
      if (y < -0.5) state |= InputBit.UP;
      if (y > 0.5) state |= InputBit.DOWN;
      if (x < -0.5) state |= InputBit.LEFT;
      if (x > 0.5) state |= InputBit.RIGHT;
      if (gp.buttons[0]?.pressed) state |= InputBit.LIGHT_SLASH;
      if (gp.buttons[1]?.pressed) state |= InputBit.MEDIUM_SLASH;
      if (gp.buttons[2]?.pressed) state |= InputBit.HEAVY_SLASH;
      if (gp.buttons[3]?.pressed) state |= InputBit.KICK;
    }
    return state;
  }

  private applySOCD(raw: Record<string, boolean>): Record<string, boolean> {
    const cleaned = { ...raw };
    if (raw.left && raw.right) {
      const leftTime = this.lastPressed.get(this.bindings[GameButton.LEFT]) ?? 0;
      const rightTime = this.lastPressed.get(this.bindings[GameButton.RIGHT]) ?? 0;
      cleaned.left = leftTime > rightTime;
      cleaned.right = rightTime > leftTime;
    }
    if (raw.up && raw.down) {
      const upTime = this.lastPressed.get(this.bindings[GameButton.UP]) ?? 0;
      const downTime = this.lastPressed.get(this.bindings[GameButton.DOWN]) ?? 0;
      cleaned.up = upTime > downTime;
      cleaned.down = downTime > upTime;
    }
    return cleaned;
  }
}
```

- [ ] **Step 4: Run tests**

```bash
npm run test -- tests/input/InputManager.test.ts
```
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/types/InputTypes.ts src/InputManager.ts tests/input/InputManager.test.ts
git commit -m "feat(input): add keyboard input with SOCD cleaning"
```

---

## Task 4: PixiJS Renderer Setup

**Files:**
- Create: `src/Renderer.ts`
- Create: `src/config.ts`
- Modify: `src/Game.ts`

**Interfaces:**
- Consumes: PixiJS `Application`, 320×224 internal resolution.
- Produces: `Renderer` with `clear()`.

- [ ] **Step 1: Write `src/config.ts`**

```typescript
export const CONFIG = {
  FPS: 60,
  INTERNAL_WIDTH: 320,
  INTERNAL_HEIGHT: 224,
  GRAVITY: 0.5,
  GROUND_Y: 110,
} as const;
```

- [ ] **Step 2: Write `src/Renderer.ts`**

```typescript
import { Application, Container } from 'pixi.js';
import { CONFIG } from './config';

export class Renderer {
  public app: Application;
  public stage: Container;

  constructor(private container: HTMLElement) {
    this.app = new Application({
      width: CONFIG.INTERNAL_WIDTH,
      height: CONFIG.INTERNAL_HEIGHT,
      background: '#000000',
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
    });
    (this.app.canvas as HTMLCanvasElement).style.imageRendering = 'pixelated';
    this.container.appendChild(this.app.canvas as HTMLCanvasElement);
    this.stage = new Container();
    this.app.stage.addChild(this.stage);
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  private resize(): void {
    const { INTERNAL_WIDTH, INTERNAL_HEIGHT } = CONFIG;
    const scale = Math.min(
      this.container.clientWidth / INTERNAL_WIDTH,
      this.container.clientHeight / INTERNAL_HEIGHT,
    );
    (this.app.canvas as HTMLCanvasElement).style.width = `${INTERNAL_WIDTH * scale}px`;
    (this.app.canvas as HTMLCanvasElement).style.height = `${INTERNAL_HEIGHT * scale}px`;
  }

  clear(): void {
    this.stage.removeChildren();
  }
}
```

- [ ] **Step 3: Update `src/Game.ts` to use Renderer**

```typescript
import { GameLoop } from './GameLoop';
import { Renderer } from './Renderer';

export class Game {
  private loop: GameLoop;
  private renderer: Renderer;

  constructor(container: HTMLElement) {
    this.loop = new GameLoop();
    this.renderer = new Renderer(container);
  }

  start(): void {
    this.loop.start(
      (dt) => this.update(dt),
      (interp) => this.render(interp),
    );
  }

  private update(_dt: number): void {
    // TODO
  }

  private render(_interpolation: number): void {
    // TODO
  }
}
```

- [ ] **Step 4: Verify dev server loads**

Run:
```bash
npm run dev
```
Open browser at the printed URL. Expect: black canvas centered, no errors in console.

- [ ] **Step 5: Commit**

```bash
git add src/Renderer.ts src/config.ts src/Game.ts
git commit -m "feat(render): add PixiJS renderer with pixel-perfect scaling"
```

---

## Task 5: Character State Machine

**Files:**
- Create: `src/types/CharacterTypes.ts`
- Create: `src/Character.ts`
- Create: `src/CharacterData.ts`
- Create: `tests/characters/Character.test.ts`

**Interfaces:**
- Consumes: `InputState`, `InputBit`.
- Produces: `Character` with position, velocity, state, health, hitboxes/hurtboxes.

- [ ] **Step 1: Write `src/types/CharacterTypes.ts`**

```typescript
import { Box, Vec2 } from './GameTypes';

export enum CharacterState {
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

export interface AttackData {
  name: string;
  startup: number;
  active: number;
  recovery: number;
  damage: number;
  hitstun: number;
  blockstun: number;
  pushback: number;
  hitLevel: 'high' | 'mid' | 'low';
  hitboxes: Box[];
}

export interface CharacterDefinition {
  name: string;
  health: number;
  walkSpeed: number;
  jumpVelocity: Vec2;
  gravity: number;
  pushbox: Box;
  standingHurtbox: Box;
  crouchingHurtbox: Box;
  attacks: Record<string, AttackData>;
}
```

- [ ] **Step 2: Write `src/CharacterData.ts` for Haohmaru**

```typescript
import { CharacterDefinition } from './types/CharacterTypes';

export const haohmaru: CharacterDefinition = {
  name: 'Haohmaru',
  health: 100,
  walkSpeed: 1.5,
  jumpVelocity: { x: 2, y: -8 },
  gravity: 0.5,
  pushbox: { x: -10, y: 0, width: 20, height: 90 },
  standingHurtbox: { x: -12, y: 0, width: 24, height: 90 },
  crouchingHurtbox: { x: -12, y: 45, width: 24, height: 45 },
  attacks: {
    standLight: {
      name: 'Standing Light Slash',
      startup: 6,
      active: 4,
      recovery: 10,
      damage: 8,
      hitstun: 12,
      blockstun: 8,
      pushback: 5,
      hitLevel: 'mid',
      hitboxes: [{ x: 12, y: 20, width: 35, height: 20 }],
    },
    standMedium: {
      name: 'Standing Medium Slash',
      startup: 10,
      active: 4,
      recovery: 18,
      damage: 14,
      hitstun: 16,
      blockstun: 12,
      pushback: 10,
      hitLevel: 'mid',
      hitboxes: [{ x: 12, y: 15, width: 55, height: 25 }],
    },
    standHeavy: {
      name: 'Standing Heavy Slash',
      startup: 18,
      active: 4,
      recovery: 28,
      damage: 28,
      hitstun: 24,
      blockstun: 18,
      pushback: 20,
      hitLevel: 'mid',
      hitboxes: [{ x: 10, y: 10, width: 80, height: 30 }],
    },
    crouchLight: {
      name: 'Crouching Light Slash',
      startup: 5,
      active: 3,
      recovery: 8,
      damage: 6,
      hitstun: 10,
      blockstun: 6,
      pushback: 3,
      hitLevel: 'low',
      hitboxes: [{ x: 12, y: 60, width: 30, height: 15 }],
    },
    crouchHeavy: {
      name: 'Crouching Heavy Slash',
      startup: 12,
      active: 4,
      recovery: 22,
      damage: 24,
      hitstun: 20,
      blockstun: 14,
      pushback: 15,
      hitLevel: 'low',
      hitboxes: [{ x: 10, y: 55, width: 70, height: 20 }],
    },
    jumpMedium: {
      name: 'Jumping Medium Slash',
      startup: 8,
      active: 6,
      recovery: 12,
      damage: 16,
      hitstun: 16,
      blockstun: 10,
      pushback: 8,
      hitLevel: 'high',
      hitboxes: [{ x: 10, y: 20, width: 45, height: 25 }],
    },
  },
};
```

- [ ] **Step 3: Write failing test**

```typescript
import { describe, it, expect } from 'vitest';
import { Character } from '../../src/Character';
import { haohmaru } from '../../src/CharacterData';
import { CharacterState } from '../../src/types/CharacterTypes';
import { InputBit } from '../../src/types/InputTypes';

describe('Character', () => {
  it('starts idle', () => {
    const c = new Character(haohmaru, 0, { x: 100, y: 200 });
    expect(c.state).toBe(CharacterState.IDLE);
    expect(c.health).toBe(100);
  });

  it('walks right when input is held', () => {
    const c = new Character(haohmaru, 0, { x: 100, y: 200 });
    c.update(InputBit.RIGHT, { x: 300, y: 200 });
    expect(c.state).toBe(CharacterState.WALK_FORWARD);
    expect(c.position.x).toBeGreaterThan(100);
  });
});
```

Run:
```bash
npm run test -- tests/characters/Character.test.ts
```
Expected: FAIL.

- [ ] **Step 4: Implement `src/Character.ts`**

```typescript
import { CONFIG } from './config';
import { AttackData, CharacterDefinition, CharacterState } from './types/CharacterTypes';
import { InputBit, InputState } from './types/InputTypes';
import { Box, Vec2 } from './types/GameTypes';

export class Character {
  position: Vec2;
  velocity: Vec2 = { x: 0, y: 0 };
  state: CharacterState = CharacterState.IDLE;
  stateTimer = 0;
  health: number;
  facing: 1 | -1 = 1;
  isGrounded = true;
  isCrouching = false;
  currentAttack: AttackData | null = null;
  attackTimer = 0;
  hitstunTimer = 0;
  isBlocking = false;
  isDead = false;

  constructor(
    public data: CharacterDefinition,
    public playerIndex: number,
    startPos: Vec2,
  ) {
    this.position = { ...startPos };
    this.health = data.health;
    this.facing = playerIndex === 0 ? 1 : -1;
  }

  update(input: InputState, opponentPos: Vec2): void {
    if (this.isDead) return;
    this.facing = opponentPos.x >= this.position.x ? 1 : -1;

    if (this.hitstunTimer > 0) {
      this.hitstunTimer--;
      if (this.hitstunTimer === 0 && this.isGrounded) {
        this.transition(CharacterState.IDLE);
      }
      return;
    }

    if (this.currentAttack) {
      this.attackTimer++;
      const total = this.currentAttack.startup + this.currentAttack.active + this.currentAttack.recovery;
      if (this.attackTimer >= total) {
        this.currentAttack = null;
        this.attackTimer = 0;
        this.transition(CharacterState.IDLE);
      }
      return;
    }

    this.handleMovement(input);
  }

  private handleMovement(input: InputState): void {
    const up = (input & InputBit.UP) !== 0;
    const down = (input & InputBit.DOWN) !== 0;
    const left = (input & InputBit.LEFT) !== 0;
    const right = (input & InputBit.RIGHT) !== 0;
    const light = (input & InputBit.LIGHT_SLASH) !== 0;
    const medium = (input & InputBit.MEDIUM_SLASH) !== 0;
    const heavy = (input & InputBit.HEAVY_SLASH) !== 0;
    const back = this.facing === 1 ? left : right;
    const canBlock = this.state === CharacterState.IDLE || this.state === CharacterState.WALK_FORWARD || this.state === CharacterState.WALK_BACKWARD || this.state === CharacterState.CROUCH || this.state === CharacterState.CROUCH_IDLE;
    this.isBlocking = back && canBlock;

    if (!this.isGrounded) {
      if (medium) this.startAttack('jumpMedium');
      this.applyGravity();
      return;
    }

    if (up) {
      this.isGrounded = false;
      this.isCrouching = false;
      this.transition(CharacterState.JUMP_RISE);
      this.velocity.y = this.data.jumpVelocity.y;
      this.velocity.x = (right ? 1 : left ? -1 : 0) * this.data.jumpVelocity.x;
      return;
    }

    if (down) {
      this.isCrouching = true;
      if (light) this.startAttack('crouchLight');
      else if (heavy) this.startAttack('crouchHeavy');
      else this.transition(CharacterState.CROUCH);
      return;
    }
    this.isCrouching = false;

    if (light) this.startAttack('standLight');
    else if (medium) this.startAttack('standMedium');
    else if (heavy) this.startAttack('standHeavy');
    else if (right && this.facing === 1) this.transition(CharacterState.WALK_FORWARD, 1);
    else if (left && this.facing === 1) this.transition(CharacterState.WALK_BACKWARD, -1);
    else if (right && this.facing === -1) this.transition(CharacterState.WALK_BACKWARD, 1);
    else if (left && this.facing === -1) this.transition(CharacterState.WALK_FORWARD, -1);
    else this.transition(CharacterState.IDLE);
  }

  startAttack(key: string): void {
    const attack = this.data.attacks[key];
    if (!attack) return;
    this.currentAttack = attack;
    this.attackTimer = 0;
    const state = key.startsWith('crouch')
      ? CharacterState.ATTACK_CROUCH
      : key.startsWith('jump')
        ? CharacterState.ATTACK_AIR
        : CharacterState.ATTACK_STAND;
    this.transition(state);
  }

  private transition(state: CharacterState, direction = 0): void {
    this.state = state;
    this.stateTimer = 0;
    const aerial = state === CharacterState.JUMP_RISE || state === CharacterState.JUMP_APEX || state === CharacterState.JUMP_FALL || state === CharacterState.ATTACK_AIR;
    if (!aerial) {
      this.velocity.x = 0;
    }
    if (state === CharacterState.WALK_FORWARD) this.velocity.x = this.data.walkSpeed * (direction || this.facing);
    if (state === CharacterState.WALK_BACKWARD) this.velocity.x = -this.data.walkSpeed * (direction || -this.facing);
  }

  private applyGravity(): void {
    this.velocity.y += this.data.gravity;
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;
    if (this.position.y >= CONFIG.GROUND_Y) {
      this.position.y = CONFIG.GROUND_Y;
      this.velocity.y = 0;
      this.velocity.x = 0;
      this.isGrounded = true;
      this.transition(CharacterState.IDLE);
    }
  }

  applyDamage(amount: number): void {
    this.health = Math.max(0, this.health - amount);
    if (this.health === 0) {
      this.isDead = true;
      this.transition(CharacterState.KNOCKDOWN);
    } else {
      this.hitstunTimer = 20;
      this.transition(CharacterState.HIT_STUN_STAND);
    }
  }

  getPushbox(): Box {
    return {
      x: this.position.x + this.data.pushbox.x * this.facing,
      y: this.position.y + this.data.pushbox.y,
      width: this.data.pushbox.width,
      height: this.data.pushbox.height,
    };
  }

  getHurtbox(): Box {
    const box = this.isCrouching ? this.data.crouchingHurtbox : this.data.standingHurtbox;
    return {
      x: this.position.x + box.x * this.facing,
      y: this.position.y + box.y,
      width: box.width,
      height: box.height,
    };
  }

  getHitboxes(): Box[] {
    if (!this.currentAttack) return [];
    const inActive = this.attackTimer >= this.currentAttack.startup &&
      this.attackTimer < this.currentAttack.startup + this.currentAttack.active;
    if (!inActive) return [];
    return this.currentAttack.hitboxes.map((hb) => ({
      x: this.position.x + hb.x * this.facing,
      y: this.position.y + hb.y,
      width: hb.width,
      height: hb.height,
    }));
  }
}
```

- [ ] **Step 5: Run tests**

```bash
npm run test -- tests/characters/Character.test.ts
```
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/types/CharacterTypes.ts src/CharacterData.ts src/Character.ts tests/characters/Character.test.ts
git commit -m "feat(character): add state machine and frame data for Haohmaru"
```

---

## Task 6: Collision System

**Files:**
- Create: `src/CollisionSystem.ts`
- Create: `src/utils/MathUtils.ts`
- Create: `tests/collision/CollisionSystem.test.ts`

**Interfaces:**
- Consumes: two `Character` instances.
- Produces: collision events (hit, block, pushbox separation applied).

- [ ] **Step 1: Write `src/utils/MathUtils.ts`**

```typescript
import { Box } from '../types/GameTypes';

export function aabbOverlap(a: Box, b: Box): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}
```

- [ ] **Step 2: Write failing test**

```typescript
import { describe, it, expect } from 'vitest';
import { CollisionSystem } from '../../src/CollisionSystem';
import { Character } from '../../src/Character';
import { haohmaru } from '../../src/CharacterData';

describe('CollisionSystem', () => {
  it('detects a standing attack hit', () => {
    const p1 = new Character(haohmaru, 0, { x: 100, y: 200 });
    const p2 = new Character(haohmaru, 1, { x: 140, y: 200 });
    p1.startAttack('standLight');
    for (let i = 0; i < 8; i++) p1.update(0, p2.position);
    const events = CollisionSystem.resolve(p1, p2);
    expect(events.some((e) => e.type === 'hit')).toBe(true);
  });

  it('detects a blocked mid attack', () => {
    const p1 = new Character(haohmaru, 0, { x: 100, y: 200 });
    const p2 = new Character(haohmaru, 1, { x: 140, y: 200 });
    p2.update(0x00000004, p1.position); // hold left = block for P2 facing left
    p1.startAttack('standLight');
    for (let i = 0; i < 8; i++) p1.update(0, p2.position);
    const events = CollisionSystem.resolve(p1, p2);
    expect(events.some((e) => e.type === 'block')).toBe(true);
  });
});
```

Run:
```bash
npm run test -- tests/collision/CollisionSystem.test.ts
```
Expected: FAIL.

- [ ] **Step 3: Implement `src/CollisionSystem.ts`**

```typescript
import { Character } from './Character';
import { AttackData } from './types/CharacterTypes';
import { aabbOverlap } from './utils/MathUtils';

export type CollisionEvent =
  | { type: 'hit'; attacker: Character; defender: Character; attack: AttackData }
  | { type: 'block'; attacker: Character; defender: Character; attack: AttackData }
  | { type: 'push'; distance: number };

export class CollisionSystem {
  static resolve(p1: Character, p2: Character): CollisionEvent[] {
    const events: CollisionEvent[] = [];

    const push1 = p1.getPushbox();
    const push2 = p2.getPushbox();
    if (aabbOverlap(push1, push2)) {
      const overlap = push1.x < push2.x
        ? (push1.x + push1.width) - push2.x
        : (push2.x + push2.width) - push1.x;
      const half = overlap / 2;
      if (p1.position.x < p2.position.x) {
        p1.position.x -= half;
        p2.position.x += half;
      } else {
        p1.position.x += half;
        p2.position.x -= half;
      }
      events.push({ type: 'push', distance: overlap });
    }

    const attacker = p1.currentAttack ? p1 : p2.currentAttack ? p2 : null;
    const defender = attacker === p1 ? p2 : p1;
    if (attacker && defender) {
      const hitboxes = attacker.getHitboxes();
      const hurtbox = defender.getHurtbox();
      for (const hb of hitboxes) {
        if (aabbOverlap(hb, hurtbox)) {
          if (defender.isBlocking && CollisionSystem.correctBlock(defender, attacker.currentAttack!)) {
            events.push({ type: 'block', attacker, defender, attack: attacker.currentAttack! });
          } else {
            events.push({ type: 'hit', attacker, defender, attack: attacker.currentAttack! });
          }
          break;
        }
      }
    }

    return events;
  }

  private static correctBlock(defender: Character, attack: AttackData): boolean {
    if (!defender.isBlocking) return false;
    if (attack.hitLevel === 'low') return defender.isCrouching;
    return true;
  }
}
```

- [ ] **Step 4: Run tests**

```bash
npm run test -- tests/collision/CollisionSystem.test.ts
```
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/CollisionSystem.ts src/utils/MathUtils.ts tests/collision/CollisionSystem.test.ts
git commit -m "feat(collision): add AABB pushbox and hit/hurt detection"
```

---

## Task 7: Match Logic

**Files:**
- Create: `src/Match.ts`
- Modify: `src/Game.ts`
- Create: `tests/modes/Match.test.ts`

**Interfaces:**
- Consumes: `Character`, `CollisionSystem`, `InputManager`, `Renderer`.
- Produces: running local VS match with rounds and K.O.

- [ ] **Step 1: Write `src/Match.ts`**

```typescript
import { Character } from './Character';
import { CollisionSystem } from './CollisionSystem';
import { CONFIG } from './config';
import { InputManager } from './InputManager';
import { Renderer } from './Renderer';
import { CharacterDefinition } from './types/CharacterTypes';
import { Vec2 } from './types/GameTypes';

export class Match {
  private p1: Character;
  private p2: Character;
  private p1Input: InputManager;
  private p2Input: InputManager;
  private roundTimer = 60 * CONFIG.FPS;
  private p1Rounds = 0;
  private p2Rounds = 0;
  private roundOver = false;
  private resetTimer = 0;

  constructor(
    p1Data: CharacterDefinition,
    p2Data: CharacterDefinition,
    private renderer: Renderer,
  ) {
    this.p1 = new Character(p1Data, 0, { x: 80, y: CONFIG.GROUND_Y });
    this.p2 = new Character(p2Data, 1, { x: 240, y: CONFIG.GROUND_Y });
    this.p1Input = new InputManager();
    this.p2Input = new InputManager({
      up: 'ArrowUp',
      down: 'ArrowDown',
      left: 'ArrowLeft',
      right: 'ArrowRight',
      lightSlash: 'KeyJ',
      mediumSlash: 'KeyK',
      heavySlash: 'KeyL',
      kick: 'KeyI',
    });
  }

  update(_dt: number): void {
    if (this.roundOver) {
      this.resetTimer--;
      if (this.resetTimer <= 0) this.resetRound();
      return;
    }

    this.roundTimer--;
    if (this.roundTimer <= 0) {
      this.endRound(this.p1.health >= this.p2.health ? 0 : 1);
      return;
    }

    this.p1.update(this.p1Input.poll(), this.p2.position);
    this.p2.update(this.p2Input.poll(), this.p1.position);

    const events = CollisionSystem.resolve(this.p1, this.p2);
    for (const event of events) {
      if (event.type === 'hit') {
        event.defender.applyDamage(event.attack.damage);
        event.attacker.position.x += event.attack.pushback * event.attacker.facing * 0.2;
        event.defender.position.x -= event.attack.pushback * event.defender.facing * 0.2;
      } else if (event.type === 'block') {
        const chip = Math.round(event.attack.damage * 0.05);
        event.defender.health = Math.max(0, event.defender.health - chip);
        event.defender.position.x -= event.attack.pushback * event.defender.facing;
      }
    }

    if (this.p1.isDead || this.p2.isDead) {
      this.endRound(this.p1.isDead ? 1 : 0);
    }
  }

  private endRound(winner: number): void {
    this.roundOver = true;
    this.resetTimer = 2 * CONFIG.FPS;
    if (winner === 0) this.p1Rounds++;
    else this.p2Rounds++;
  }

  private resetRound(): void {
    this.roundOver = false;
    this.roundTimer = 60 * CONFIG.FPS;
    const p1Data = this.p1.data;
    const p2Data = this.p2.data;
    this.p1 = new Character(p1Data, 0, { x: 80, y: CONFIG.GROUND_Y });
    this.p2 = new Character(p2Data, 1, { x: 240, y: CONFIG.GROUND_Y });
  }

  render(_interpolation: number): void {
    this.renderer.clear();
    // Rendering implemented in Task 8
  }
}
```

- [ ] **Step 2: Write `tests/modes/Match.test.ts`**

```typescript
import { describe, it, expect } from 'vitest';
import { Match } from '../../src/Match';
import { haohmaru } from '../../src/CharacterData';
import { Renderer } from '../../src/Renderer';

const mockRenderer = {
  clear: () => {},
} as unknown as Renderer;

describe('Match', () => {
  it('starts with two characters', () => {
    const match = new Match(haohmaru, haohmaru, mockRenderer);
    expect(match).toBeDefined();
  });
});
```

Run:
```bash
npm run test -- tests/modes/Match.test.ts
```
Expected: PASS.

- [ ] **Step 3: Update `src/Game.ts` to run Match**

```typescript
import { GameLoop } from './GameLoop';
import { Match } from './Match';
import { Renderer } from './Renderer';
import { haohmaru } from './CharacterData';

export class Game {
  private loop: GameLoop;
  private renderer: Renderer;
  private match: Match;

  constructor(container: HTMLElement) {
    this.loop = new GameLoop();
    this.renderer = new Renderer(container);
    this.match = new Match(haohmaru, haohmaru, this.renderer);
  }

  start(): void {
    this.loop.start(
      (dt) => this.match.update(dt),
      (interp) => this.match.render(interp),
    );
  }
}
```

- [ ] **Step 4: Commit**

```bash
git add src/Match.ts src/Game.ts tests/modes/Match.test.ts
git commit -m "feat(match): add local VS match loop with rounds and K.O."
```

---

## Task 8: Rendering Game Objects

**Files:**
- Modify: `src/Match.ts`
- Create: `src/HUD.ts`

**Interfaces:**
- Consumes: `Character` state, health, timer.
- Produces: colored rectangles / placeholder sprites on screen.

- [ ] **Step 1: Implement placeholder rendering in `src/Match.ts`**

Add at top:
```typescript
import { Graphics, Text } from 'pixi.js';
```

Replace `render` method:

```typescript
  render(_interpolation: number): void {
    this.renderer.clear();
    const g = new Graphics();

    // Ground line
    g.moveTo(0, CONFIG.GROUND_Y + 90);
    g.lineTo(320, CONFIG.GROUND_Y + 90);
    g.stroke({ width: 1, color: 0x444444 });

    this.drawCharacter(g, this.p1, 0x3b82f6);
    this.drawCharacter(g, this.p2, 0xef4444);

    this.renderer.stage.addChild(g);
    this.drawHUD();
  }

  private drawCharacter(g: Graphics, char: Character, color: number): void {
    const hurtbox = char.getHurtbox();
    g.rect(hurtbox.x, hurtbox.y, hurtbox.width, hurtbox.height);
    g.fill({ color, alpha: 0.5 });

    const hitboxes = char.getHitboxes();
    for (const hb of hitboxes) {
      g.rect(hb.x, hb.y, hb.width, hb.height);
    }
    g.fill({ color: 0xffff00, alpha: 0.7 });
  }

  private drawHUD(): void {
    const p1Health = new Text({ text: `P1: ${this.p1.health}`, style: { fill: '#ffffff', fontSize: 10 } });
    p1Health.x = 10; p1Health.y = 10;
    const p2Health = new Text({ text: `P2: ${this.p2.health}`, style: { fill: '#ffffff', fontSize: 10 } });
    p2Health.x = 240; p2Health.y = 10;
    const timer = new Text({ text: `${Math.ceil(this.roundTimer / CONFIG.FPS)}`, style: { fill: '#ffffff', fontSize: 14 } });
    timer.x = 150; timer.y = 10;
    this.renderer.stage.addChild(p1Health, p2Health, timer);
  }
```

- [ ] **Step 2: Create `src/HUD.ts` stub**

```typescript
export class HUD {
  // Reserved for future HUD components
}
```

- [ ] **Step 3: Verify in browser**

Run `npm run dev`, open browser, press movement/attack keys. Expect: two colored rectangles move, attacks show yellow hitboxes, health/timer visible.

- [ ] **Step 4: Commit**

```bash
git add src/Match.ts src/HUD.ts
git commit -m "feat(render): draw placeholder characters and HUD"
```

---

## Task 9: CI Workflow

**Files:**
- Create: `.github/workflows/ci.yml`

**Interfaces:**
- Consumes: pushes and pull requests.
- Produces: CI status checks.

- [ ] **Step 1: Write `.github/workflows/ci.yml`**

```yaml
name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test
      - run: npm run build
```

- [ ] **Step 2: Commit**

```bash
git add .github/workflows/ci.yml
git commit -m "ci: add GitHub Actions CI workflow"
```

---

## Task 10: Final Verification

- [ ] **Step 1: Run full validation**

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Expected: all pass.

- [ ] **Step 2: Update README.md**

Create or update `README.md` with:

```markdown
# Samurai Shodown Web

Phase 1 foundation: browser-based 2D fighting game engine.

## Setup

```bash
npm install
npm run dev
```

## Commands

- `npm run dev` — development server
- `npm run test` — unit tests
- `npm run build` — production build
- `npm run lint` — lint
- `npm run typecheck` — TypeScript check
```

- [ ] **Step 3: Commit and push**

```bash
git add README.md
git commit -m "docs: add Phase 1 run instructions"
git push -u origin main
```

---

## Self-Review Checklist

- [ ] Every task has exact file paths.
- [ ] No "TBD", "TODO", or placeholder steps.
- [ ] Code blocks show the actual code to write.
- [ ] Tests are provided for non-trivial logic.
- [ ] Interfaces (consumes/produces) are consistent across tasks.
- [ ] Phase 1 scope from the design spec is fully covered.
