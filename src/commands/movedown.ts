import { direction } from '../constants/direction'

import BaseMoveCommand from './basemove'
export default class MoveDownCommand extends BaseMoveCommand {

	// Tweening the PlayerDown movement.
	execute() {
		if (this.tweenMove(direction.DOWN, () => {
			this.player.anims.play('down', true)
		}, "execute")) {
			return true;
		}

		return false;
	}

	// Undo the PlayerDown movement (PlayerUp)
	undo() {
		this.moveBox(direction.UP, this.pushedBoxData)

		this.tweenMove(direction.UP, () => {
			this.player.anims.play('up', true)
		}, "undo")
	}
}