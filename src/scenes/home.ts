import * as Phaser from "phaser"


export default class Home extends Phaser.Scene {

    private playBtn : Phaser.GameObjects.Image;

    constructor() {
        super("home")
    }

    create() {
        this.add.image(320, 256, "bg");

        this.playBtn = this.add.image(320, 400, "playBtn").setScale(0.1)

        if(!localStorage.curLevel) {
            localStorage.curLevel = 1;
          }

        this.playEvents();
    }


    playEvents() {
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
    }
}