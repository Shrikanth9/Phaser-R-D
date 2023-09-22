import * as Phaser from "phaser"
import { PhaserGame } from "./preloader";
import { setBtnEvents } from "../utils/EventUtils";

import RexUIPlugin from 'phaser3-rex-plugins/templates/ui/ui-plugin.js';


export default class Home extends Phaser.Scene {

    rexUI: RexUIPlugin;

    private playBtn: Phaser.GameObjects.Image;
    private helpBtn: Phaser.GameObjects.Image;


    constructor() {
        super("home")
    }

    preload() {

    }

    create() {
        PhaserGame.scale.setGameSize(640, 512);

        this.add.image(320, 256, "bg");
        this.add.image(320, 200, "game_logo").setScale(0.5);


        this.playBtn = this.add.image(320, 400, "playBtn").setScale(0.1)
        setBtnEvents(this, this.playBtn, 0.09, "levelScreen", {})


        this.helpBtn = this.add.image(600, 30, "helpBtn").setScale(0.2);
        setBtnEvents(this, this.helpBtn, 0.18, "home", {})


        this.add.image(400, 300, "black_bg").setAlpha(0.8);
        this.add.image(300, 250, "instruction").setScale(0.5);

        var instContainer = this.add.container();

        var s1 = `[color=black][b][size=13]1. Use keyboard arrow keys to Control
   the movement of player.[/size][/b][/color]`;

        var s2 = `[color=black][b][size=13]2. To complete a level you need to 
   push all the boxes onto the diamonds.[/size][/b][/color]`

        var s3 = `[color=black][b][size=13]3. Each level gets harder as you 
   progress through the game.[/size][/b][/color]`

        var text1 = this.rexUI.add.BBCodeText(130, 100, s1);
        var text2 = this.rexUI.add.BBCodeText(130, 200, s2);
        var text3 = this.rexUI.add.BBCodeText(130, 300, s3);

        instContainer.add([text1, text2, text3]);

    }

}