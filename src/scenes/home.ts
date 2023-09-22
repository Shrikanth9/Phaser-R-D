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

    create() {
        // Sets the canvas size.
        PhaserGame.scale.setGameSize(640, 512);

        this.add.image(320, 256, "bg");
        this.add.image(320, 200, "game_logo").setScale(0.5);


        this.playBtn = this.add.image(320, 400, "playBtn").setScale(0.1)
        setBtnEvents(this, this.playBtn, 0.09, "levelScreen", {})


        this.helpBtn = this.add.image(600, 30, "helpBtn").setScale(0.2);


        this.helpEvents();

    }

    // Help button events.
    helpEvents() {

        this.helpBtn.setInteractive();

        this.helpBtn.on("pointerdown", () => {
            this.helpBtn.setScale(0.18)
        })

        this.helpBtn.on("pointerup", () => {
            this.helpBtn.setScale(0.2)
            this.showInstruction();
        })

        this.helpBtn.on("pointerout", () => {
            this.helpBtn.setScale(0.2)
            
        })
    }

    // Show Instruction page.
    showInstruction() {
        let instContainer = this.add.container();

        let black_bg = this.add.image(400, 300, "black_bg").setAlpha(0.8);
        let instPage = this.add.image(300, 250, "instruction").setScale(0.5);


        let s1 = `[color=black][b][size=13]1. Use keyboard arrow keys to Control
   the movement of player.[/size][/b][/color]`;

        let s2 = `[color=black][b][size=13]2. To complete a level you need to 
   push all the boxes onto the diamonds.[/size][/b][/color]`

        let s3 = `[color=black][b][size=13]3. Each level gets harder as you 
   progress through the game.[/size][/b][/color]`

        let text1 = this.rexUI.add.BBCodeText(130, 100, s1).setAlpha(0);
        let text2 = this.rexUI.add.BBCodeText(130, 200, s2).setAlpha(0);
        let text3 = this.rexUI.add.BBCodeText(130, 300, s3).setAlpha(0);

        instContainer.add([black_bg, instPage, text1, text2, text3])

        // Tweening the texts.
        this.tweens.add({
            targets: text1,
            alpha: 1,
            duration: 1000,
            onComplete: () => {
                this.tweens.add({
                    targets: text2,
                    alpha: 1,
                    duration: 1000,
                    onComplete: () => {
                        this.tweens.add({
                            targets: text3,
                            alpha: 1,
                            duration: 1000,
                        })
                    }
                })
            }
        })

        black_bg.setInteractive();

        // Event to close the Instruction page.
        black_bg.on("pointerdown", () => {
            this.tweens.add({
                targets: instContainer,
                alpha: 0,
                duration: 500
            })
        })

    }
}
