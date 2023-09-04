import * as Phaser from 'phaser';


export default class Game extends Phaser.Scene {
  constructor() {
    super('demo');
  }

  preload() {
    this.load.spritesheet('tiles', 'assets/sokoban_tilesheet.png', {
      frameWidth: 64,
      startFrame: 0
    });
  }

  create() {
    const level = [
      [100, 100, 100, 100, 100, 100, 100, 100, 100, 100],
      [100, 0, 0, 0, 0, 0, 0, 0, 0, 100,],
      [100, 0, 0, 0, 0, 0, 0, 0, 0, 100,],
      [100, 0, 0, 51, 8, 0, 0, 0, 0, 100,],
      [100, 0, 0, 0, 0, 0, 0, 0, 0, 100,],
      [100, 0, 0, 0, 0, 0, 0, 0, 0, 100,],
      [100, 0, 0, 0, 0, 0, 0, 0, 0, 100,],
      [100, 100, 100, 100, 100, 100, 100, 100, 100, 100]];

    const map = this.make.tilemap({ data: level, tileWidth: 64, tileHeight: 64 })

    const tiles = map.addTilesetImage('tiles');
    const layer = map.createLayer(0, 'tiles', 0, 0)
  }
}

const config = {
  type: Phaser.AUTO,
  width: 640,
  height: 512,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 200 }
    }
  },
  scene: [Game]
};

const game = new Phaser.Game(config);
