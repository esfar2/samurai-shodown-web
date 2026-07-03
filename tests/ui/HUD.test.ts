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

  it('anchors the P2 health bar so the right edge stays fixed as health drops', () => {
    const padding = 10;
    const expectedRightEdge = CONFIG.INTERNAL_WIDTH - padding;

    player2.health = CONFIG.DEFAULT_HEALTH;
    hud.update(player1, player2, roundSystem);
    const fullBounds = hud.p2HealthFill.getBounds();
    expect(fullBounds.x + fullBounds.width).toBeCloseTo(expectedRightEdge, 4);

    player2.health = 30;
    hud.update(player1, player2, roundSystem);
    const partialBounds = hud.p2HealthFill.getBounds();
    expect(partialBounds.x + partialBounds.width).toBeCloseTo(expectedRightEdge, 4);

    player2.health = 0;
    hud.update(player1, player2, roundSystem);
    const emptyBounds = hud.p2HealthFill.getBounds();
    expect(emptyBounds.x + emptyBounds.width).toBeCloseTo(expectedRightEdge, 4);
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

  it('draws round win ticks for each player', () => {
    roundSystem.p1Rounds = 2;
    roundSystem.p2Rounds = 1;

    hud.update(player1, player2, roundSystem);

    // Two ticks of size 4 with a gap of 2 gives a width of 10.
    expect(hud.p1RoundTicks.getBounds().width).toBeCloseTo(10, 4);
    // One tick gives a width of 4.
    expect(hud.p2RoundTicks.getBounds().width).toBeCloseTo(4, 4);
  });

  it('uses theme colors for the timer and win overlay', () => {
    roundSystem.winner = 1;
    roundSystem.state = 'ko';

    hud.update(player1, player2, roundSystem);

    expect(hud.timerText.style.fill).toBe(0xf5f5f5);
    expect(hud.winOverlay.style.fill).toBe(0x8b0000);
  });

  it('renders player names in uppercase', () => {
    player1.definition = {
      ...player1.definition,
      name: 'Haohmaru',
    };

    hud.update(player1, player2, roundSystem);

    expect(hud.p1NameText.text).toBe('HAOHMARU');
  });

  it('shows a K.O. overlay on knockout', () => {
    roundSystem.state = 'ko';
    roundSystem.winner = 2;

    hud.update(player1, player2, roundSystem, true);

    expect(hud.winOverlay.visible).toBe(true);
    expect(hud.winOverlay.text).toContain('K.O.');
    expect(hud.winOverlay.text).toContain('P2 WINS');
  });

  it('hides the win overlay during the K.O. freeze when koVisible is false', () => {
    roundSystem.state = 'ko';
    roundSystem.winner = 1;

    hud.update(player1, player2, roundSystem, false);

    expect(hud.winOverlay.visible).toBe(false);
    expect(hud.winOverlay.text).toBe('');
  });

  it('shows a TIME OVER overlay when the round expires', () => {
    roundSystem.state = 'timeover';
    roundSystem.winner = 1;

    hud.update(player1, player2, roundSystem);

    expect(hud.winOverlay.text).toContain('TIME OVER');
  });
});
