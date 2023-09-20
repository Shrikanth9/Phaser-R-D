import * as Phaser from "phaser"
import { PhaserGame } from "./preloader";
import { setBtnEvents } from "../utils/EventUtils";


export default class levelScreen extends Phaser.Scene {


    private levelBtns: Phaser.GameObjects.Image[] = [];
    private backBtn: Phaser.GameObjects.Image

    private levelCount = 8;

    constructor() {
        super("levelScreen")
    }

    create() {
        PhaserGame.scale.setGameSize(640, 512);


        this.add.image(320, 256, "bg");

        this.backBtn = this.add.image(320, 20, "backBtn").setScale(0.18);

        setBtnEvents(this, this.backBtn, 0.15, "home", {})

        for (let i = 0; i < this.levelCount; ++i) {

            var levelBtn = this.add.image(115 + (i % 4) * 120, 120 + (Math.floor(i / 4) * 120), `levelBtn`).setScale(0.5)
            var levelText = this.add.text(100 + (i % 4) * 120, 95 + (Math.floor(i / 4) * 120), `${i + 1}`, { fontSize: "50px", fontStyle: "bold" })

            this.levelBtns[i] = levelBtn;
            setBtnEvents(this, this.levelBtns[i], 0.45, "Game", {data : (i + 1)})

        }
    }

    setEvents() {

       
    }
}