// Gameplay methods declaration.
export default interface ILevelState {
	getBoxAt(x: number, y: number): { box: Phaser.GameObjects.Sprite, color: number } | undefined
	hasWallAt(x: number, y: number): boolean
	changeColorCount(color: number, change: number): void
	hasTargetAt(x: number, y: number, tileIndex: number): boolean
	updateMoveCount(change: number): void
	allTargetsCovered(): void
}