import * as Phaser from 'phaser'
import { setBtnEvents } from '../utils/EventUtils';

export default class levelfinish extends Phaser.Scene {

    private buttonContainer: Phaser.GameObjects.Container

    private retryBtn: Phaser.GameObjects.Image;
    private nextBtn: Phaser.GameObjects.Image;
    private homeBtn: Phaser.GameObjects.Image;



    constructor() {
        super('levelfinish')
    }


    create(data: { moves: number, curLevel: number, levelCount: number } = { moves: 0, curLevel: 1, levelCount: 1 }) {

        this.buttonContainer = this.add.container();

        this.retryBtn = this.add.image(250, 400, "retryBtn").setScale(0.05);


        setBtnEvents(this, this.retryBtn, 0.04, "Game", {data : data.curLevel})

        this.nextBtn = this.add.image(450, 400, "nextBtn").setScale(0.35);

        // Next btn events.
        this.nextBtn.setInteractive();
        this.nextBtn.on('pointerdown', () => {
            this.nextBtn.setScale(0.3);
        })

        this.nextBtn.on('pointerup', () => {
            this.nextBtn.setScale(0.35);
            data.curLevel %= data.levelCount;
            ++data.curLevel;
            localStorage.curLevel = data.curLevel;
            this.scene.start('Game', { data: data.curLevel })
        })

        this.nextBtn.on("pointerout", () => {
            this.nextBtn.setScale(0.35);
        })


        this.homeBtn = this.add.image(350, 400, "homeBtn").setScale(0.12);


        setBtnEvents(this, this.homeBtn, 0.1, "home", {})

        this.buttonContainer.add([this.retryBtn, this.nextBtn, this.homeBtn])

        this.buttonContainer.x -= 30;
        this.buttonContainer.y += 10;



        const width = this.scale.width;
        const height = this.scale.height;

        this.add.text(width * 0.5, height * 0.5, 'Level completed', { fontSize: 48 }).setOrigin(0.5)

        this.add.text(width * 0.5, height * 0.6, `Moves : ${data.moves}`, { fontSize: 20 }).setOrigin(0.5);
    }

}