import { Game } from './Game';

const container = document.getElementById('game');
if (!container) throw new Error('Missing #game container');

const game = new Game(container);
game.start();
