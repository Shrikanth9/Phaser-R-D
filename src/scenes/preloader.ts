import * as Phaser from "phaser"
import Game from "./game"
import levelfinish from "./levelfinish";
import home from "./home";
import levelScreen from "./levelScreen";


export default class preloader extends Phaser.Scene {

  constructor() {
    super("preloader")
  }

  preload() {
    this.load.image("game_logo", "assets/logo.png");
    this.load.image("homeBtn", "assets/homeBtn.png");
    this.load.image("retryBtn", "assets/retry.png");
    this.load.image("nextBtn", "assets/nextbtn.png");
    this.load.image("undoBtn", "assets/undo.png");
    this.load.image("levelBtn", "assets/levelBtn.png")
    this.load.image("backBtn", "assets/back.png");
    this.load.image("helpBtn", "assets/help.png")
    this.load.image("homeBtn", "assets/homeBtn.png")
    this.load.image("bg", "assets/homescreen.png")
    this.load.image("playBtn", "assets/play.png")

    this.load.spritesheet('tiles', 'assets/sokoban_tilesheet.png', {
      frameWidth: 64,
      startFrame: 0
    });
  }

  create() {

    if(!localStorage.curLevel) {
      localStorage.curLevel = 1;
    }
    // this.scene.start('Game', { data: localStorage.curLevel });
    this.scene.start("home")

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
    scene: [preloader, home, levelScreen, Game, levelfinish]
  };

  
export const PhaserGame = new Phaser.Game(config);