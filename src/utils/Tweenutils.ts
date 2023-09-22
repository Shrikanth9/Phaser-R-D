import { direction} from "../constants/direction";
import IBasetween from "../interfaces/tweenbase";

// Returns the baseTween for the given direction.
export const basetweenforDir = (dir : number, action : string) => {

    const basetween : IBasetween = {
        duration : action === "execute" ? 500 : 0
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