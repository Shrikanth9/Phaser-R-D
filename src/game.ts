import * as Phaser from 'phaser';
import { GameScene } from "./gameScene";
import { WelcomeScene } from './welcomeScene';
import { ScoreScene } from './scoreScene';


export default class Demo extends Phaser.Scene
{
    constructor ()
    {
        super('demo');
    }

    preload ()
    {
    }

    create ()
    {
    }
}

const config = {
    title: "Starfall",
    width: window.innerWidth,
    height: window.innerHeight,
    parent: "game",
    scene: [WelcomeScene, GameScene, ScoreScene],
    physics: {
      default: "arcade",
      arcade: {
        debug: false
      }
    },
    backgroundColor: "#000033"
};

const game = new Phaser.Game(config);
