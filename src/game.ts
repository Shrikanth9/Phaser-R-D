import * as Phaser from 'phaser';


export default class Game extends Phaser.Scene {

  private player: Phaser.GameObjects.Sprite;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super('demo');
  }

  preload() {
    this.load.spritesheet('tiles', 'assets/sokoban_tilesheet.png', {
      frameWidth: 64,
      startFrame: 0
    });

    this.cursors = this.input.keyboard.createCursorKeys();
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
    const layer = map.createLayer(0, 'tiles', 0, 0);

    this.player = this.add.sprite(400, 300, 'tiles', 54);

    this.anims.create({
      key: 'idle-left',
      frames: [{key : 'tiles', frame : 81}],
      frameRate: 10,
      repeat: -1
    })

    this.anims.create({
      key: 'idle-right',
      frames: [{key : 'tiles', frame : 78}],
      frameRate: 10,
      repeat: -1
    })

    this.anims.create({
      key: 'idle-up',
      frames: [{key : 'tiles', frame : 55}],
      frameRate: 10,
      repeat: -1
    })

    this.anims.create({
      key: 'idle-down',
      frames: [{key : 'tiles', frame : 52}],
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

  update() {
    if (!this.cursors) {
      return
    }

    if (this.cursors.left.isDown) {
        this.player.anims.play('left', true)
    }

    else if(this.cursors.right.isDown) {
      this.player.anims.play('right', true);
    }

    else if(this.cursors.up.isDown) {
      this.player.anims.play('up', true);
    }

    else if(this.cursors.down.isDown){
      this.player.anims.play('down', true);
    }

    else if(this.player.anims.currentAnim){
        const key = this.player.anims.currentAnim.key;

        if(!key.startsWith('idle-')) {

          this.player.anims.play(`idle-${key}`, true);
        }

    }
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
