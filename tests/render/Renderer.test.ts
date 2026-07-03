import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockPixi = vi.hoisted(() => {
  const mockInit = vi.fn().mockResolvedValue(undefined);
  const mockAppStageAddChild = vi.fn();
  const mockAppStage = { addChild: mockAppStageAddChild, removeChildren: vi.fn() };
  const mockContainerInstances: Array<{
    removeChildren: ReturnType<typeof vi.fn>;
    addChild: ReturnType<typeof vi.fn>;
  }> = [];
  let mockCanvas: HTMLCanvasElement;

  const mockDestroy = vi.fn();

  const mockApplication = vi.fn(() => {
    mockCanvas = document.createElement('canvas');
    return {
      init: mockInit,
      canvas: mockCanvas,
      stage: mockAppStage,
      destroy: mockDestroy,
    };
  });

  const mockContainer = vi.fn(() => {
    const instance = {
      removeChildren: vi.fn(),
      addChild: vi.fn(),
    };
    mockContainerInstances.push(instance);
    return instance;
  });

  return {
    mockInit,
    mockAppStageAddChild,
    mockAppStage,
    mockContainerInstances,
    mockApplication,
    mockContainer,
    mockDestroy,
  };
});

vi.mock('pixi.js', () => ({
  Application: mockPixi.mockApplication,
  Container: mockPixi.mockContainer,
}));

import { Renderer } from '../../src/Renderer';

function createContainer(width: number, height: number): HTMLElement {
  const el = document.createElement('div');
  Object.defineProperty(el, 'clientWidth', { value: width, configurable: true });
  Object.defineProperty(el, 'clientHeight', { value: height, configurable: true });
  return el;
}

describe('Renderer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPixi.mockContainerInstances.length = 0;
  });

  it('initializes PixiJS with the internal resolution and pixelated rendering', async () => {
    const container = createContainer(640, 448);
    const renderer = new Renderer(container);
    await renderer.init();

    expect(mockPixi.mockApplication).toHaveBeenCalledTimes(1);
    expect(mockPixi.mockInit).toHaveBeenCalledWith(
      expect.objectContaining({
        width: 320,
        height: 224,
        background: '#000000',
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
      }),
    );
    expect(container.querySelector('canvas')).toBe(mockPixi.mockApplication.mock.results[0].value.canvas);
    expect(
      (mockPixi.mockApplication.mock.results[0].value.canvas as HTMLCanvasElement).style.imageRendering,
    ).toBe('pixelated');
  });

  it('adds a root stage container to the PixiJS application stage', async () => {
    const container = createContainer(320, 224);
    const renderer = new Renderer(container);
    await renderer.init();

    expect(mockPixi.mockContainer).toHaveBeenCalledTimes(1);
    expect(mockPixi.mockAppStageAddChild).toHaveBeenCalledWith(mockPixi.mockContainerInstances[0]);
  });

  it('scales the canvas to fit the container while preserving the aspect ratio', async () => {
    const container = createContainer(640, 224);
    const renderer = new Renderer(container);
    await renderer.init();

    const canvas = mockPixi.mockApplication.mock.results[0].value.canvas as HTMLCanvasElement;
    expect(canvas.style.width).toBe('320px');
    expect(canvas.style.height).toBe('224px');
  });

  it('responds to window resize events', async () => {
    const addEventListenerSpy = vi.spyOn(window, 'addEventListener');
    const container = createContainer(640, 448);
    const renderer = new Renderer(container);
    await renderer.init();

    expect(addEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));

    Object.defineProperty(container, 'clientWidth', { value: 960, configurable: true });
    Object.defineProperty(container, 'clientHeight', { value: 672, configurable: true });
    window.dispatchEvent(new Event('resize'));

    const canvas = mockPixi.mockApplication.mock.results[0].value.canvas as HTMLCanvasElement;
    expect(canvas.style.width).toBe('960px');
    expect(canvas.style.height).toBe('672px');

    addEventListenerSpy.mockRestore();
  });

  it('clear removes all children from the stage', async () => {
    const container = createContainer(320, 224);
    const renderer = new Renderer(container);
    await renderer.init();
    renderer.clear();

    expect(mockPixi.mockContainerInstances[0].removeChildren).toHaveBeenCalledTimes(1);
  });

  it('init is idempotent and does not append multiple canvases or listeners', async () => {
    const addEventListenerSpy = vi.spyOn(window, 'addEventListener');
    const container = createContainer(640, 448);
    const renderer = new Renderer(container);

    await renderer.init();
    await renderer.init();

    expect(mockPixi.mockApplication).toHaveBeenCalledTimes(1);
    expect(container.querySelectorAll('canvas')).toHaveLength(1);
    expect(addEventListenerSpy).toHaveBeenCalledTimes(1);

    addEventListenerSpy.mockRestore();
  });

  it('destroy removes the canvas, unregisters the resize listener, and destroys the app', async () => {
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');
    const container = createContainer(640, 448);
    const renderer = new Renderer(container);
    await renderer.init();

    renderer.destroy();

    expect(container.querySelector('canvas')).toBeNull();
    expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));
    expect(mockPixi.mockDestroy).toHaveBeenCalledTimes(1);

    removeEventListenerSpy.mockRestore();
  });

  it('destroy is safe to call before init', () => {
    const container = createContainer(640, 448);
    const renderer = new Renderer(container);

    expect(() => renderer.destroy()).not.toThrow();
  });
});
