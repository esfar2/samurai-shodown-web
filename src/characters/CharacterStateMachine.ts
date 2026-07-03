import type { InputState } from '../types/InputTypes';
import { CharacterState } from '../types/CharacterTypes';
import type { CharacterContext, StateDefinition } from '../types/CharacterTypes';

export class CharacterStateMachine {
  currentState: CharacterState;
  previousState: CharacterState;
  stateTime: number;
  private readonly states = new Map<CharacterState, StateDefinition>();

  constructor(initialState: CharacterState = CharacterState.IDLE, states?: StateDefinition[]) {
    this.currentState = initialState;
    this.previousState = initialState;
    this.stateTime = 0;

    if (states) {
      for (const def of states) {
        this.registerState(def);
      }
    }
  }

  registerState(def: StateDefinition): void {
    this.states.set(def.name, def);
  }

  update(input: InputState, ctx: CharacterContext): void {
    this.stateTime += 1;
    ctx.stateTime = this.stateTime;

    const def = this.states.get(this.currentState);
    if (!def) {
      return;
    }

    const next = def.onUpdate?.(ctx, input) ?? null;
    if (next !== null && next !== this.currentState && this.canTransitionTo(next, ctx, input)) {
      this.changeState(next, ctx, input);
    }
  }

  changeState(newState: CharacterState, ctx: CharacterContext, input: InputState): void {
    if (newState === this.currentState) {
      return;
    }

    const oldDef = this.states.get(this.currentState);
    oldDef?.onExit?.(ctx, input);

    this.previousState = this.currentState;
    this.currentState = newState;
    this.stateTime = 0;
    ctx.stateTime = 0;

    const newDef = this.states.get(this.currentState);
    newDef?.onEnter?.(ctx, input);
  }

  canTransitionTo(state: CharacterState, ctx: CharacterContext, input: InputState): boolean {
    const def = this.states.get(state);
    if (!def) {
      return false;
    }
    if (def.canEnter === undefined) {
      return true;
    }
    return def.canEnter(ctx, input);
  }
}
