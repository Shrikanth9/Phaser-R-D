import * as Phaser from 'phaser';
import { game } from "./preloader"

export default class Game extends Phaser.Scene {
    constructor() {
        super('Game');
    }

    private secondsText: Phaser.GameObjects.Text
    private milisText: Phaser.GameObjects.Text

    private colonTextContainer: Phaser.GameObjects.Container;
    private timerTextContainer: Phaser.GameObjects.Container;

    private SecondsCompleted = 0;
    private miliSecondsCompleted = 0;

    private IntervalID: any

    preload() {
        this.load.image('logo', 'assets/phaser3-logo.png');
        this.load.image('libs', 'assets/libs.png');
    }

    create() {
        this.timerTextContainer = this.add.container();
        this.createTimerTexts();

        this.timerTextContainer.add([this.secondsText, this.colonTextContainer, this.milisText])
    }


    createTimerTexts() {


        this.secondsText = this.add.text(200, 200, "00", { fontSize: game.scale.width / 6, fontStyle: "bold" })

        this.colonTextContainer = this.add.container();
        this.colonTextContainer.x = this.secondsText.x + 200;
        this.colonTextContainer.y = 130;


        this.colonTextContainer.add(this.add.text(0, 0, ".", { fontSize: game.scale.width / 6, fontFamily: "bold" }));
        this.colonTextContainer.add(this.add.text(0, 50, ".", { fontSize: game.scale.width / 6, fontFamily: "bold" }));

        this.milisText = this.add.text(this.colonTextContainer.x + 100, 200, "00", { fontSize: game.scale.width / 6, fontStyle: "bold" })

        this.startTimer();
    }

    startTimer() {
        this.IntervalID = setInterval(this.runTimer.bind(this), 10)
    }

    runTimer() {

        ++this.miliSecondsCompleted;
        var miliSecondsCompletedText = this.miliSecondsCompleted < 10 ? '0' + this.miliSecondsCompleted : this.miliSecondsCompleted
        this.milisText.text = `${miliSecondsCompletedText}`

        if (this.miliSecondsCompleted >= 99) {
            this.miliSecondsCompleted = 0;
            this.milisText.text = `00`

            ++this.SecondsCompleted;
            var secondsCompletedText = this.SecondsCompleted < 10 ? '0' + this.SecondsCompleted : this.SecondsCompleted
            this.secondsText.text = `${secondsCompletedText}`

            if (this.SecondsCompleted >= 20) {
                this.stopTimer();
            }
        }

        else {
            
        }


    }

    stopTimer() {
        clearInterval(this.IntervalID);
    }
}


