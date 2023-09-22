import * as Phaser from "phaser"
import Game from "./game"
import levelfinish from "./levelfinish";
import Home from "./home";
import levelScreen from "./levelScreen";

// import BBCodeTextPlugin from '../Plugins/raw.githubusercontent.com_rexrainbow_phaser3-rex-notes_master_dist_rexbbcodetextplugin.min';

import RexUIPlugin from 'phaser3-rex-plugins/templates/ui/ui-plugin.js';


export default class preloader extends Phaser.Scene {
  rexUI: RexUIPlugin;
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
    this.load.image("black_bg", "assets/black_Bg.png")
    this.load.image("playBtn", "assets/play.png")
    this.load.image("instruction", "assets/instruction.png")

    this.load.spritesheet('tiles', 'assets/sokoban_tilesheet.png', {
      frameWidth: 64,
      startFrame: 0
    });
  }

  create() {
    

    if (!localStorage.curLevel) {
      localStorage.curLevel = 1;
    }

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
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [preloader, Home, levelScreen, Game, levelfinish],
  plugins: {
    scene: [{
      key: 'rexUI',
      plugin: RexUIPlugin,
      mapping: 'rexUI'
    },
      // ...
    ]
  },
};


export const PhaserGame = new Phaser.Game(config);