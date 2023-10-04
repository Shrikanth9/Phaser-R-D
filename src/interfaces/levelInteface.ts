export interface IlevelData  {

    "player": { "positions": { x: number, y: number } }

    "baseStone"?: { "positions": { x: number, y: number } }
    "grassBox": { "positions": { x: number, y: number }[] }

    "gateStone": { "positions": { x: number, y: number }[] }
    "concrete": { "positions": { x: number, y: number }[] }

    "gateStoneCount": number,
    "concreteCount": number,
    "totalStoneCount": number
    "grassBoxCount" : number
}