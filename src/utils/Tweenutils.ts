import { direction} from "../constants/direction";


interface IBasetween {
    x? : number | string, 
    y? : number | string, 
    duration : number
}

export const basetweenforDir = (dir : number) => {

    const basetween : IBasetween = {
        duration : 500
    }
    switch(dir) {
        case direction.LEFT : 
                basetween.x = '-=64';
                break;
        case direction.RIGHT : 
                basetween.x = '+=64';
                break;
        case direction.UP : 
                basetween.y = '-=64';
                break;
        case direction.DOWN : 
                basetween.y = '+=64';
                break;
    }

    return basetween;
}