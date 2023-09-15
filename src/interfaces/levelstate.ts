export default interface ILevelState
{
	getBoxAt(x: number, y: number): { box: Phaser.GameObjects.Sprite, color: number } | undefined
	hasWallAt(x: number, y: number): boolean
	changeColor(color: number, change: number): void
	hasTargetAt(x: number, y: number, tileIndex: number): boolean
}