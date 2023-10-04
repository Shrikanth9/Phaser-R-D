import * as Phaser from "phaser"
import { setBtnEvents } from "../utils/EventUtils";


export default class Home extends Phaser.Scene {

    private playBtn : Phaser.GameObjects.Image

    constructor() {
        super("home")
    }

    create() {
        let bg = this.add.image(960, 540, "background");

        this.add.image(940, 440, "gametitle").setScale(1.4)

        this.playBtn = this.add.image(925, 884, "playBtn").setScale(0.4);

        setBtnEvents(this, this.playBtn, 0.35, "levelscreen", {})

    }
}