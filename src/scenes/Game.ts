import * as Phaser from 'phaser';
import { setBtnEvents } from '../utils/EventUtils';

import * as levelConfig from "../constants/levelData"
import { IlevelData } from '../interfaces/levelInteface';
export default class Game extends Phaser.Scene {

    private stones: Phaser.Physics.Matter.Image[] = [];
    private boxDestroyed: number = 0;
    private gameState: string = "inProgress"

    private player: Phaser.Physics.Matter.Image;
    private ground: Phaser.Physics.Matter.Image

    private baseBox: Phaser.Physics.Matter.Image

    private gameFlag = false;

    private levelData: IlevelData;

    private restartBtn : Phaser.GameObjects.Image


    constructor() {
        super('game');
    }

    create(data: any) {

        this.stones = [];
        this.gameFlag = false;
        this.gameState = "inProgress"

        let curLevel = data.curLevel;

        this.levelData = levelConfig[`level${curLevel}`]

        this.boxDestroyed = 0;

        let bg = this.add.image(960, 382, "background");
        this.ground = this.matter.add.image(960, 1000, "ground", null, { isStatic: true }).setTint(0x694461)

        this.player = this.matter.add.image(this.levelData.player.positions.x, this.levelData.player.positions.y, "player")
        
        this.add.text(1850, 100, `Level ${curLevel}`, { fontSize: "40px", fontStyle: "bold" }).setOrigin(1)
        
        let backBtn = this.add.image(150, 100, "backBtn").setScale(0.6);
        setBtnEvents(this, backBtn, 0.5, "levelscreen", "");


        this.restartBtn = this.add.image(945, 77, "restartBtn").setScale(0.3);
        this.setRestartEvents()

        this.generateLevel();
    }


    update(): void {
        if (this.player.y > 850 && !this.gameFlag) {
            this.gameState = "fail"
            this.levelfinish(this.gameState);
            this.gameFlag = true;
            console.log(this.gameState)
        }
    }

    setRestartEvents() {

        this.restartBtn.setInteractive();
        
        this.restartBtn.on("pointerup", () => {
            this.restartBtn.setScale(0.3);
            this.scene.restart();
        })

        this.restartBtn.on("pointerdown", () => {
            this.restartBtn.setScale(0.25);
        })

        this.restartBtn.on("pointerout", () => {
            this.restartBtn.setScale(0.3);
        })
    }

    generateLevel() {

        for (let i = 0; i < this.levelData.grassBox.positions.length; ++i) {

               this.matter.add.image(this.levelData.grassBox.positions[i].x, this.levelData.grassBox.positions[i].y, "grassStone");
        }

        if (this.levelData.baseStone) {

            this.baseBox = this.matter.add.image(this.levelData.baseStone.positions.x, this.levelData.baseStone.positions.y, "staticGround")
        }

        for (let i = 0; i < this.levelData.gateStone.positions.length; ++i) {

            this.stones.push(this.matter.add.image(this.levelData.gateStone.positions[i].x, this.levelData.gateStone.positions[i].y, "gateStone"));
        }


        for (let i = 0; i < this.levelData.concrete.positions.length; ++i) {
            this.stones.push(this.matter.add.image(this.levelData.concrete.positions[i].x, this.levelData.concrete.positions[i].y, "concrete"))
        }




        this.input.on("pointerup", (mouse: any) => {

            for (let i = 0; i < this.stones.length; ++i) {

                if (this.stones[i].body) {
                    if (this.stones[i].getBounds().contains(mouse.position.x, mouse.position.y)) {
                        this.stones[i].destroy()
                        ++this.boxDestroyed;

                        if (this.boxDestroyed === this.levelData.totalStoneCount) {
                            if (this.gameState === "inProgress") {
                                this.gameState = "complete"
                                console.log(this.gameState)
                                this.gameFlag = true;
                                this.levelfinish(this.gameState)
                                ++localStorage.curLevel;
                            }
                        }
                    }
                }
            }

        })

    }


    levelfinish(status: string) {

        let textName = status === "complete" ? "completeText" : "failText"

        this.add.image(960, 540, textName).setDepth(5)
        let rays = this.add.image(960, 540, "rays").setScale(3);

        this.tweens.add({
            targets: rays,
            duration: 7000,
            angle: "+=360",
            repeat: -1,
            onRepeat: () => {
                rays.angle = 0
            }
        })
    }

}

console.log(Game.prototype)
