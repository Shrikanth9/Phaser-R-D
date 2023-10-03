import * as Phaser from 'phaser';
import { setBtnEvents } from '../utils/EventUtils';

export default class Game extends Phaser.Scene {

    private ground: Phaser.Physics.Matter.Image
    // private stones: Phaser.Physics.Arcade.Group


    constructor() {
        super('game');
    }

    create(levelData: any) {
        let curLevel = levelData.curLevel;
        let bg = this.add.image(960, 382, "background");
        this.ground = this.matter.add.image(960, 1000, "ground", null, {isStatic : true}).setTint(0x694461)

       


        let backBtn = this.add.image(150, 100, "backBtn").setScale(0.6);

        this.add.text(1850, 100, `Level ${curLevel}`, { fontSize: "40px", fontStyle: "bold" }).setOrigin(1)
        setBtnEvents(this, backBtn, 0.5, "levelscreen", "");

        this.generateLevel();
    }


    generateLevel() {
        
        let grassStone = this.matter.add.image(400, 870, "grassStone")
        
        let gateBox = this.matter.add.image(555, 870, "stone-1");
        let gateBox1 = this.matter.add.image(450, 765, "stone-1");
        
        let concrete = this.matter.add.image(400, 660, "concrete")
        let concrete1 = this.matter.add.image(502, 660, "concrete")
        
        let staticGround = this.matter.add.image(460, 558, "staticGround")

        
        
        // this.physics.add.collider(grassStone, staticGround)
        
        // this.physics.add.collider(concrete, staticGround)
        // this.physics.add.collider(concrete1, staticGround)

        // this.physics.add.collider(concrete, staticGround)
        // this.physics.add.collider(concrete1,staticGround)

        // this.physics.add.collider(gateBox, staticGround)
        // this.physics.add.collider(gateBox1, staticGround)

        
        // this.physics.add.image(460, 450, "player")
    }

}
