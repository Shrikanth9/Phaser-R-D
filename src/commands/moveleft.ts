import { direction } from '../constants/direction'

import BaseMoveCommand from './basemove'
export default class MoveLeftCommand extends BaseMoveCommand
{

      execute()
	{
		this.tweenMove(direction.LEFT, () => {
			this.player.anims.play('left', true)
		})

		this.levelState.updateMoveCount(1);
	}

	undo()
	{
		this.moveBox(direction.RIGHT, this.pushedBoxData)
		this.tweenMove(direction.RIGHT, () => {
			this.player.anims.play('right', true)
		})

        this.levelState.updateMoveCount(-1);

	}
}