import * as Phaser from 'phaser';
import * as Colors from '../constants/colors'
import { boxToTileColor, tileToBoxColor } from '../utils/Colorutils';
import * as data from "../utils/levelUtils"
import { PhaserGame } from './preloader';
import ILevelState from '../interfaces/levelstate';
import MoveLeftCommand from '../commands/moveleft';
import MoveRightCommand from '../commands/moveright';
import MoveUpCommand from '../commands/moveup';
import MoveDownCommand from '../commands/movedown';
import BaseMoveCommand from '../commands/basemove';
import { setBtnEvents } from '../utils/EventUtils';

export default class Game extends Phaser.Scene implements ILevelState {

  private player: Phaser.GameObjects.Sprite;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private layer: Phaser.Tilemaps.TilemapLayer

  private moves: BaseMoveCommand[] = [];


  private targetsCoveredByColor: { [key: number]: number } = {}

  private boxesByColor: { [key: number]: Phaser.GameObjects.Sprite[] } = {};

  private movesCount = 0;
  private movesCountLabel: Phaser.GameObjects.Text
  private levelsCountLabel: Phaser.GameObjects.Text

  private curLevel: number

  private undoBtn: Phaser.GameObjects.Image
  private retryBtn: Phaser.GameObjects.Image
  private backBtn: Phaser.GameObjects.Image


  constructor() {
    super('Game');
  }

  init() {
    this.movesCount = 0;
  }

  preload() {

    this.cursors = this.input.keyboard.createCursorKeys()
  }

  create(leveldata: any) {
    this.curLevel = leveldata.data;

    this.moves = [];

    
    this.undoBtn = this.add.image(80, 20, "undoBtn").setScale(0.06);
    this.undoEvents();
    
    this.backBtn = this.add.image(130, 20, "backBtn").setScale(0.18);
    setBtnEvents(this, this.backBtn, 0.15, "levelScreen", {})
    
    

    this.retryBtn = this.add.image(30, 20, "retryBtn").setScale(0.03);
    setBtnEvents(this, this.retryBtn, 0.027, "Game", { data: this.curLevel })

    var level = data[`level${this.curLevel}`];

    // Sets the canvas size according to the levelData (2D array) dimensions.
    PhaserGame.scale.setGameSize(level[0].length * 64, level.length * 64);

    const map = this.make.tilemap({ data: level, tileWidth: 64, tileHeight: 64 })
    map.addTilesetImage('tiles');

    this.layer = map.createLayer(0, 'tiles');
    this.player = this.layer.createFromTiles(52, 0, { key: 'tiles', frame: 52 }).pop();
    this.player.setOrigin(0);

    this.extractBoxes(this.layer);

    if (!this.anims.exists('idle-left'))
      this.createPlayerAnims();

    // MovesCount label.
    let movesCountLabelXpos = (level[0].length * 64) - 10;
    this.movesCountLabel = this.add.text(movesCountLabelXpos, 20, `Moves : ${this.movesCount}`)
    this.movesCountLabel.setOrigin(1);

    // LevelsCount label.
    let levelsCountLabelXpos = (level[0].length / 1.8 * 64);
    this.levelsCountLabel = this.add.text(levelsCountLabelXpos, 20, `Level : ${this.curLevel}`)
    this.levelsCountLabel.setOrigin(1);

  }

  undoEvents() {

    // Undo btn listeners
    this.undoBtn.setInteractive();

    this.undoBtn.on("pointerdown", () => {
      if (this.moves.length) {
        this.undoBtn.setScale(0.05);
      }
    })

    this.undoBtn.on('pointerup', () => {
      this.undoBtn.setScale(0.06);
      const command = this.moves.pop()
      if (command) {
        command.undo()
      }

      else {
        this.player.anims.play("idle", true)
      }

    })

    this.undoBtn.on('pointerout', () => {
      this.undoBtn.setScale(0.06)
    })
  }

