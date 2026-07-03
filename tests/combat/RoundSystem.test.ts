import { describe, it, expect, beforeEach } from 'vitest';

import { Character } from '../../src/characters/Character';
import { RoundSystem } from '../../src/combat/RoundSystem';
import { CONFIG } from '../../src/config';
import { CharacterState } from '../../src/types/CharacterTypes';

describe('RoundSystem', () => {
  const frameTime = CONFIG.FRAME_TIME;
  let roundSystem: RoundSystem;
  let player1: Character;
  let player2: Character;

  beforeEach(() => {
    roundSystem = new RoundSystem();
    player1 = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });
    player2 = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });
  });

  it('starts in fighting state with a full round timer', () => {
    expect(roundSystem.state).toBe('fighting');
    expect(roundSystem.timer).toBe(CONFIG.ROUND_TIME * CONFIG.FPS);
    expect(roundSystem.winner).toBeNull();
  });

  it('counts down the timer while fighting', () => {
    const previousTimer = roundSystem.timer;

    roundSystem.update(player1, player2, frameTime);

    expect(roundSystem.timer).toBe(previousTimer - 1);
    expect(roundSystem.state).toBe('fighting');
  });

  it('ends the round with a K.O. when a character health reaches 0', () => {
    player2.takeDamage(CONFIG.DEFAULT_HEALTH);

    roundSystem.update(player1, player2, frameTime);

    expect(roundSystem.state).toBe('ko');
    expect(roundSystem.winner).toBe(1);
  });

  it('ends the round on timeout and awards the player with more health', () => {
    // Burn almost the entire timer.
    while (roundSystem.timer > 1) {
      roundSystem.update(player1, player2, frameTime);
    }

    player1.takeDamage(10);
    roundSystem.update(player1, player2, frameTime);

    expect(roundSystem.state).toBe('timeover');
    expect(roundSystem.winner).toBe(2);
  });

  it('tracks round wins for each player', () => {
    player2.takeDamage(CONFIG.DEFAULT_HEALTH);
    roundSystem.update(player1, player2, frameTime);

    expect(roundSystem.p1Rounds).toBe(1);
    expect(roundSystem.p2Rounds).toBe(0);
  });

  it('tracks round wins on timeout', () => {
    while (roundSystem.timer > 1) {
      roundSystem.update(player1, player2, frameTime);
    }
    player2.takeDamage(10);
    roundSystem.update(player1, player2, frameTime);

    expect(roundSystem.p1Rounds).toBe(1);
    expect(roundSystem.p2Rounds).toBe(0);
  });

  it('resets characters to starting health, positions, and idle state', () => {
    player1.takeDamage(50);
    player2.takeDamage(75);
    player1.position.x += 20;
    player2.position.x -= 20;
    player1.stateMachine.changeState(CharacterState.HIT_STUN, player1.context, 0);
    player2.stateMachine.changeState(CharacterState.KNOCKDOWN, player2.context, 0);

    roundSystem.reset(player1, player2);

    expect(player1.health).toBe(CONFIG.DEFAULT_HEALTH);
    expect(player2.health).toBe(CONFIG.DEFAULT_HEALTH);
    expect(player1.position.x).toBe(80);
    expect(player2.position.x).toBe(240);
    expect(player1.stateMachine.currentState).toBe(CharacterState.IDLE);
    expect(player2.stateMachine.currentState).toBe(CharacterState.IDLE);
    expect(roundSystem.state).toBe('fighting');
    expect(roundSystem.timer).toBe(CONFIG.ROUND_TIME * CONFIG.FPS);
    expect(roundSystem.winner).toBeNull();
  });

  it('resets the round automatically after the reset delay', () => {
    player2.takeDamage(CONFIG.DEFAULT_HEALTH);

    roundSystem.update(player1, player2, frameTime);
    expect(roundSystem.state).toBe('ko');

    const resetDelayFrames = Math.ceil(CONFIG.ROUND_RESET_DELAY / frameTime);
    for (let i = 0; i < resetDelayFrames; i += 1) {
      roundSystem.update(player1, player2, frameTime);
    }

    expect(roundSystem.state).toBe('fighting');
    expect(roundSystem.winner).toBeNull();
    expect(player1.health).toBe(CONFIG.DEFAULT_HEALTH);
    expect(player2.health).toBe(CONFIG.DEFAULT_HEALTH);
  });
});
