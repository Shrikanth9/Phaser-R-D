import * as Phaser from "phaser"
import { setBtnEvents } from "../utils/EventUtils";

export default class LevelScreen extends Phaser.Scene {

    private levelCount = 12;
    private unlockedLevels = 1;
    private levelBtns: Phaser.GameObjects.Image[] = [];

    constructor() {
        super("levelscreen")
    }

    preload() {

    }

    create() {
        let bg = this.add.image(960, 540, "background");


        if (!localStorage.curLevel) {
            localStorage.curLevel = 1;
        }
        else {
            this.unlockedLevels = localStorage.curLevel;
        }

        let backBtn = this.add.image(900, 100, "backBtn").setScale(0.6);
        setBtnEvents(this, backBtn, 0.5, "home", "");

        let levelBtnname: string;
        let isCompleted: string


        for (let i = 0; i < this.levelCount; ++i) {

            levelBtnname = this.unlockedLevels > i ? "levelCompleteBlock" : "uncompleteblock"

            isCompleted = levelBtnname === "levelCompleteBlock" ? "right" : "wrong"

            let levelBtn = this.add.image(400 + (i % 4) * 300, 300 + (Math.floor(i / 4) * 300), levelBtnname)
            this.add.text(485 + (i % 4) * 300, 380 + (Math.floor(i / 4) * 300), `${i + 1}`, { fontSize: "60px", fontStyle: "bold", color: "black" }).setOrigin(1)

            this.add.image(levelBtn.x + levelBtn.width / 2, levelBtn.y + levelBtn.height / 2, isCompleted)

            this.levelBtns[i] = levelBtn;

            if (levelBtnname === "levelCompleteBlock") {

                setBtnEvents(this, this.levelBtns[i], 0.9, "game", { curLevel: (i + 1) })

            }
        }


    }
}