import { describe, it, expect, beforeEach } from 'vitest';
import { Container } from 'pixi.js';

import { Character } from '../../src/characters/Character';
import { HUD } from '../../src/ui/HUD';
import { RoundSystem } from '../../src/combat/RoundSystem';
import { CONFIG } from '../../src/config';

describe('HUD', () => {
  let stage: Container;
  let hud: HUD;
  let player1: Character;
  let player2: Character;
  let roundSystem: RoundSystem;

  beforeEach(() => {
    stage = new Container();
    hud = new HUD(stage);
    player1 = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });
    player2 = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });
    roundSystem = new RoundSystem();
  });

  it('adds its container to the provided stage', () => {
    expect(stage.children).toContain(hud.container);
  });

  it('sets the P1 health bar width proportional to health', () => {
    player1.health = 50;
    player2.health = CONFIG.DEFAULT_HEALTH;

    hud.update(player1, player2, roundSystem);

    const expectedWidth = hud.maxHealthBarWidth * 0.5;
    expect(hud.p1HealthFill.width).toBeCloseTo(expectedWidth, 4);
  });

  it('sets the P2 health bar width proportional to health', () => {
    player1.health = CONFIG.DEFAULT_HEALTH;
    player2.health = 25;

    hud.update(player1, player2, roundSystem);

    const expectedWidth = hud.maxHealthBarWidth * 0.25;
    expect(hud.p2HealthFill.width).toBeCloseTo(expectedWidth, 4);
  });

  it('updates the timer text with the current round time', () => {
    roundSystem.timer = 42 * CONFIG.FPS;

    hud.update(player1, player2, roundSystem);

    expect(hud.timerText.text).toBe('42');
  });

  it('shows a winner overlay when the round has ended', () => {
    roundSystem.winner = 1;
    roundSystem.state = 'ko';

    hud.update(player1, player2, roundSystem);

    expect(hud.winOverlay.visible).toBe(true);
    expect(hud.winOverlay.text).toContain('P1');
  });

  it('hides the winner overlay while the round is still fighting', () => {
    roundSystem.state = 'fighting';
    roundSystem.winner = null;

    hud.update(player1, player2, roundSystem);

    expect(hud.winOverlay.visible).toBe(false);
  });
});
