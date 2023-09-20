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

export default class Game extends Phaser.Scene implements ILevelState {

  private player: Phaser.GameObjects.Sprite;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private layer: Phaser.Tilemaps.TilemapLayer

  private moves: BaseMoveCommand[] = [];


  private targetsCoveredByColor: { [key: number]: number } = {}

  private boxesByColor: { [key: number]: Phaser.GameObjects.Sprite[] } = {};

  private movesCount = 0;
  private movesCountLabel: Phaser.GameObjects.Text
  private levelsCountLabel : Phaser.GameObjects.Text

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

    // this.add.image(400, 300, "bg")

    this.moves = [];


    this.retryBtn = this.add.image(30, 20, "retryBtn").setScale(0.03);

    this.undoBtn = this.add.image(80, 20, "undoBtn").setScale(0.06);

    this.backBtn = this.add.image(130, 20, "backBtn").setScale(0.18);

    this.setBtnEvents();


    this.curLevel = leveldata.data;

    var level = data[`level${this.curLevel}`];
    PhaserGame.scale.setGameSize(level[0].length * 64, level.length * 64);





    const map = this.make.tilemap({ data: level, tileWidth: 64, tileHeight: 64 })

    const tiles = map.addTilesetImage('tiles');

    this.layer = map.createLayer(0, 'tiles');

    this.player = this.layer.createFromTiles(52, 0, { key: 'tiles', frame: 52 }).pop();

    this.player.setOrigin(0);

    this.extractBoxes(this.layer);

    if (!this.anims.exists('idle-left'))
      this.createPlayerAnims();

    let movesCountLabelXpos = (level[0].length * 64) - 10;
    let levelsCountLabelXpos = (level[0].length/1.8 * 64);

    this.movesCountLabel = this.add.text(movesCountLabelXpos, 20, `Moves : ${this.movesCount}`)

    this.levelsCountLabel = this.add.text(levelsCountLabelXpos, 20, `Level : ${this.curLevel}`)

    this.movesCountLabel.setOrigin(1);
    this.levelsCountLabel.setOrigin(1);
  }

  setBtnEvents() {


    // retry btn listeners
    this.retryBtn.setInteractive();

    this.retryBtn.on("pointerdown", () => {
      this.retryBtn.setScale(0.027);
      console.log("Pointer down ");
      
    })

    this.retryBtn.on('pointerup', () => {
      this.retryBtn.setScale(0.03);
      this.scene.start('Game', { data: this.curLevel })
      console.log("Pointer up ");
    })

    this.retryBtn.on('pointerout', () => {
      this.retryBtn.setScale(0.03)
    })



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

    })

    this.undoBtn.on('pointerout', () => {
      this.undoBtn.setScale(0.06)
    })


    // Back btn listeners

    this.backBtn.setInteractive();

    this.backBtn.on("pointerdown", () => {
        this.backBtn.setScale(0.15)
    })

    this.backBtn.on('pointerup', () => {
      this.backBtn.setScale(0.18);
      this.scene.start("levelScreen");
      console.log("Pointer up ");
    })

    this.backBtn.on('pointerout', () => {
      this.backBtn.setScale(0.18)
    })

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
