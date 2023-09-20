import * as Phaser from "phaser"
import { PhaserGame } from "./preloader";


export default class levelScreen extends Phaser.Scene {


    private levelBtns : Phaser.GameObjects.Image[] = [];
    private bg : Phaser.GameObjects.Image
    private sceneFlag = false;

    constructor() {
        super("levelScreen")
    }

    create() {
    PhaserGame.scale.setGameSize(640, 512);

        
        this.bg = this.add.image(320, 256, "bg");

        for(let i=0; i<8; ++i) {
            
            var levelBtn = this.add.image(105 + (i % 4) * 120, 120 + (Math.floor(i / 4) * 120), `levelBtn`).setScale(0.5)
            var levelText = this.add.text(90 + (i % 4) * 120, 95 + (Math.floor(i / 4) * 120), `${i + 1}`, {fontSize : "50px", fontStyle : "bold"})
            
            this.levelBtns[i] = levelBtn;
            
        }

        this.setEvents();
        
    }

    setEvents() {

        for(let i=0; i<8; ++i) {            

            this.levelBtns[i].setInteractive();

            this.levelBtns[i].on("pointerup", () => {
                this.levelBtns[i].setScale(0.5);
                
            })
            
            this.levelBtns[i].on("pointerdown", () => {
                this.levelBtns[i].setScale(0.45)
                this.scene.start("Game", {data : (i + 1)})
            })

            this.levelBtns[i].on("pointerout", () => {
                this.levelBtns[i].setScale(0.5)
            })
        }  
    }
}