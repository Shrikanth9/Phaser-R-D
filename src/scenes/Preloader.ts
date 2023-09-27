import * as Phaser from "phaser"

import SwordAttackScene from "./SwordAttackScene"

export default class Preloader extends Phaser.Scene {

    constructor() {
        super("preloader")
    }

    preload() {
        this.load.atlas("knight", "assets/knight.png", "assets/knight.json")
    }

    create() {
        this.scene.start("sword-attack")
    }


}

const config = {
    type : Phaser.AUTO,
    width : 800,
    height : 800,
    physics : {
        default : "arcade",
        arcade : {
            gravity : {y : 0}
        }
    },
    scene : [Preloader, SwordAttackScene],
    scale : {
        mode : Phaser.Scale.FIT,
        autoCenter : Phaser.Scale.CENTER_BOTH,
    }
}

export const PhaserGame = new Phaser.Game(config)