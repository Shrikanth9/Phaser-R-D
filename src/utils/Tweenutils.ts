import { direction} from "../constants/direction";
import IBasetween from "../interfaces/tweenbase";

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