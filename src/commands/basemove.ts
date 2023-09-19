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

    protected tweenMove(dir: direction, onstart: () => void, action: string) : boolean {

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
        if (boxData) {

            this.pushedBoxData = boxData
            const nextOffset = offsetfordirection(dir, 32);

            const nx = x + nextOffset.x;
            const ny = y + nextOffset.y;

            if (this.levelState.hasWallAt(nx, ny)) {
                return false;
            }

            const nextBoxData = this.levelState.getBoxAt(nx, ny);

            if (nextBoxData) {
                return false;
            }
            const tilecolor = boxToTileColor(boxData.color)
            const coveredTarget = this.levelState.hasTargetAt(boxData.box.x, boxData.box.y, tilecolor);

            if (coveredTarget) {
                this.levelState.changeColorCount(tilecolor, -1)

            }

            this.scene.tweens.add(Object.assign(basetween, {
                targets: boxData.box,
                onComplete: () => {
                    const coveredTarget = this.levelState.hasTargetAt(boxData.box.x, boxData.box.y, tilecolor);
                    if (coveredTarget) {
                        this.levelState.changeColorCount(tilecolor, 1);
                    }
                }
            }))

        }
        this.scene.tweens.add(Object.assign(basetween, {
            targets: this.player,
            onStart: onstart,
            onComplete: () : void => {
                this.stopPlayerAnimation();
                this.levelState.allTargetsCovered()

                if (action === "execute") {
                    this.levelState.updateMoveCount(1);
                }

                else if(action === "undo") {
                    this.levelState.updateMoveCount(-1);
                }
            }
        }))

        return true;
    }

    protected stopPlayerAnimation() {
        if (!this.player) {
            return
        }

        const key = this.player.anims.currentAnim.key
        if (!key.startsWith('idle-')) {
            this.player.anims.play(`idle-${key}`, true)
        }
    }

    protected moveBox(direction: direction, boxData: { box: Phaser.GameObjects.Sprite, color: number }) {
        if (!boxData) {
            return
        }

        const baseTween = basetweenforDir(direction, "undo")
        baseTween.duration = 0;

        const { box, color } = boxData

        const tileColor = boxToTileColor(boxData.color)

        const coveredTarget = this.levelState.hasTargetAt(box.x, box.y, tileColor)

        if (coveredTarget) {
            this.levelState.changeColorCount(tileColor, -1)
        }

        this.scene.tweens.add(Object.assign(
            baseTween,
            {
                targets: box,
                onComplete: () => {
                    const coveredTarget = this.levelState.hasTargetAt(box.x, box.y, color)
                    if (coveredTarget) {
                        this.levelState.changeColorCount(color, 1)
                    }
                }
            }
        ))
    }


    abstract execute(): void

    abstract undo(): void

}