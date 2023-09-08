import * as Phaser from 'phaser'

import Game from './game';


export default class Preloader extends Phaser.Scene {

    constructor() {
        super("preloader")
    }

    preload() {

    }

    create() {
        this.scene.start("Game")
    }
}

const config = {
    type: Phaser.AUTO,
    backgroundColor: '#125555',
    width: 800,
    height: 600,
    scale : {
        mode : Phaser.Scale.FIT,
        autoCenter : Phaser.Scale.CENTER_BOTH
    },
    scene: [Preloader, Game]
};

var game = new Phaser.Game(config);

export {game}