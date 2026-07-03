import { Game } from './Game';

const container = document.getElementById('game');
if (!container) throw new Error('Missing #game container');

const game = new Game(container);

(async () => {
  try {
    await game.start();
  } catch (error) {
    console.error('Failed to start the game:', error);
  }
})();
