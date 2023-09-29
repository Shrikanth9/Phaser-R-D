import * as Phaser from "phaser"
import { setBtnEvents } from "../utils/EventUtils";

export default class LevelScreen extends Phaser.Scene {

    private levelCount = 8;
    private unlockedLevels = 1;
    private levelBtns : Phaser.GameObjects.Image[] = [];

    constructor() {
        super("levelscreen")
    }

    create() {
        var bg = this.add.image(960, 540, "background");

        var levelBtnname : string;


        for (let i = 0; i < this.levelCount; ++i) {

            levelBtnname = this.unlockedLevels > i ? "levelCompleteBlock" : "uncompleteblock"

            var levelBtn = this.add.image(400 + (i % 4) * 300, 300 + (Math.floor(i / 4) * 300), levelBtnname)
            this.add.text(425 + (i % 4) * 300, 320 + (Math.floor(i / 4) * 300), `${i + 1}`, { fontSize: "60px", fontStyle: "bold", color : "black"})

            this.levelBtns[i] = levelBtn;
            setBtnEvents(this, this.levelBtns[i], 0.9, "Game", { data: (i + 1) })

        }


    }
}