import { direction } from '../constants/direction'

import BaseMoveCommand from './basemove'
export default class MoveRightCommand extends BaseMoveCommand {

    execute() {
        this.tweenMove(direction.RIGHT, () => {
            this.player.anims.play('right', true)
        }, "execute")
    }

    undo() {
        
        this.moveBox(direction.LEFT, this.pushedBoxData)
        this.tweenMove(direction.LEFT, () => {
            this.player.anims.play('left', true)
        }, "undo")
    }
}