import { InputBit, InputState, isInputPressed } from '../types/InputTypes';

const SIMULTANEOUS_PRESS_WINDOW = 3;

const ALL_INPUT_BITS = (Object.values(InputBit).filter(
  (v): v is InputBit => typeof v === 'number',
) as InputBit[]);

export enum Direction {
  NEUTRAL = 'NEUTRAL',
  FORWARD = 'FORWARD',
  BACK = 'BACK',
  DOWN = 'DOWN',
  UP = 'UP',
  DOWN_FORWARD = 'DOWN_FORWARD',
  DOWN_BACK = 'DOWN_BACK',
  UP_FORWARD = 'UP_FORWARD',
  UP_BACK = 'UP_BACK',
}

export interface CommandDefinition {
  motion: Direction[];
  button: InputBit;
}

export const QCF = [Direction.DOWN, Direction.DOWN_FORWARD, Direction.FORWARD];
export const QCB = [Direction.DOWN, Direction.DOWN_BACK, Direction.BACK];
export const DP = [Direction.FORWARD, Direction.DOWN, Direction.DOWN_FORWARD];
export const RDP = [Direction.BACK, Direction.DOWN, Direction.DOWN_BACK];
export const HCF = [
  Direction.BACK,
  Direction.DOWN_BACK,
  Direction.DOWN,
  Direction.DOWN_FORWARD,
  Direction.FORWARD,
];
export const HCB = [
  Direction.FORWARD,
  Direction.DOWN_FORWARD,
  Direction.DOWN,
  Direction.DOWN_BACK,
  Direction.BACK,
];

function getDirection(input: InputState, facing: 'left' | 'right'): Direction {
  const up = isInputPressed(input, InputBit.UP);
  const down = isInputPressed(input, InputBit.DOWN);
  const left = isInputPressed(input, InputBit.LEFT);
  const right = isInputPressed(input, InputBit.RIGHT);

  const forward = facing === 'right' ? right : left;
  const back = facing === 'right' ? left : right;

  if (up && forward) return Direction.UP_FORWARD;
  if (up && back) return Direction.UP_BACK;
  if (up) return Direction.UP;
  if (down && forward) return Direction.DOWN_FORWARD;
  if (down && back) return Direction.DOWN_BACK;
  if (down) return Direction.DOWN;
  if (forward) return Direction.FORWARD;
  if (back) return Direction.BACK;
  return Direction.NEUTRAL;
}

export class InputBuffer {
  private readonly history: { state: InputState; direction: Direction }[] = [];
  private readonly buttonHoldFrames = new Map<InputBit, number>();

  constructor(private readonly maxFrames = 8) {}

  update(input: InputState, facing: 'left' | 'right'): void {
    this.history.push({ state: input, direction: getDirection(input, facing) });
    if (this.history.length > this.maxFrames) {
      this.history.shift();
    }
    this.updateButtonHoldFrames(input);
  }

  detectCommand(command: CommandDefinition, prevInput: InputState): boolean {
    if (this.history.length === 0) return false;

    const currentState = this.history[this.history.length - 1].state;
    if (!this.areAllPressed(currentState, command.button)) return false;

    const isSingleButton = this.isPowerOfTwo(command.button);
    if (isSingleButton) {
      if (this.areAllPressed(prevInput, command.button)) return false;
    } else {
      // Simultaneous press: every required button must have been pressed
      // within the last SIMULTANEOUS_PRESS_WINDOW frames, and at least one
      // button must have just been pressed this frame.
      if (this.areAllPressed(prevInput, command.button)) return false;
      if (this.maxButtonAge(command.button) > SIMULTANEOUS_PRESS_WINDOW) return false;
    }

    const compressed = this.compressDirections();
    return this.matchesMotion(command.motion, compressed);
  }

  private matchesMotion(motion: Direction[], compressed: Direction[]): boolean {
    if (motion.length === 0) return true;
    if (compressed.length < motion.length) return false;

    const endMatch = this.arrayEquals(compressed.slice(-motion.length), motion);
    if (endMatch) return true;

    if (compressed.length > motion.length) {
      return this.arrayEquals(
        compressed.slice(-(motion.length + 1), -1),
        motion,
      );
    }
    return false;
  }

  private arrayEquals(a: Direction[], b: Direction[]): boolean {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i += 1) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }

  private compressDirections(): Direction[] {
    const result: Direction[] = [];
    for (const entry of this.history) {
      if (entry.direction === Direction.NEUTRAL) {
        continue;
      }
      const last = result[result.length - 1];
      if (last === undefined || last !== entry.direction) {
        result.push(entry.direction);
      }
    }
    return result;
  }

  private updateButtonHoldFrames(input: InputState): void {
    for (const bit of ALL_INPUT_BITS) {
      const held = this.areAllPressed(input, bit);
      const current = this.buttonHoldFrames.get(bit) ?? 0;
      this.buttonHoldFrames.set(bit, held ? current + 1 : 0);
    }
  }

  private areAllPressed(state: InputState, mask: InputBit): boolean {
    return (state & mask) === mask;
  }

  private isPowerOfTwo(value: number): boolean {
    return value !== 0 && (value & (value - 1)) === 0;
  }

  private maxButtonAge(mask: InputBit): number {
    let max = 0;
    for (const bit of ALL_INPUT_BITS) {
      if ((mask & bit) === bit) {
        max = Math.max(max, this.buttonHoldFrames.get(bit) ?? 0);
      }
    }
    return max;
  }
}
