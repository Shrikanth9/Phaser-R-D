import * as Phaser from "phaser"
import Game from "./game"
import levelfinish from "./levelfinish";
import * as data from "../utils/levelUtils"


export default class preloader extends Phaser.Scene {


  defaultLevelData = {data : 1}

    constructor() {
        super("preloader")
    }

    preload() {
    }

    create(levelData : object) {
      if(Object.keys(levelData).length) {

        this.scene.start('Game', levelData);
      }
      else {
        this.scene.start('Game', this.defaultLevelData);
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
    scene: [preloader, Game, levelfinish]
  };
  
export const preload = new Phaser.Game(config);