import { direction } from '../constants/direction'

import BaseMoveCommand from './basemove'
export default class MoveDownCommand extends BaseMoveCommand
{

      execute()
	{
		this.tweenMove(direction.DOWN, () => {
			this.player.anims.play('down', true)
		}, "execute")
	}

	undo()
	{
		this.moveBox(direction.UP, this.pushedBoxData)

		this.tweenMove(direction.UP, () => {
			this.player.anims.play('up', true)
		}, "undo")
	}
}