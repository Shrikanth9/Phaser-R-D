import { direction } from '../constants/direction'

import BaseMoveCommand from './basemove'
export default class MoveUpCommand extends BaseMoveCommand {

	// Tweening the PlayerUp movement
	execute() {
		if (this.tweenMove(direction.UP, () => {
			this.player.anims.play('up', true)
		}, "execute")) {
			return true;
		}

		return false;
	}
	
	// Undo the PlayerUp movement (PlayerDown)
	undo() {
		this.moveBox(direction.DOWN, this.pushedBoxData)
		this.tweenMove(direction.DOWN, () => {
			this.player.anims.play('down', true)
		}, "undo")
	}
}