  update() {
    if (!this.cursors || !this.player) {
      return
    }

    // Below values will only be true when user presses the key. (It avoids continuous event fire)   
    const justLeft = Phaser.Input.Keyboard.JustDown(this.cursors.left);
    const justRight = Phaser.Input.Keyboard.JustDown(this.cursors.right);
    const justUp = Phaser.Input.Keyboard.JustDown(this.cursors.up);
    const justDown = Phaser.Input.Keyboard.JustDown(this.cursors.down);


    if (justLeft) {
      const command = new MoveLeftCommand(this, this.player, this)
      if (command.execute()) {
        this.moves.push(command);
      }
    }

    else if (justRight) {
      const command = new MoveRightCommand(this, this.player, this)
      if (command.execute()) {
        this.moves.push(command);
      }

    }

    else if (justUp) {
      const command = new MoveUpCommand(this, this.player, this)
      if (command.execute()) {
        this.moves.push(command);
      }
    }

    else if (justDown) {
      const command = new MoveDownCommand(this, this.player, this)
      if (command.execute()) {
        this.moves.push(command);
      }
    }
  }

  // Searches and returns box (if any) at the given position.
  getBoxAt(x: number, y: number) {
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

  // Checks for the wall at the given position.
  hasWallAt(x: number, y: number) {
    if (!this.layer) {
      return false;
    }

    const tile = this.layer.getTileAtWorldXY(x, y);

    if (!tile) {
      return false
    }

    return tile.index === 100
  }

  // Checks for the diamond at the given position.
  hasTargetAt(x: number, y: number, tileIndex: number) {
    if (!this.layer) {
      return false;
    }

    const tile = this.layer.getTileAtWorldXY(x, y);

    if (!tile) {
      return false;
    }

    return tile.index === tileIndex
  }

  updateMoveCount(change: number) {

    this.movesCount += change;

    if (!this.movesCountLabel) {
      return;
    }

    this.movesCountLabel.text = `Moves : ${this.movesCount}`
  }

  changeColorCount(color: number, change: number) {
    if (!(color in this.targetsCoveredByColor)) {
      this.targetsCoveredByColor[color] = 0;
    }

    this.targetsCoveredByColor[color] += change;
    console.log(this.targetsCoveredByColor);
  }

  // Stores all the boxes in an array.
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

  // Checks if all the diamonds are overlapped by boxes (i.e Level is Completed)
  allTargetsCovered() {
    const targetcolors = Object.keys(this.targetsCoveredByColor);

    for (let i = 0; i < targetcolors.length; ++i) {
      const targetColor = parseInt(targetcolors[i]);
      const boxColor = tileToBoxColor(targetColor);

      const numBoxes = this.boxesByColor[boxColor].length;
      if (numBoxes === 0) {
        continue
      }

      const numCovered = this.targetsCoveredByColor[targetColor];

      if (numCovered >= numBoxes) {
        this.scene.start("levelfinish", { moves: this.movesCount, curLevel: this.curLevel, levelCount: Object.keys(data).length })
      }

    }
  }

  // Creates Idle and Frame by Frame walking animations for the player.
  private createPlayerAnims() {

    this.anims.create({
      key: 'idle',
      frames: [{ key: 'tiles', frame: 52 }],
      frameRate: 10,
      repeat: 1
    })

    this.anims.create({
      key: 'idle-left',
      frames: [{ key: 'tiles', frame: 81 }],
      frameRate: 10,
      repeat: 1
    })

    this.anims.create({
      key: 'idle-right',
      frames: [{ key: 'tiles', frame: 78 }],
      frameRate: 10,
      repeat: 1
    })

    this.anims.create({
      key: 'idle-up',
      frames: [{ key: 'tiles', frame: 55 }],
      frameRate: 10,
      repeat: 1
    })

    this.anims.create({
      key: 'idle-down',
      frames: [{ key: 'tiles', frame: 52 }],
      frameRate: 10,
      repeat: 1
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
