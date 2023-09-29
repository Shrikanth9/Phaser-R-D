import * as Phaser from 'phaser';
import Game from "./game"

export default class Preloader extends Phaser.Scene
{
    constructor ()
    {
        super('preloader');
    }


    preload() {

    }

    create() {
        this.scene.start("game");
    }

}

const config = {
    type: Phaser.AUTO,
    backgroundColor: '#125555',
    width: 1920,
    height: 1080,
    scale : {
        mode : Phaser.Scale.FIT
    },
    physics : {
        default : 'arcade',
        arcade : {
            gravity : {y : 0}
        }
    },
    scene: [Preloader, Game]
};

const game = new Phaser.Game(config);
