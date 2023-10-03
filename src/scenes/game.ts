import * as Phaser from 'phaser';
import { setBtnEvents } from '../utils/EventUtils';

export default class Game extends Phaser.Scene {

    private stones: Phaser.Physics.Matter.Image[] = [];
    private boxDestroyed: number = 0;
    private gameState: string = "inProgress"


    constructor() {
        super('game');
    }

    create(levelData: any) {
        let curLevel = levelData.curLevel;
        let bg = this.add.image(960, 382, "background");
        let ground = this.matter.add.image(960, 1000, "ground", null, { isStatic: true }).setTint(0x694461)

        let player = this.matter.add.image(460, 460, "player")

        // this.matter.world.on("collisionstart", (event, bodyA, bodyB) => {
        //     if (this.gameState === "inProgress") {
        //         this.gameState = "Game over"
        //         console.log(bodyA, bodyB)
        //     }
        // })

        let backBtn = this.add.image(150, 100, "backBtn").setScale(0.6);

        this.add.text(1850, 100, `Level ${curLevel}`, { fontSize: "40px", fontStyle: "bold" }).setOrigin(1)
        setBtnEvents(this, backBtn, 0.5, "levelscreen", "");

        this.generateLevel();
    }


    generateLevel() {


        let grassStone = this.matter.add.image(400, 870, "grassStone")

        this.stones[0] = this.matter.add.image(555, 870, "stone-1");
        this.stones[1] = this.matter.add.image(450, 765, "stone-1");


        this.stones[2] = this.matter.add.image(400, 660, "concrete")
        this.stones[3] = this.matter.add.image(502, 660, "concrete")

        let staticGround = this.matter.add.image(460, 558, "staticGround")


        this.input.on("pointerup", (mouse: any) => {

            for (let i = 0; i < this.stones.length; ++i) {

                if (this.stones[i].body) {
                    if (this.stones[i].getBounds().contains(mouse.position.x, mouse.position.y)) {
                        this.stones[i].destroy()
                        ++this.boxDestroyed;

                           if (this.boxDestroyed === 4) {
                            this.time.addEvent({
                                delay: 2000, callback: () => {
                                    if (this.gameState === "inProgress") {
                                        this.gameState = "Game complete"
                                        console.log(this.gameState)
                                    }
                                }
                            })
                        }
                    }
                }
            }

        })

    }


    levelfinish() {
        this.add.image(960, 540, "completeText").setDepth(5)
        let rays = this.add.image(960, 540, "rays").setScale(3);

        this.tweens.add({
            targets : rays,
            duration : 7000,
            angle : "+=360",
            repeat : -1,
            onRepeat : () => {
                rays.angle = 0
            }
        })
    }

}
