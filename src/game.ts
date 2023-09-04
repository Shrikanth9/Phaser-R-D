import * as Phaser from 'phaser';

import * as Colors from './constants/colors'

export default class Game extends Phaser.Scene {

  private player: Phaser.GameObjects.Sprite;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private blueboxes: Phaser.GameObjects.Sprite[] = [];
  private layer: Phaser.Tilemaps.TilemapLayer


  private targetsCoveredByColor: { [key: number]: number } = {}

  constructor() {
    super('demo');
  }

  preload() {
    this.load.spritesheet('tiles', 'assets/sokoban_tilesheet.png', {
      frameWidth: 64,
      startFrame: 0
    });

    this.cursors = this.input.keyboard.createCursorKeys()
  }

  create() {
    const level = [
      [100, 100, 100, 100, 100, 100, 100, 100, 100, 100],
      [100, 0, 0, 0, 0, 0, 0, 0, 0, 100,],
      [100, 0, 0, 0, 0, 0, 0, 0, 0, 100,],
      [100, 0, 0, 51, 8, 0, 0, 52, 0, 100,],
      [100, 0, 0, 0, 0, 0, 0, 0, 0, 100,],
      [100, 0, 0, 0, 0, 0, 0, 0, 0, 100,],
      [100, 0, 0, 0, 0, 0, 0, 0, 0, 100,],
      [100, 100, 100, 100, 100, 100, 100, 100, 100, 100]];

    const map = this.make.tilemap({ data: level, tileWidth: 64, tileHeight: 64 })

    const tiles = map.addTilesetImage('tiles');
    this.layer = map.createLayer(0, 'tiles', 0, 0);

    this.player = this.layer.createFromTiles(52, 0, { key: 'tiles', frame: 52 }).pop();

    this.player.setOrigin(0);

    this.blueboxes = this.layer.createFromTiles(8, 0, { key: 'tiles', frame: 8 }).map(box => box.setOrigin(0));

    this.createPlayerAnims();
  }

  update() {
    if (!this.cursors || !this.player) {
      return
    }

    const justLeft = Phaser.Input.Keyboard.JustDown(this.cursors.left);
    const justRight = Phaser.Input.Keyboard.JustDown(this.cursors.right);
    const justUp = Phaser.Input.Keyboard.JustDown(this.cursors.up);
    const justDown = Phaser.Input.Keyboard.JustDown(this.cursors.down);


    if (justLeft) {

      const nx = this.player.x - 32;
      const ny = this.player.y + 32;

      const basetween = {
        x: '-=64',
        duration: 500
      }

      this.tweenMove(nx, ny, basetween, () => {
        this.player.anims.play('left', true);
      },)
    }

    else if (justRight) {

      const nx = this.player.x + 96;
      const ny = this.player.y + 32;


      const basetween = {
        x: '+=64',
        duration: 500
      }

      this.tweenMove(nx, ny, basetween, () => {
        this.player.anims.play('right', true);
      },)

    }

    else if (justUp) {
      const nx = this.player.x + 32;
      const ny = this.player.y - 32;

      const basetween = {
        y: '-=64',
        duration: 500
      }

      this.tweenMove(nx, ny, basetween, () => {
        this.player.anims.play('up', true);
      },)
    }

    else if (justDown) {
      const nx = this.player.x + 32;
      const ny = this.player.y + 96;

      const basetween = {
        y: '+=64',
        duration: 500
      }

      this.tweenMove(nx, ny, basetween, () => {
        this.player.anims.play('down', true);
      },)
    }
  }

  private getBoxAt(x: number, y: number) {
    return this.blueboxes?.find(box => {
      const rect = box.getBounds();
      return rect.contains(x, y);
    })
  }


  private hasWallAt(x: number, y: number) {
    if (!this.layer) {
      return false;
    }

    const tile = this.layer.getTileAtWorldXY(x, y);

    if (!tile) {
      return false
    }

    return tile.index === 100
  }

  private hasTargetAt(x: number, y: number, tileIndex: number) {
    if (!this.layer) {
      return false;
    }

    const tile = this.layer.getTileAtWorldXY(x, y);

    if (!tile) {
      return false;
    }

    return tile.index === tileIndex
  }

  private changeColor(color: number, change: number) {
    if (!(color in this.targetsCoveredByColor)) {
      this.targetsCoveredByColor[color] = 0;
    }

    this.targetsCoveredByColor[color] += change;
  }

  private tweenMove(x: number, y: number, basetween: any, onstart: () => void) {

    if (this.tweens.isTweening(this.player)) {
      return;
    }

    const hasWall = this.hasWallAt(x, y);

    if (hasWall) {

      return;
    }

    const box = this.getBoxAt(x, y);
    if (box) {
      const coveredTarget = this.hasTargetAt(box.x, box.y, Colors.TARGET_BLUE);

      if(coveredTarget) {
        this.changeColor(Colors.TARGET_BLUE, -1)
      }

      this.tweens.add(Object.assign(basetween, {
        targets: box,
        onComplete: () => {
          const coveredTarget = this.hasTargetAt(box.x, box.y, Colors.TARGET_BLUE);
          if (coveredTarget) {
            this.changeColor(Colors.TARGET_BLUE, 1);
          }

          console.dir(this.targetsCoveredByColor)
        }
      }))

    }
    this.tweens.add(Object.assign(basetween, {
      targets: this.player,
      onStart: onstart,
      onComplete: () => {
        this.stopPlayerMovement();


      },
    }))
  }

  private stopPlayerMovement() {

    if (!this.player) {
      return;
    }
    const key = this.player.anims.currentAnim.key;

    if (!key.startsWith('idle-')) {

      this.player.anims.play(`idle-${key}`, true);
    }
  }

  private createPlayerAnims() {
    this.anims.create({
      key: 'idle-left',
      frames: [{ key: 'tiles', frame: 81 }],
      frameRate: 10,
      repeat: -1
    })

    this.anims.create({
      key: 'idle-right',
      frames: [{ key: 'tiles', frame: 78 }],
      frameRate: 10,
      repeat: -1
    })

    this.anims.create({
      key: 'idle-up',
      frames: [{ key: 'tiles', frame: 55 }],
      frameRate: 10,
      repeat: -1
    })

    this.anims.create({
      key: 'idle-down',
      frames: [{ key: 'tiles', frame: 52 }],
      frameRate: 10,
      repeat: -1
    })

    this.anims.create({
      key: 'left',
      frames: this.anims.generateFrameNames('tiles', { start: 81, end: 83 }),
      frameRate: 10,
      repeat: -1
    })

    this.anims.create({
      key: 'right',
      frames: this.anims.generateFrameNames('tiles', { start: 78, end: 80 }),
      frameRate: 10,
      repeat: -1
    })

    this.anims.create({
      key: 'up',
      frames: this.anims.generateFrameNames('tiles', { start: 55, end: 57 }),
      frameRate: 10,
      repeat: -1
    })


    this.anims.create({
      key: 'down',
      frames: this.anims.generateFrameNames('tiles', { start: 52, end: 54 }),
      frameRate: 10,
      repeat: -1
    })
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
