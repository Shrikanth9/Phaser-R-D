import * as Phaser from 'phaser';
import {game} from "./preloader"

export default class Game extends Phaser.Scene
{
    constructor ()
    {
        super('Game');
    }

    private secondsText : Phaser.GameObjects.Text
    private colonTextContainer : Phaser.GameObjects.Container;
    private milisText : Phaser.GameObjects.Text

    preload ()
    {
        this.load.image('logo', 'assets/phaser3-logo.png');
        this.load.image('libs', 'assets/libs.png');
    }

    create ()
    {
        this.secondsText = this.add.text(200, 200, "00", {fontSize : game.scale.width / 6, fontStyle : "bold"})
        
        this.colonTextContainer = this.add.container();
        this.colonTextContainer.x = this.secondsText.x + 200;
        this.colonTextContainer.y = 130;

        
        this.colonTextContainer.add(this.add.text(0, 0, ".", { fontSize : game.scale.width / 6, fontFamily : "bold"}));
        this.colonTextContainer.add(this.add.text(0, 50, ".", { fontSize : game.scale.width / 6, fontFamily : "bold"}));
        
        this.milisText = this.add.text(this.colonTextContainer.x + 100, 200, "20", {fontSize : game.scale.width / 6, fontStyle : "bold"})
    }
}


