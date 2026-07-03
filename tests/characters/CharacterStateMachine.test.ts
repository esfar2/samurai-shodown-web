import { describe, it, expect, vi } from 'vitest';
import { CharacterStateMachine } from '../../src/characters/CharacterStateMachine';
import {
  phase1StateDefinitions,
  JUMP_RISE_DURATION,
  JUMP_APEX_DURATION,
  KNOCKDOWN_DURATION,
} from '../../src/characters/StateDefinitions';
import { CharacterContext, CharacterState, StateDefinition } from '../../src/types/CharacterTypes';
import { InputBit } from '../../src/types/InputTypes';

function makeCtx(overrides: Partial<CharacterContext> = {}): CharacterContext {
  return { facing: 'right', grounded: true, stateTime: 0, ...overrides };
}

function makeMachine(initialState: CharacterState = CharacterState.IDLE): CharacterStateMachine {
  return new CharacterStateMachine(initialState, phase1StateDefinitions);
}

describe('CharacterStateMachine', () => {
  it('defaults to IDLE with zero state time', () => {
    const sm = new CharacterStateMachine();

    expect(sm.currentState).toBe(CharacterState.IDLE);
    expect(sm.previousState).toBe(CharacterState.IDLE);
    expect(sm.stateTime).toBe(0);
  });

  it('registerState stores a state definition', () => {
    const sm = new CharacterStateMachine();
    const onUpdate = vi.fn(() => null);
    const def: StateDefinition = { name: CharacterState.KNOCKDOWN, onUpdate };

    sm.registerState(def);
    sm.changeState(CharacterState.KNOCKDOWN, makeCtx(), 0);
    sm.update(0, makeCtx());

    expect(onUpdate).toHaveBeenCalled();
  });

  it('IDLE + RIGHT -> WALK_FORWARD', () => {
    const sm = makeMachine();

    sm.update(InputBit.RIGHT, makeCtx());

    expect(sm.currentState).toBe(CharacterState.WALK_FORWARD);
  });

  it('WALK_FORWARD + no direction -> IDLE', () => {
    const sm = makeMachine(CharacterState.WALK_FORWARD);

    sm.update(0, makeCtx());

    expect(sm.currentState).toBe(CharacterState.IDLE);
  });

  it('IDLE + LEFT -> WALK_BACKWARD', () => {
    const sm = makeMachine();

    sm.update(InputBit.LEFT, makeCtx());

    expect(sm.currentState).toBe(CharacterState.WALK_BACKWARD);
  });

  it('IDLE + DOWN -> CROUCH and release DOWN -> IDLE', () => {
    const sm = makeMachine();

    sm.update(InputBit.DOWN, makeCtx());
    expect(sm.currentState).toBe(CharacterState.CROUCH);

    sm.update(InputBit.DOWN, makeCtx());
    expect(sm.currentState).toBe(CharacterState.CROUCH);

    sm.update(0, makeCtx());
    expect(sm.currentState).toBe(CharacterState.IDLE);
  });

  it('IDLE + UP advances through jump states and lands when grounded', () => {
    const sm = makeMachine();
    const ctx = makeCtx();

    sm.update(InputBit.UP, ctx);
    expect(sm.currentState).toBe(CharacterState.JUMP_RISE);

    for (let i = 0; i < JUMP_RISE_DURATION; i += 1) {
      sm.update(0, ctx);
    }
    expect(sm.currentState).toBe(CharacterState.JUMP_APEX);

    for (let i = 0; i < JUMP_APEX_DURATION; i += 1) {
      sm.update(0, ctx);
    }
    expect(sm.currentState).toBe(CharacterState.JUMP_FALL);

    sm.update(0, makeCtx({ grounded: true }));
    expect(sm.currentState).toBe(CharacterState.IDLE);
  });

  it('KNOCKDOWN timer expires -> IDLE', () => {
    const sm = makeMachine(CharacterState.KNOCKDOWN);
    const ctx = makeCtx();

    for (let i = 0; i < KNOCKDOWN_DURATION; i += 1) {
      sm.update(0, ctx);
    }

    expect(sm.currentState).toBe(CharacterState.IDLE);
  });

  it('changeState triggers onEnter and onExit hooks', () => {
    const onEnter = vi.fn();
    const onExit = vi.fn();
    const sm = new CharacterStateMachine(CharacterState.IDLE, [
      { name: CharacterState.IDLE, onExit },
      { name: CharacterState.KNOCKDOWN, onEnter },
    ]);

    sm.changeState(CharacterState.KNOCKDOWN, makeCtx(), 0);

    expect(onExit).toHaveBeenCalled();
    expect(onEnter).toHaveBeenCalled();
    expect(sm.currentState).toBe(CharacterState.KNOCKDOWN);
    expect(sm.previousState).toBe(CharacterState.IDLE);
  });

  it('canTransitionTo respects canEnter guard', () => {
    const sm = new CharacterStateMachine(CharacterState.IDLE, [
      { name: CharacterState.IDLE },
      { name: CharacterState.KNOCKDOWN, canEnter: () => false },
    ]);

    expect(sm.canTransitionTo(CharacterState.KNOCKDOWN, makeCtx(), 0)).toBe(false);
    expect(sm.canTransitionTo(CharacterState.IDLE, makeCtx(), 0)).toBe(true);
  });

  it('facing left maps forward/backward to the opposite horizontal inputs', () => {
    const sm = makeMachine();
    const ctx = makeCtx({ facing: 'left' });

    sm.update(InputBit.LEFT, ctx);
    expect(sm.currentState).toBe(CharacterState.WALK_FORWARD);

    sm.update(InputBit.RIGHT, ctx);
    expect(sm.currentState).toBe(CharacterState.WALK_BACKWARD);
  });
});
