import * as Phaser from "phaser"
import { PhaserGame } from "./preloader";


export default class Home extends Phaser.Scene {

    private playBtn : Phaser.GameObjects.Image;
    private helpBtn : Phaser.GameObjects.Image;


    constructor() {
        super("home")
    }

    create() {
        PhaserGame.scale.setGameSize(640, 512);
        this.add.image(320, 256, "bg");
        this.add.image(320, 200, "game_logo").setScale(0.5);
        this.helpBtn = this.add.image(600, 30, "helpBtn").setScale(0.2);


        this.playBtn = this.add.image(320, 400, "playBtn").setScale(0.1)

        this.setEvents();
    }


    setEvents() {

        // Play Btn listeners.
        this.playBtn.setInteractive();

        this.playBtn.on("pointerdown", () => {
            this.playBtn.setScale(0.09);
        })


        this.playBtn.on('pointerup', () => {
            this.playBtn.setScale(0.1);
            this.scene.start("levelScreen")
            // this.scene.start("Game", {data : localStorage.curLevel})
        })

        this.playBtn.on('pointerout', () => {
            this.playBtn.setScale(0.1)
        })

         // Settings Btn listeners.
         this.helpBtn.setInteractive();

         this.helpBtn.on("pointerdown", () => {
             this.helpBtn.setScale(0.18);
         })
 
 
         this.helpBtn.on('pointerup', () => {
             this.helpBtn.setScale(0.2);
             


         })
 
         this.helpBtn.on('pointerout', () => {
             this.helpBtn.setScale(0.2)
         })


    }
}