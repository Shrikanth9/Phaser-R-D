import * as Phaser from 'phaser';

import * as Colors from '../constants/colors'
import { direction } from '../constants/direction';
import { boxToTileColor, tileToBoxColor } from '../utils/Colorutils';
import { offsetfordirection } from '../utils/Tileutils';

import levelfinish from './levelfinish';

export default class Game extends Phaser.Scene {

  private player: Phaser.GameObjects.Sprite;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private layer: Phaser.Tilemaps.TilemapLayer


  private targetsCoveredByColor: { [key: number]: number } = {}

  private boxesByColor: { [key: number]: Phaser.GameObjects.Sprite[] } = {};

  private movesCount = 0;
  private movesCountLabel : Phaser.GameObjects.Text

  constructor() {
    super('demo');
  }

  init() {
    this.movesCount = 0;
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
      [0, 0, 100, 100, 100, 0, 0, 0, 0, 0],
      [0, 0, 100, 64, 100, 0, 0, 0, 0, 0],
      [0, 0, 100, 0, 100, 100, 100, 100, 0, 0],
      [100, 100, 100, 9, 0, 9, 64, 100, 0, 0],
      [100, 64, 0, 9, 52, 100, 100, 100, 0, 0],
      [100, 100, 100, 100, 9, 100, 0, 0, 0, 0],
      [0, 0, 0, 100, 64, 100, 0, 0, 0, 0],
      [0, 0, 0, 100, 100, 100, 0, 0, 0, 0]];

    const map = this.make.tilemap({ data: level, tileWidth: 64, tileHeight: 64 })

    const tiles = map.addTilesetImage('tiles');
    this.layer = map.createLayer(0, 'tiles', 0, 0);

    this.player = this.layer.createFromTiles(52, 0, { key: 'tiles', frame: 52 }).pop();

    this.player.setOrigin(0);

    this.extractBoxes(this.layer);

    this.createPlayerAnims();

    this.movesCountLabel = this.add.text(540, 10, `Moves : ${this.movesCount}`)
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

      const basetween = {
        x: '-=64',
        duration: 500
      }

      this.tweenMove(direction.LEFT, basetween, () => {
        this.player.anims.play('left', true);
      },)
    }

    else if (justRight) {
      const basetween = {
        x: '+=64',
        duration: 500
      }

      this.tweenMove(direction.RIGHT, basetween, () => {
        this.player.anims.play('right', true);
      },)

    }

    else if (justUp) {

      const basetween = {
        y: '-=64',
        duration: 500
      }

      this.tweenMove(direction.UP, basetween, () => {
        this.player.anims.play('up', true);
      },)
    }

    else if (justDown) {
      const basetween = {
        y: '+=64',
        duration: 500
      }

      this.tweenMove(direction.DOWN, basetween, () => {
        this.player.anims.play('down', true);
      },)
    }
  }

  private getBoxAt(x: number, y: number) {

    const keys = Object.keys(this.boxesByColor);

    for (let i = 0; i < keys.length; ++i) {

      const color = keys[i];

      const box: Phaser.GameObjects.Sprite = this.boxesByColor[color].find((box: Phaser.GameObjects.Sprite) => {
        const rect = box.getBounds();
        return rect.contains(x, y);

      })

      if (!box) {
        continue
      }
      return { box, color: parseInt(color) };
    }
    return undefined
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

  private updateMoveCount(movesCount : number) {

    if(!this.movesCountLabel) {
      return;
    }
    this.movesCountLabel.text = `Moves : ${movesCount}`
  }

  private changeColor(color: number, change: number) {
    if (!(color in this.targetsCoveredByColor)) {
      this.targetsCoveredByColor[color] = 0;
    }

    this.targetsCoveredByColor[color] += change;
  }

  private extractBoxes(layer: Phaser.Tilemaps.TilemapLayer) {

    const boxColors = [
      Colors.ORANGE_BOX,
      Colors.RED_BOX,
      Colors.BLUE_BOX,
      Colors.GREEN_BOX,
      Colors.GRAY_BOX
    ]

    boxColors.forEach(color => {

      this.boxesByColor[color] = this.layer.createFromTiles(color, 0, { key: 'tiles', frame: color }).map(box => box.setOrigin(0));

      const targetColor = boxToTileColor(color);
      this.targetsCoveredByColor[targetColor] = 0;
    })
  }

  private tweenMove(dir: direction, basetween: any, onstart: () => void) {

    if (this.tweens.isTweening(this.player)) {
      return;
    }

    const offset = offsetfordirection(dir);

    const x = this.player.x + offset.x;
    const y = this.player.y + offset.y;

    const hasWall = this.hasWallAt(x, y);

    if (hasWall) {

      return;
    }

    const boxData = this.getBoxAt(x, y);
    if (boxData) {

      const nextOffset = offsetfordirection(dir, 32);

      const nx = x + nextOffset.x;
      const ny = y + nextOffset.y;

      if (this.hasWallAt(nx, ny)) {
        return;
      }

      const nextBoxData = this.getBoxAt(nx, ny);

      if (nextBoxData) {
        return;
      }
      const tilecolor = boxToTileColor(boxData.color)
      const coveredTarget = this.hasTargetAt(boxData.box.x, boxData.box.y, tilecolor);

      if (coveredTarget) {
        this.changeColor(tilecolor, -1)
      }

      this.tweens.add(Object.assign(basetween, {
        targets: boxData.box,
        onComplete: () => {
          const coveredTarget = this.hasTargetAt(boxData.box.x, boxData.box.y, tilecolor);
          if (coveredTarget) {
            this.changeColor(tilecolor, 1);
          }
        }
      }))

    }
    this.tweens.add(Object.assign(basetween, {
      targets: this.player,
      onStart: onstart,
      onComplete: () => {
          this.handlePlayerStopped();
      },
    }))
  }

  private handlePlayerStopped() {
    this.stopPlayerMovement();
    ++this.movesCount;

    this.updateMoveCount(this.movesCount);

    const levelfinished = this.allTargetsCovered() 
     
     if(levelfinished) {
      this.scene.start('levelfinish', {moves : this.movesCount})
     }
  }

  private allTargetsCovered() {


    const targetcolors = Object.keys(this.targetsCoveredByColor);

    for (let i = 0; i < targetcolors.length; ++i) {

      const targetColor = parseInt(targetcolors[i]);
      const boxColor = tileToBoxColor(targetColor);

      const numBoxes = this.boxesByColor[boxColor].length;


      if (numBoxes === 0) {
        continue
      }


      const numCovered = this.targetsCoveredByColor[targetColor];

      if (numCovered < numBoxes) {
        return false
      }

      return true;

    }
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
  scene: [Game, levelfinish]
};

const game = new Phaser.Game(config);
