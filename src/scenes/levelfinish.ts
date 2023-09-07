import * as Phaser from 'phaser'

export default class levelfinish extends Phaser.Scene {


    constructor() {
        super('levelfinish')
    }

    preload() {
        this.load.image("retryBtn", "../assets/retry.png");
    }


    create(data : {moves : number} = {moves : 0}) {

        this.add.image(400, 300, "retryBtn");


        const width = this.scale.width;
        const height = this.scale.height;

        this.add.text(width * 0.5, height * 0.5, 'Level completed', {fontSize : 48}).setOrigin(0.5)

        this.add.text(width * 0.5, height * 0.6, `Moves : ${data.moves}`, {fontSize : 20}).setOrigin(0.5);
    }
}