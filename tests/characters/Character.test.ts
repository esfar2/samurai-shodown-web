import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../../src/Renderer', () => ({
  Renderer: vi.fn((container: HTMLElement) => ({
    init: vi.fn().mockResolvedValue(undefined),
    clear: vi.fn(),
    stage: { removeChildren: vi.fn(), addChild: vi.fn() },
    container,
    app: { canvas: document.createElement('canvas') },
  })),
}));

import { Character } from '../../src/characters/Character';
import { Game } from '../../src/Game';
import { CharacterState } from '../../src/types/CharacterTypes';
import { CONFIG } from '../../src/config';
import { InputBit } from '../../src/types/InputTypes';

describe('Character', () => {
  const frameTime = CONFIG.FRAME_TIME;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('initializes at the given position and facing', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    expect(character.position).toEqual({ x: 80, y: CONFIG.GROUND_Y });
    expect(character.facing).toBe('right');
    expect(character.velocity).toEqual({ x: 0, y: 0 });
    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
  });

  it('IDLE keeps velocity at 0', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(0, frameTime);

    expect(character.velocity).toEqual({ x: 0, y: 0 });
    expect(character.position).toEqual({ x: 80, y: CONFIG.GROUND_Y });
  });

  it('WALK_FORWARD moves position.x forward for a right-facing character', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.RIGHT, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.WALK_FORWARD);
    expect(character.position.x).toBe(80 + CONFIG.WALK_SPEED);
    expect(character.velocity.x).toBe(CONFIG.WALK_SPEED);
  });

  it('WALK_BACKWARD moves position.x backward for a right-facing character', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.LEFT, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.WALK_BACKWARD);
    expect(character.position.x).toBe(80 - CONFIG.WALK_SPEED);
    expect(character.velocity.x).toBe(-CONFIG.WALK_SPEED);
  });

  it('CROUCH sets velocity.x to 0', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.DOWN, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.CROUCH);
    expect(character.velocity.x).toBe(0);
    expect(character.velocity.y).toBe(0);
  });

  it('jump starts with velocity.y = JUMP_VELOCITY and leaves the ground', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_RISE);
    expect(character.velocity.y).toBe(CONFIG.JUMP_VELOCITY);
    expect(character.position.y).toBe(CONFIG.GROUND_Y + CONFIG.JUMP_VELOCITY);
    expect(character.context.grounded).toBe(false);
  });

  it('gravity reduces upward velocity over time', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP, frameTime);
    expect(character.velocity.y).toBe(CONFIG.JUMP_VELOCITY);

    for (let i = 0; i < 8; i += 1) {
      character.update(0, frameTime);
    }

    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_APEX);
    expect(character.velocity.y).toBe(CONFIG.JUMP_VELOCITY + CONFIG.GRAVITY);
  });

  it('lands on GROUND_Y and returns to IDLE', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP, frameTime);

    let iterations = 0;
    const maxIterations = 300;
    while (
      character.stateMachine.currentState !== CharacterState.IDLE &&
      iterations < maxIterations
    ) {
      character.update(0, frameTime);
      iterations += 1;
    }

    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
    expect(character.position.y).toBe(CONFIG.GROUND_Y);
    expect(character.velocity.y).toBe(0);
    expect(character.context.grounded).toBe(true);
  });

  it('left-facing character walks forward with LEFT input', () => {
    const character = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    character.update(InputBit.LEFT, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.WALK_FORWARD);
    expect(character.position.x).toBe(240 - CONFIG.WALK_SPEED);
    expect(character.velocity.x).toBe(-CONFIG.WALK_SPEED);
  });

  it('airborne non-jump state is forced into JUMP_FALL', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_RISE);

    character.update(0, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_RISE);

    character.position.y = 50;
    character.stateMachine.changeState(CharacterState.IDLE, character.context, 0);
    character.update(0, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_FALL);
  });

  it('two-character setup in Game.ts can be created without errors', () => {
    const container = document.createElement('div');

    expect(() => new Game(container)).not.toThrow();
  });
});
