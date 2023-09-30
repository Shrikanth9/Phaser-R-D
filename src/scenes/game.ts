import * as Phaser from 'phaser';
import { setBtnEvents } from '../utils/EventUtils';

export default class Game extends Phaser.Scene {

    private ground: Phaser.Physics.Arcade.Image
    private stones: Phaser.Physics.Arcade.Group


    constructor() {
        super('game');
    }

    create(levelData: any) {
        let curLevel = levelData.curLevel;
        let bg = this.add.image(960, 382, "background");
        this.ground = this.physics.add.image(960, 1000, "ground").setTint(0x694461)

        // this.ground.setFriction(1, 0)
        // this.ground.setImmovable(true)

        this.ground.setCollideWorldBounds(true)


        let backBtn = this.add.image(150, 100, "backBtn").setScale(0.6);

        this.add.text(1850, 100, `Level ${curLevel}`, { fontSize: "40px", fontStyle: "bold" }).setOrigin(1)
        setBtnEvents(this, backBtn, 0.5, "levelscreen", "");

        this.generateLevel();
    }


    generateLevel() {
        //     this.grassBox[0] = this.physics.add.image(360, 857, "grassStone")
        //     this.gateBox[0] = this.physics.add.image(360 + this.grassBox[0].width * 1.5, 857, "stone-1")

        //     this.gateBox[1] = this.physics.add.image(410, this.grassBox[0].y - this.grassBox[0].width, "stone-1")

        //     this.physics.add.collider(this.grassBox, this.ground);

        //     for(let i=0; i < this.gateBox.length; ++i) {
        //         this.physics.add.collider(this.gateBox[i], this.ground)
        //         this.physics.add.collider(this.grassBox, this.gateBox[i])

        this.physics.add.image(400, 870, "grassStone").setImmovable(true);
        this.physics.add.image(555, 870, "stone-1").setImmovable(true);
        this.physics.add.image(450, 765, "stone-1")
        this.physics.add.image(400, 660, "concrete")
        this.physics.add.image(502, 660, "concrete")
        this.physics.add.image(460, 558, "staticGround")
        this.physics.add.image(460, 450, "player")

    }

}
