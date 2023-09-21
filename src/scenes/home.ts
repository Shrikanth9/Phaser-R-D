import * as Phaser from "phaser"
import { PhaserGame } from "./preloader";
import { setBtnEvents } from "../utils/EventUtils";

import RexUIPlugin from 'phaser3-rex-plugins/templates/ui/ui-plugin.js';


export default class Home extends Phaser.Scene {

    rexUI : RexUIPlugin;

    private playBtn: Phaser.GameObjects.Image;
    private helpBtn: Phaser.GameObjects.Image;


    constructor() {
        super("home")
    }

    preload() {
        // this.load.scenePlugin({key : 'rexbbcodetextplugin', 
        // url : 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/dist/rexbbcodetextplugin.min.js', 
        // sceneKey : "rexplugin"});
    }

    create() {
        PhaserGame.scale.setGameSize(640, 512);

        this.add.image(320, 256, "bg");
        this.add.image(320, 200, "game_logo").setScale(0.5);


        this.playBtn = this.add.image(320, 400, "playBtn").setScale(0.1)
        setBtnEvents(this, this.playBtn, 0.09, "levelScreen", {})


        this.helpBtn = this.add.image(600, 30, "helpBtn").setScale(0.2);
        setBtnEvents(this, this.helpBtn, 0.18, "home", {})

        var config = {x : 100, y : 100}

        var s1 = "hello";
                var text = this.rexUI.add.BBCodeText(100, 30, s1);
                console.log(text.getWrappedText());
                console.log(text.getPlainText());
                console.log(text.getText(undefined, 1, 4));
        
                this.input.once('pointerdown', function () {
                    // Change size of image
                    text.addImage('key', {
                        key: 'key',
                        width: 64,
                    })
        
                    text.updateText()
                })

    }
}