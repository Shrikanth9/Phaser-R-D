import * as Phaser from "phaser"
import { PhaserGame } from "./preloader";
import { setBtnEvents } from "../utils/EventUtils";


export default class Home extends Phaser.Scene {

    private playBtn: Phaser.GameObjects.Image;
    private helpBtn: Phaser.GameObjects.Image;


    constructor() {
        super("home")
    }

    create() {
        PhaserGame.scale.setGameSize(640, 512);
        this.add.image(320, 256, "bg");
        this.add.image(320, 200, "game_logo").setScale(0.5);
        this.helpBtn = this.add.image(600, 30, "helpBtn").setScale(0.2);


        this.playBtn = this.add.image(320, 400, "playBtn").setScale(0.1)

        
        setBtnEvents(this, this.playBtn, 0.09, "levelScreen", {})
        setBtnEvents(this, this.helpBtn, 0.18, "home", {})
        
    }
}