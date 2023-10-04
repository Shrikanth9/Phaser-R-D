import * as Phaser from 'phaser';
import Game from "./Game"
import LevelScreen from './LevelScreen';
import Home from './Home';

export default class Preloader extends Phaser.Scene
{
    constructor ()
    {
        super('preloader');
    }


    preload() {
        this.load.image("player", "assets/character.png");
        this.load.image("background", "assets/background.png");
        this.load.image("playBtn", "assets/playBtn.png");
        this.load.image("helpBtn", "assets/helpBtn.png");
        this.load.image("restartBtn", "assets/restartBtn.png");
        this.load.image("backBtn", "assets/backArrow.png");
        this.load.image("completeText", "assets/completeText.png");
        this.load.image("failText", "assets/failText.png");
        this.load.image("gametitle", "assets/gameTitle.png");
        this.load.image("levelCompleteBlock", "assets/levelCompletedBlock.png");
        this.load.image("uncompleteblock", "assets/uncompletedBlock.png")
        this.load.image("pinkBg", "assets/pinkBG.png")
        this.load.image("whiteBg", "assets/whiteBG.png")
        this.load.image("pinkLine", "assets/pinkBG.png")
        this.load.image("pinkLineCross", "assets/pinkLineCross.png")
        this.load.image("staticGround", "assets/staticGround.png")
        this.load.image("gateStone", "assets/stone1.png")
        this.load.image("grassStone", "assets/grassStone.png");
        this.load.image("concrete", "assets/concreteStone.png")
        this.load.image("tyre", "assets/tyre.png")
        this.load.image("wrong", "assets/wrong.png")
        this.load.image("right", "assets/right.png")
        this.load.image("ground", "assets/ground.png")
        this.load.image("rays", "assets/rays.png")
    }

    create() {
        this.scene.start("home");
    }

}

const config = {
    type: Phaser.AUTO,
    backgroundColor: '#125555',
    width: 1920,
    height: 1080,
    scale : {
        mode : Phaser.Scale.FIT,
        autoCenter : Phaser.Scale.CENTER_BOTH
    },
    physics : {
        default : 'matter',
        matter : {
            debug : false
        }
    },
    scene: [Preloader, Home, LevelScreen, Game]
};

export const phaserGame = new Phaser.Game(config);
