import * as Phaser from 'phaser';
import { setBtnEvents } from '../utils/EventUtils';

export default class Game extends Phaser.Scene
{

    constructor ()
    {
        super('game');
    }

    create (levelData : any)
    {
        let curLevel = levelData.curLevel;

        let bg = this.add.image(960, 540, "background");
        

        let backBtn = this.add.image(150, 100, "backBtn").setScale(0.6);

        this.add.text(1850, 100, `Level ${curLevel}`, {fontSize : "40px", fontStyle : "bold"}).setOrigin(1)
        setBtnEvents(this, backBtn, 0.5, "levelscreen", "")
    }
}
