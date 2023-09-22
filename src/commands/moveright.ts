import { direction } from '../constants/direction'

import BaseMoveCommand from './basemove'
export default class MoveRightCommand extends BaseMoveCommand {

    // Tweening the PlayerRight movement
    execute() {
        if (this.tweenMove(direction.RIGHT, () => {
            this.player.anims.play('right', true)
        }, "execute")) {
            return true;
        }

        return false;
    }

    // Undo the PlayerRight movement (PlayerLeft)
    undo() {

        this.moveBox(direction.LEFT, this.pushedBoxData)
        this.tweenMove(direction.LEFT, () => {
            this.player.anims.play('left', true)
        }, "undo")
    }
}