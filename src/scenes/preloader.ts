import * as Phaser from "phaser"
import Game from "./game"
import levelfinish from "./levelfinish";


export default class preloader extends Phaser.Scene {

  constructor() {
    super("preloader")
  }

  preload() {
    this.load.image("retryBtn", "assets/retry.png");
    this.load.image("nextBtn", "assets/nextbtn.png");
    this.load.image("undoBtn", "assets/undo.png");

    this.load.spritesheet('tiles', 'assets/sokoban_tilesheet.png', {
      frameWidth: 64,
      startFrame: 0
    });
  }

  create() {

    if(!localStorage.curLevel) {
      localStorage.curLevel = 1;
    }
    this.scene.start('Game', { data: localStorage.curLevel });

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
    scale : {
      mode : Phaser.Scale.FIT,
      autoCenter : Phaser.Scale.CENTER_BOTH
    },
    scene: [preloader, Game, levelfinish]
  };

  
export const PhaserGame = new Phaser.Game(config);