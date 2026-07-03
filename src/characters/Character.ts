import { CONFIG } from '../config';
import { CharacterStateMachine } from './CharacterStateMachine';
import { phase1StateDefinitions } from './StateDefinitions';
import type { CharacterContext } from '../types/CharacterTypes';
import { CharacterState } from '../types/CharacterTypes';
import type { InputState } from '../types/InputTypes';
import type { Vec2 } from '../types/GameTypes';

export class Character {
  position: Vec2;
  velocity: Vec2;
  facing: 'left' | 'right';
  stateMachine: CharacterStateMachine;
  context: CharacterContext;

  constructor(options: { x: number; y: number; facing: 'left' | 'right' }) {
    this.position = { x: options.x, y: options.y };
    this.velocity = { x: 0, y: 0 };
    this.facing = options.facing;
    this.stateMachine = new CharacterStateMachine(CharacterState.IDLE, phase1StateDefinitions);
    this.context = {
      facing: this.facing,
      grounded: this.position.y >= CONFIG.GROUND_Y,
      stateTime: 0,
    };
  }

  update(input: InputState, dt: number): void {
    const frameDelta = dt / CONFIG.FRAME_TIME;

    this.context.grounded = this.position.y >= CONFIG.GROUND_Y;
    this.context.facing = this.facing;

    this.stateMachine.update(input, this.context);

    const state = this.stateMachine.currentState;

    switch (state) {
      case CharacterState.IDLE:
      case CharacterState.KNOCKDOWN:
        this.velocity.x = 0;
        this.velocity.y = 0;
        break;
      case CharacterState.WALK_FORWARD:
        this.velocity.x = CONFIG.WALK_SPEED * (this.facing === 'right' ? 1 : -1);
        this.velocity.y = 0;
        break;
      case CharacterState.WALK_BACKWARD:
        this.velocity.x = -CONFIG.WALK_SPEED * (this.facing === 'right' ? 1 : -1);
        this.velocity.y = 0;
        break;
      case CharacterState.CROUCH:
        this.velocity.x = 0;
        this.velocity.y = 0;
        break;
      case CharacterState.JUMP_RISE:
        if (this.context.stateTime === 0) {
          this.velocity.y = CONFIG.JUMP_VELOCITY;
          this.context.grounded = false;
        }
        break;
      case CharacterState.JUMP_APEX:
      case CharacterState.JUMP_FALL:
        this.velocity.y += CONFIG.GRAVITY * frameDelta;
        break;
      default:
        break;
    }

    if (
      !this.context.grounded &&
      state !== CharacterState.JUMP_RISE &&
      state !== CharacterState.JUMP_APEX &&
      state !== CharacterState.JUMP_FALL
    ) {
      this.stateMachine.changeState(CharacterState.JUMP_FALL, this.context, input);
    }

    this.position.x += this.velocity.x * frameDelta;
    this.position.y += this.velocity.y * frameDelta;

    if (this.position.y >= CONFIG.GROUND_Y) {
      this.position.y = CONFIG.GROUND_Y;
      this.velocity.y = 0;
      this.context.grounded = true;
    }
  }
}
