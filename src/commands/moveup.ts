import { direction } from '../constants/direction'

import BaseMoveCommand from './basemove'
export default class MoveUpCommand extends BaseMoveCommand
{

      execute()
	{
		this.tweenMove(direction.UP, () => {
			this.player.anims.play('up', true)
		})

		this.levelState.updateMoveCount(1);
	}

	undo()
	{
		this.tweenMove(direction.DOWN, () => {
			this.player.anims.play('down', true)
		})

		this.moveBox(direction.DOWN, this.pushedBoxData)

		this.levelState.updateMoveCount(-1);
	}
}