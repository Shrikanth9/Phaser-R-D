import * as Phaser from 'phaser';
import { phaserGame } from './Preloader';

export default class Game extends Phaser.Scene
{
    private a = 1;
    constructor ()
    {
        super('game');
    }

    create ()
    {
        var bg = this.add.image(960, 540, "background");
    }
}
