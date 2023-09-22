import { direction } from '../constants/direction'

import BaseMoveCommand from './basemove'
export default class MoveLeftCommand extends BaseMoveCommand {

	// Tweening the PlayerLeft movement
	execute() {
		if (this.tweenMove(direction.LEFT, () => {
			this.player.anims.play('left', true)
		}, "execute")) {
			return true
		}
		return false;
	}
	
	// Undo the PlayerLeft movement (PlayerRight)
	undo() {
		this.moveBox(direction.RIGHT, this.pushedBoxData)
		this.tweenMove(direction.RIGHT, () => {
			this.player.anims.play('right', true)
		}, "undo")
	}
}