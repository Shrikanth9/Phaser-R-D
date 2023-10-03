import * as Phaser from 'phaser';
import { setBtnEvents } from '../utils/EventUtils';

import * as data from "../constants/levelData"

export default class Game extends Phaser.Scene {

    private stones: Phaser.Physics.Matter.Image[] = [];
    private boxDestroyed: number = 0;
    private gameState: string = "inProgress"

    private player: Phaser.Physics.Matter.Image;
    private ground: Phaser.Physics.Matter.Image

    private baseBox: Phaser.Physics.Matter.Image

    private gameFlag = false;


    constructor() {
        super('game');
    }

    create(levelData: any) {

        this.stones = [];
        this.gameFlag = false;
        let curLevel = levelData.curLevel;

        this.boxDestroyed = 0;

        let bg = this.add.image(960, 382, "background");
        this.ground = this.matter.add.image(960, 1000, "ground", null, { isStatic: true }).setTint(0x694461)

        this.player = this.matter.add.image(data.level1.player.positions.x, data.level1.player.positions.y, "player")
        let backBtn = this.add.image(150, 100, "backBtn").setScale(0.6);

        this.add.text(1850, 100, `Level ${curLevel}`, { fontSize: "40px", fontStyle: "bold" }).setOrigin(1)
        setBtnEvents(this, backBtn, 0.5, "levelscreen", "");

        this.generateLevel();
    }


    update(): void {
        if (this.player.y > this.baseBox.y && !this.gameFlag) {
            this.gameState = "fail"
            this.levelfinish(this.gameState);
            this.gameFlag = true;
            console.log(this.gameState)
            console.log(this.player.y, this.baseBox.y)
        }
    }

    generateLevel() {


        let grassStone = this.matter.add.image(data.level1.grassStone.positions.x, data.level1.grassStone.positions.y, "grassStone")


        for (let i = 0; i < data.level1.gateStoneCount; ++i) {

            this.stones.push(this.matter.add.image(data.level1.gateStone.positions[i].x, data.level1.gateStone.positions[i].y, "gateStone"));
        }


        for(let i=0; i<data.level1.concreteCount; ++i) {
            this.stones.push(this.matter.add.image(data.level1.concrete.positions[i].x, data.level1.concrete.positions[i].y, "concrete"))
        }

        this.baseBox = this.matter.add.image(data.level1.baseStone.positions.x, data.level1.baseStone.positions.y, "staticGround")


        this.input.on("pointerup", (mouse: any) => {

            for (let i = 0; i < this.stones.length; ++i) {

                if (this.stones[i].body) {
                    if (this.stones[i].getBounds().contains(mouse.position.x, mouse.position.y)) {
                        this.stones[i].destroy()
                        ++this.boxDestroyed;

                        if (this.boxDestroyed === 4) {
                            this.time.addEvent({
                                delay: 3000, callback: () => {
                                    if (this.gameState === "inProgress") {
                                        this.gameState = "complete"
                                        console.log(this.gameState)
                                        this.gameFlag = true;
                                        this.levelfinish(this.gameState)
                                    }
                                }
                            })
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
