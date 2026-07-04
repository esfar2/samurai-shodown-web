import { describe, it, expect } from 'vitest';
import { InputBuffer, QCF, QCB, DP, HCF, type CommandDefinition } from '../../src/input/CommandInterpreter';
import { InputBit } from '../../src/types/InputTypes';

function press(...bits: InputBit[]): number {
  return bits.reduce((state, bit) => state | bit, 0);
}

describe('InputBuffer', () => {
  it('detects a QCF + button special move', () => {
    const buffer = new InputBuffer(8);
    const command: CommandDefinition = { motion: QCF, button: InputBit.HEAVY_SLASH };

    buffer.update(press(InputBit.DOWN), 'right');
    buffer.update(press(InputBit.DOWN, InputBit.RIGHT), 'right');
    buffer.update(press(InputBit.RIGHT), 'right');

    expect(buffer.detectCommand(command, 0)).toBe(false);

    const heavyInput = press(InputBit.RIGHT, InputBit.HEAVY_SLASH);
    buffer.update(heavyInput, 'right');

    expect(buffer.detectCommand(command, 0)).toBe(true);
  });

  it('does not detect a special move when the button is held', () => {
    const buffer = new InputBuffer(8);
    const command: CommandDefinition = { motion: QCF, button: InputBit.HEAVY_SLASH };

    buffer.update(press(InputBit.DOWN), 'right');
    buffer.update(press(InputBit.DOWN, InputBit.RIGHT), 'right');
    buffer.update(press(InputBit.RIGHT, InputBit.HEAVY_SLASH), 'right');

    expect(buffer.detectCommand(command, InputBit.HEAVY_SLASH)).toBe(false);
  });

  it('detects QCB when facing right', () => {
    const buffer = new InputBuffer(8);
    const command: CommandDefinition = { motion: QCB, button: InputBit.HEAVY_SLASH };

    buffer.update(press(InputBit.DOWN), 'right');
    buffer.update(press(InputBit.DOWN, InputBit.LEFT), 'right');
    buffer.update(press(InputBit.LEFT, InputBit.HEAVY_SLASH), 'right');

    expect(buffer.detectCommand(command, 0)).toBe(true);
  });

  it('flips directions based on facing', () => {
    const buffer = new InputBuffer(8);
    const command: CommandDefinition = { motion: QCF, button: InputBit.HEAVY_SLASH };

    buffer.update(press(InputBit.DOWN), 'left');
    buffer.update(press(InputBit.DOWN, InputBit.LEFT), 'left');
    buffer.update(press(InputBit.LEFT, InputBit.HEAVY_SLASH), 'left');

    expect(buffer.detectCommand(command, 0)).toBe(true);
  });

  it('detects a DP motion', () => {
    const buffer = new InputBuffer(8);
    const command: CommandDefinition = { motion: DP, button: InputBit.MEDIUM_SLASH };

    buffer.update(press(InputBit.RIGHT), 'right');
    buffer.update(press(InputBit.DOWN), 'right');
    buffer.update(press(InputBit.DOWN, InputBit.RIGHT), 'right');
    buffer.update(press(InputBit.RIGHT, InputBit.MEDIUM_SLASH), 'right');

    expect(buffer.detectCommand(command, 0)).toBe(true);
  });

  it('detects a half-circle forward motion', () => {
    const buffer = new InputBuffer(10);
    const command: CommandDefinition = { motion: HCF, button: InputBit.KICK };

    buffer.update(press(InputBit.LEFT), 'right');
    buffer.update(press(InputBit.DOWN, InputBit.LEFT), 'right');
    buffer.update(press(InputBit.DOWN), 'right');
    buffer.update(press(InputBit.DOWN, InputBit.RIGHT), 'right');
    buffer.update(press(InputBit.RIGHT, InputBit.KICK), 'right');

    expect(buffer.detectCommand(command, 0)).toBe(true);
  });

  it('ignores neutral frames when compressing directions', () => {
    const buffer = new InputBuffer(8);
    const command: CommandDefinition = { motion: QCF, button: InputBit.HEAVY_SLASH };

    buffer.update(press(InputBit.DOWN), 'right');
    buffer.update(0, 'right');
    buffer.update(press(InputBit.DOWN, InputBit.RIGHT), 'right');
    buffer.update(0, 'right');
    buffer.update(press(InputBit.RIGHT), 'right');
    buffer.update(press(InputBit.RIGHT, InputBit.HEAVY_SLASH), 'right');

    expect(buffer.detectCommand(command, 0)).toBe(true);
  });

  it('does not detect a motion that is too old', () => {
    const buffer = new InputBuffer(4);
    const command: CommandDefinition = { motion: QCF, button: InputBit.HEAVY_SLASH };

    buffer.update(press(InputBit.DOWN), 'right');
    buffer.update(press(InputBit.DOWN, InputBit.RIGHT), 'right');
    buffer.update(press(InputBit.RIGHT), 'right');
    buffer.update(0, 'right');
    buffer.update(0, 'right');
    buffer.update(press(InputBit.RIGHT, InputBit.HEAVY_SLASH), 'right');

    expect(buffer.detectCommand(command, 0)).toBe(false);
  });

  describe('simultaneous button commands', () => {
    it('detects QCF + Medium+Heavy Slash when pressed together', () => {
      const buffer = new InputBuffer(8);
      const command: CommandDefinition = {
        motion: QCF,
        button: InputBit.MEDIUM_SLASH | InputBit.HEAVY_SLASH,
      };

      buffer.update(press(InputBit.DOWN), 'right');
      buffer.update(press(InputBit.DOWN, InputBit.RIGHT), 'right');
      buffer.update(press(InputBit.RIGHT), 'right');

      expect(buffer.detectCommand(command, 0)).toBe(false);

      const wftInput = press(InputBit.RIGHT, InputBit.MEDIUM_SLASH, InputBit.HEAVY_SLASH);
      buffer.update(wftInput, 'right');

      expect(buffer.detectCommand(command, 0)).toBe(true);
    });

    it('detects a simultaneous press within a 3-frame window', () => {
      const buffer = new InputBuffer(8);
      const command: CommandDefinition = {
        motion: [],
        button: InputBit.LIGHT_SLASH | InputBit.MEDIUM_SLASH,
      };

      buffer.update(press(InputBit.LIGHT_SLASH), 'right');
      buffer.update(press(InputBit.LIGHT_SLASH), 'right');
      const prevInput = press(InputBit.LIGHT_SLASH);
      buffer.update(press(InputBit.LIGHT_SLASH, InputBit.MEDIUM_SLASH), 'right');

      expect(buffer.detectCommand(command, prevInput)).toBe(true);
    });

    it('does not detect a simultaneous press outside the 3-frame window', () => {
      const buffer = new InputBuffer(8);
      const command: CommandDefinition = {
        motion: [],
        button: InputBit.LIGHT_SLASH | InputBit.MEDIUM_SLASH,
      };

      buffer.update(press(InputBit.LIGHT_SLASH), 'right');
      buffer.update(press(InputBit.LIGHT_SLASH), 'right');
      buffer.update(press(InputBit.LIGHT_SLASH), 'right');
      buffer.update(press(InputBit.LIGHT_SLASH), 'right');
      const prevInput = press(InputBit.LIGHT_SLASH);
      buffer.update(press(InputBit.LIGHT_SLASH, InputBit.MEDIUM_SLASH), 'right');

      expect(buffer.detectCommand(command, prevInput)).toBe(false);
    });

    it('does not detect a held multi-button command every frame', () => {
      const buffer = new InputBuffer(8);
      const command: CommandDefinition = {
        motion: [],
        button: InputBit.LIGHT_SLASH | InputBit.MEDIUM_SLASH,
      };

      buffer.update(press(InputBit.LIGHT_SLASH, InputBit.MEDIUM_SLASH), 'right');
      const heldInput = press(InputBit.LIGHT_SLASH, InputBit.MEDIUM_SLASH);
      buffer.update(heldInput, 'right');

      expect(buffer.detectCommand(command, heldInput)).toBe(false);
    });
  });
});
