import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { AudioEngine } from '../../src/audio/AudioEngine';

describe('AudioEngine', () => {
  let createOscillator: ReturnType<typeof vi.fn>;
  let createGain: ReturnType<typeof vi.fn>;
  let createBufferSource: ReturnType<typeof vi.fn>;
  let createBuffer: ReturnType<typeof vi.fn>;
  let createBiquadFilter: ReturnType<typeof vi.fn>;
  let resume: ReturnType<typeof vi.fn>;
  let connect: ReturnType<typeof vi.fn>;
  let start: ReturnType<typeof vi.fn>;
  let stop: ReturnType<typeof vi.fn>;
  let gainValueSetter: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    connect = vi.fn();
    start = vi.fn();
    stop = vi.fn();
    gainValueSetter = vi.fn();
    resume = vi.fn().mockResolvedValue(undefined);

    const mockGain = {
      connect,
      gain: { setValueAtTime: gainValueSetter, exponentialRampToValueAtTime: vi.fn() },
    };
    createGain = vi.fn().mockReturnValue(mockGain);

    const mockOscillator = { connect, start, stop, frequency: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() } };
    createOscillator = vi.fn().mockReturnValue(mockOscillator);

    const mockBufferSource = { connect, start, buffer: null };
    createBufferSource = vi.fn().mockReturnValue(mockBufferSource);

    createBuffer = vi.fn().mockReturnValue({ getChannelData: vi.fn().mockReturnValue(new Float32Array(10)) });

    const mockFilter = { connect, frequency: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() } };
    createBiquadFilter = vi.fn().mockReturnValue(mockFilter);

    vi.stubGlobal('AudioContext', vi.fn().mockImplementation(() => ({
      currentTime: 0,
      destination: {},
      resume,
      createOscillator,
      createGain,
      createBufferSource,
      createBuffer,
      createBiquadFilter,
    })));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('creates an audio context and master gain', () => {
    const engine = new AudioEngine();
    expect(engine).toBeDefined();
  });

  it('does not throw when audio context is unavailable', () => {
    vi.stubGlobal('AudioContext', undefined);
    const engine = new AudioEngine();
    expect(engine).toBeDefined();
    engine.playLightHit();
  });

  it('plays light hit sound', () => {
    const engine = new AudioEngine();
    engine.playLightHit();
    expect(createOscillator).toHaveBeenCalled();
  });

  it('plays heavy hit sound', () => {
    const engine = new AudioEngine();
    engine.playHeavyHit();
    expect(createOscillator).toHaveBeenCalled();
  });

  it('plays block sound', () => {
    const engine = new AudioEngine();
    engine.playBlock();
    expect(createOscillator).toHaveBeenCalled();
  });

  it('plays swing sound', () => {
    const engine = new AudioEngine();
    engine.playSwing();
    expect(createBufferSource).toHaveBeenCalled();
  });

  it('can be muted', () => {
    const engine = new AudioEngine();
    engine.setEnabled(false);
    engine.playLightHit();
    expect(createOscillator).not.toHaveBeenCalled();
  });

  it('sets master volume', () => {
    const engine = new AudioEngine();
    engine.setVolume(0.75);
    expect(gainValueSetter).toHaveBeenCalledWith(0.75, 0);
  });
});
