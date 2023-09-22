import { offsetfordirection } from '../utils/Tileutils'
import { basetweenforDir } from '../utils/Tweenutils'

import { direction } from '../constants/direction'

import { boxToTileColor } from '../utils/Colorutils'

import ILevelState from '../interfaces/levelstate'

export default abstract class BaseMoveCommand {

    protected pushedBoxData: { box: Phaser.GameObjects.Sprite, color: number }

    protected scene: Phaser.Scene;
    protected player: Phaser.GameObjects.Sprite
    protected levelState: ILevelState

    constructor(scene: Phaser.Scene, player: Phaser.GameObjects.Sprite, levelstate: ILevelState) {
        this.scene = scene
        this.player = player
        this.levelState = levelstate
    }

    // Gameplay logic here.
    protected tweenMove(dir: direction, onstart: () => void, action: string): boolean {

        const basetween = basetweenforDir(dir, action);

        if (this.scene.tweens.isTweening(this.player)) {
            return false;
        }

        const offset = offsetfordirection(dir, 0);

        const x = this.player.x + offset.x;
        const y = this.player.y + offset.y;

        const hasWall = this.levelState.hasWallAt(x, y);

        if (hasWall) {

            return false;
        }

        const boxData = this.levelState.getBoxAt(x, y);

        // To check if box needs to be tweened (i.e Player to push the box).
        if (boxData) {

            this.pushedBoxData = boxData
            const nextOffset = offsetfordirection(dir, 32);

            const nx = x + nextOffset.x;
            const ny = y + nextOffset.y;

            if (this.levelState.hasWallAt(nx, ny)) {
                return false;
            }

            // Check if another box Interfers when Player tries to push the box.
            const nextBoxData = this.levelState.getBoxAt(nx, ny);

            if (nextBoxData) {
                return false;
            }
            const tilecolor = boxToTileColor(boxData.color)
            const coveredTarget = this.levelState.hasTargetAt(boxData.box.x, boxData.box.y, tilecolor);

            // Reduce diamond collected count if the box to be pushed is already overlapping diamond.
            if (coveredTarget) {
                this.levelState.changeColorCount(tilecolor, -1)

            }

            // Tweening the box.
            this.scene.tweens.add(Object.assign(basetween, {
                targets: boxData.box,
                onComplete: () => {
                    const coveredTarget = this.levelState.hasTargetAt(boxData.box.x, boxData.box.y, tilecolor);

                    // Increment diamond collected count if box overlapping diamond after push is Complete.
                    if (coveredTarget) {
                        this.levelState.changeColorCount(tilecolor, 1);
                    }
                }
            }))

        }

        // Tweening the player.
        this.scene.tweens.add(Object.assign(basetween, {
            targets: this.player,
            onStart: onstart,
            onComplete: (): void => {
                this.stopPlayerAnimation();
                this.levelState.allTargetsCovered()

                if (action === "execute") {
                    this.levelState.updateMoveCount(1);
                }

                else if (action === "undo") {
                    this.levelState.updateMoveCount(-1);
                }
            }
        }))

        return true;
    }

    // Idle the player.
    protected stopPlayerAnimation() {
        if (!this.player) {
            return
        }

        const key = this.player.anims.currentAnim.key
        if (!key.startsWith('idle-')) {
            this.player.anims.play(`idle-${key}`, true)
        }
    }

    // UNDO the box movement.
    protected moveBox(direction: direction, boxData: { box: Phaser.GameObjects.Sprite, color: number }) {
        if (!boxData) {
            return
        }

        const baseTween = basetweenforDir(direction, "undo")
        baseTween.duration = 0;

        const { box, color } = boxData

        const tileColor = boxToTileColor(boxData.color)

        const coveredTarget = this.levelState.hasTargetAt(box.x, box.y, tileColor)

        // Reduce diamond collected count if box to be tweened is already overlapping diamond.
        if (coveredTarget) {
            this.levelState.changeColorCount(tileColor, -1)
        }


        this.scene.tweens.add(Object.assign(
            baseTween,
            {
                targets: box,
                onComplete: () => {
                    const coveredTarget = this.levelState.hasTargetAt(box.x, box.y, tileColor)

                    // Increment diamond collected if box overlaps diamond after tween.
                    if (coveredTarget) {
                        this.levelState.changeColorCount(tileColor, 1)
                    }
                }
            }
        ))
    }


    abstract execute(): void

    abstract undo(): void

}