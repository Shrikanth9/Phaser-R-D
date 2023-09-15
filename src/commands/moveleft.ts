import { direction } from '../constants/direction'

import BaseMoveCommand from './basemove'
export default class MoveLeftCommand extends BaseMoveCommand
{

      execute()
	{
		this.tweenMove(direction.LEFT, () => {
			this.player.anims.play('left', true)
		})
	}

	undo()
	{
		this.tweenMove(direction.RIGHT, () => {
			this.player.anims.play('right', true)
		})

		this.moveBox(direction.RIGHT, this.pushedBoxData)
	}
}