// src/scenes/GameScene.ts
import Phaser from 'phaser';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload() {
    // Charger images, sprites, audio ici
  }

  create() {
    this.add.text(10, 10, 'NEON DISTRICT TYCOON', { fontSize: '24px', color: '#00ffcc' });
  }

  update(time: number, delta: number) {
    // Tick et mise à jour chaque frame
  }
}
