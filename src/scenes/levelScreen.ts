import * as Phaser from "phaser"
import { PhaserGame } from "./preloader";


export default class levelScreen extends Phaser.Scene {


    private levelBtns: Phaser.GameObjects.Image[] = [];
    private bg: Phaser.GameObjects.Image
    private sceneFlag = false;
    private homeBtn : Phaser.GameObjects.Image

    constructor() {
        super("levelScreen")
    }

    create() {
        PhaserGame.scale.setGameSize(640, 512);


        this.bg = this.add.image(320, 256, "bg");

        this.homeBtn = this.add.image(320, 20, "backBtn").setScale(0.18);

        this.homeBtn.setInteractive();

        this.homeBtn.on("pointerdown", () => {
            this.homeBtn.setScale(0.15)
        })

        this.homeBtn.on('pointerup', () => {
            this.homeBtn.setScale(0.18);
            this.scene.start("home");
            console.log("Pointer up ");
        })

        this.homeBtn.on('pointerout', () => {
            this.homeBtn.setScale(0.18)
        })

        for (let i = 0; i < 8; ++i) {

            var levelBtn = this.add.image(105 + (i % 4) * 120, 120 + (Math.floor(i / 4) * 120), `levelBtn`).setScale(0.5)
            var levelText = this.add.text(90 + (i % 4) * 120, 95 + (Math.floor(i / 4) * 120), `${i + 1}`, { fontSize: "50px", fontStyle: "bold" })

            this.levelBtns[i] = levelBtn;

        }

        this.setEvents();

    }

    setEvents() {

        for (let i = 0; i < 8; ++i) {

            this.levelBtns[i].setInteractive();

            this.levelBtns[i].on("pointerup", () => {
                this.levelBtns[i].setScale(0.5);
                this.scene.start("Game", { data: (i + 1) })

            })

            this.levelBtns[i].on("pointerdown", () => {
                this.levelBtns[i].setScale(0.45)
            })

            this.levelBtns[i].on("pointerout", () => {
                this.levelBtns[i].setScale(0.5)
            })
        }
    }
}