import { IlevelData } from "../interfaces/levelInteface"

const level1: IlevelData = {

    "player": { "positions": { x: 1380, y: 360 } },

    "grassBox": { "positions": [{ x: 1370, y: 870 }] },


    "gateStone": { "positions": [{ x: 1370, y: 768 }, { x: 1370, y: 666 }] },
    "concrete": { "positions": [{ x: 242, y: 768 }, { x: 190, y: 870 }, { x: 292, y: 870 }, { x: 1375, y: 564 }, { x: 1375, y: 462 }] },

    "gateStoneCount": 2,
    "concreteCount": 5,
    "grassBoxCount" : 1,
    "totalStoneCount": 7,
}

const level2: IlevelData = {

    "player": { "positions": { x: 460, y: 460 } },

    "baseStone": { "positions": { x: 460, y: 564 } },
    "grassBox": { "positions": [{ x: 400, y: 870 }] },

    "gateStone": { "positions": [{ x: 552, y: 870 }, { x: 450, y: 768 }, { x: 1500, y: 870 }] },
    "concrete": { "positions": [{ x: 400, y: 666 }, { x: 502, y: 666 }] },

    "gateStoneCount": 3,
    "concreteCount": 2,
    "totalStoneCount": 5,
    
    "grassBoxCount" : 1,
}

// dummy (as of now)
const level3: IlevelData = {
    "player": { "positions": { x: 700, y: 258 } },

    "baseStone": { "positions": { x: 600, y: 870 } },
    "grassBox": { "positions": [{ x: 1240, y: 870 }] },

    "gateStone": { "positions": [{ x: 580, y: 666 }, { x: 782, y: 666 }, { x: 681, y: 564 }] },
    "concrete": { "positions": [{ x: 696, y: 360 }, { x: 635, y: 462 }, { x: 737, y: 462 }, { x: 532, y: 768 }, { x: 712, y: 768 }, {x : 850, y : 768}, {x : 850, y : 870}, {x : 1724, y : 870}] },

    "gateStoneCount": 3,
    "concreteCount": 8,
    "totalStoneCount": 11,

    "grassBoxCount" : 1,
}

//dummy (as of now)
const level4: IlevelData = {
    "player": { "positions": { x: 700, y: 156 } },

    "grassBox": { "positions": [{ x: 530, y: 870 }, {x : 680, y : 870}, {x : 1080, y : 870}] },

    "gateStone": { "positions": [{ x: 580, y: 666 }, { x: 782, y: 666 }, { x: 680, y: 564 }, {x : 680, y : 360}] },
    "concrete": { "positions": [{ x: 696, y: 258 }, { x: 635, y: 462 }, { x: 737, y: 462 }, { x: 530, y: 768 }, { x: 680, y: 768 }, 
                                { x: 830, y: 768 }, { x: 1080, y: 768 }, { x: 110, y: 870 }, { x: 830, y: 870 }, { x: 1724, y: 870 }] },

    "gateStoneCount": 4,
    "concreteCount": 10,
    "totalStoneCount": 14,

    "grassBoxCount" : 3,
}



export { level1, level2, level3, level4 }