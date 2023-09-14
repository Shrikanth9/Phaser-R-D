import * as Phaser from 'phaser'

export default class levelfinish extends Phaser.Scene {

    private buttonContainer : Phaser.GameObjects.Container

    private curLevel : number = 1;


    constructor() {
        super('levelfinish')
    }


    create(data : {moves : number, curLevel : number, levelCount : number} = {moves : 0, curLevel : 1, levelCount : 1}) {

        this.buttonContainer = this.add.container();

        var retryBtn = this.add.image(300, 350, "retryBtn").setScale(0.05);
        var nextBtn = this.add.image(400, 350, "nextBtn").setScale(0.35);


        retryBtn.setInteractive();
        nextBtn.setInteractive();


        retryBtn.on("pointerdown", () => {
            retryBtn.setScale(0.04);
        })


        retryBtn.on('pointerup', () => {
            retryBtn.setScale(0.05);
            this.scene.start('preloader', {data : data.curLevel})
        })

        retryBtn.on('pointerout', () => {
            retryBtn.setScale(0.05)
        })

        nextBtn.on('pointerdown', () => {
            nextBtn.setScale(0.3);
        })

        nextBtn.on('pointerup', () => {
            nextBtn.setScale(0.35);
            data.curLevel %= data.levelCount;
            ++data.curLevel;
            localStorage.curLevel = data.curLevel;
            this.scene.start('Game', {data : data.curLevel})
        })

        nextBtn.on('pointerout', () => {
            nextBtn.setScale(0.35);
        })

        this.buttonContainer.add([retryBtn, nextBtn])

        this.buttonContainer.x -= 30;
        this.buttonContainer.y += 10;



        const width = this.scale.width;
        const height = this.scale.height;

        this.add.text(width * 0.5, height * 0.5, 'Level completed', {fontSize : 48}).setOrigin(0.5)

        this.add.text(width * 0.5, height * 0.6, `Moves : ${data.moves}`, {fontSize : 20}).setOrigin(0.5);
    }
}