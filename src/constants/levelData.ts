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

const level5: IlevelData = {
    "player": { "positions": { x: 675, y: 156 } },

    "baseStone": { "positions": { x: 1098, y: 666 } },


    "grassBox": { "positions": [{ x: 530, y: 870 }] },

    "gateStone": { "positions": [{ x: 630, y: 462 }, { x: 580, y: 768 }, { x: 680, y: 870 }, {x : 1055, y : 870}] },
    "concrete": { "positions": [{ x: 675, y: 278 }, { x: 675, y: 360 }, { x: 575, y: 564 }, { x: 677, y: 564 }, { x: 1155, y: 561 }, 
                                { x: 532, y: 666 }, { x: 634, y: 666 }, { x: 736, y: 666 }, { x: 731, y: 768 }, { x: 1023, y: 768 }, 
                                { x: 1125, y: 768 }] },

    "gateStoneCount": 4,
    "concreteCount": 11,
    "totalStoneCount": 15,

    "grassBoxCount" : 1,
}

const level6: IlevelData = {
    "player": { "positions": { x: 627, y: 156 } },

    "grassBox": { "positions": [{ x: 1284, y: 870 }] },

    "gateStone": { "positions": [{ x: 630, y: 360 }, { x: 1133, y: 768 }] },
    "concrete": { "positions": [{ x: 627, y: 258 }, { x: 530, y: 462 }, { x: 730, y: 462 }, { x: 530, y: 564 }, { x: 730, y: 564 }, 
                                { x: 530, y: 666 }, { x: 730, y: 666 }, {x : 1184, y : 664}, { x: 530, y: 768 }, { x: 730, y: 768 }, 
                                { x: 530, y: 870 }, {x : 730, y : 870}, {x : 1182, y : 870}]},

    "gateStoneCount": 2,
    "concreteCount": 13,
    "totalStoneCount": 15,

    "grassBoxCount" : 1,
}


const level7: IlevelData = {
    "player": { "positions": { x: 1060, y: 360 } },

    "grassBox": { "positions": [{ x: 1064, y: 870 }, {x : 1264, y : 870}] },

    "gateStone": { "positions": [{ x: 1110, y: 768 }, { x: 909, y: 870 }] },
    "concrete": { "positions": [{ x: 1060, y: 462 }, { x: 730, y: 564 }, { x: 1060, y: 564 }, { x: 730, y: 666 }, { x: 865, y: 666 }, 
                                { x: 1060, y: 666 }, { x: 1162, y: 666 }, { x: 730, y: 768 }, { x: 865, y: 768 }, { x: 1274, y: 768},
                                {x : 730, y : 870}, {x : 1162, y : 870}] },

    "gateStoneCount": 2,
    "concreteCount": 12,
    "totalStoneCount": 14,

    "grassBoxCount" : 2,
}


const level8: IlevelData = {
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

const level9: IlevelData = {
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

const level10: IlevelData = {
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

const level11: IlevelData = {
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

const level12: IlevelData = {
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



export { level1, level2, level3, level4, level5, level6, level7, level8, level9, level10, level11, level12}