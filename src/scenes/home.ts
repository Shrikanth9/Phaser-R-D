import * as Phaser from "phaser"
import { PhaserGame } from "./preloader";
import { setBtnEvents } from "../utils/EventUtils";




export default class Home extends Phaser.Scene {

    private playBtn: Phaser.GameObjects.Image;
    private helpBtn: Phaser.GameObjects.Image;


    constructor() {
        super("home")
    }

    preload() {
        // this.load.scenePlugin({key : 'rexbbcodetextplugin', 
        // url : 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/dist/rexbbcodetextplugin.min.js', 
        // sceneKey : "rexplugin"});
    }

    create() {
        PhaserGame.scale.setGameSize(640, 512);

        this.add.image(320, 256, "bg");
        this.add.image(320, 200, "game_logo").setScale(0.5);


        this.playBtn = this.add.image(320, 400, "playBtn").setScale(0.1)
        setBtnEvents(this, this.playBtn, 0.09, "levelScreen", {})


        this.helpBtn = this.add.image(600, 30, "helpBtn").setScale(0.2);
        setBtnEvents(this, this.helpBtn, 0.18, "home", {})

    
        console.log(this.plugins.get("rexBBCodeTextPlugin"));

        var config = {x : 100, y : 100}

        this.plugins.get("rexBBCodeTextPlugin").add(this, config)

        // var s1 = `[size=20]1[y=-4]2[y=-8]3[y=-12]4[y=-16]5[/y]6[/size][color=blue]AA[/color]
        // [i][color=red]B
        // B[/color][b]CC[/b][/i]DD[size=10]D[size=20]D[size=30][u]D[size=40]D[/u][size=50]D[/size]D
        // [size=20][u=red]EEE[/u][/size][shadow]FFF[/shadow][color=none][stroke]GGG[/stroke][color=green][stroke=black]GGG[/stroke][/color]
        // [color=white][size=36]This is a [img=key]
        // [s][u]Last line[/u][/s]`;
        //         var text = this.rex(100, 30, s1, {
        //             backgroundColor: '#555',
        //             fontSize: '60px',
        //             align: 'right',
        //             wrap: {
        //                 mode: 'char',
        //                 width: 200
        //             },
        
        //             stroke: 'red',
        //             strokeThickness: 1,
        //             shadow: {
        //                 offsetX: 5,
        //                 offsetY: 5,
        //                 blur: 5,
        //                 color: 'yellow'
        //             },
        
        //             underline: {
        //                 color: '#000',
        //                 thickness: 2,
        //                 offset: 1
        //             },
        
        //             strikethrough: {
        //                 color: 'red',
        //                 thickness: 2,
        //                 offset: -8
        //             }
        //         });
        //         console.log(text.getWrappedText());
        //         console.log(text.getPlainText());
        //         console.log(text.getText(undefined, 1, 4));
        
        //         this.input.once('pointerdown', function () {
        //             // Change size of image
        //             text.addImage('key', {
        //                 key: 'key',
        //                 width: 64,
        //             })
        
        //             text.updateText()
        //         })

    }
}