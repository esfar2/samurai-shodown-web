export interface Scene {
  update(dt: number): void;
  render(): void;
  destroy(): void;
}
