import Phaser from 'phaser';
import { GameScene } from './scenes/gameScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  scene: [GameScene],
  parent: 'game-container',
  backgroundColor: '#111111',
};

new Phaser.Game(config);
