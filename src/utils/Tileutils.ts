import { direction } from "../constants/direction";

// Returns the X&Y offset for the tweening player.
export const offsetfordirection = (dir: direction, steps : number) => {
    switch (dir) {
        case direction.LEFT:
            return {
                x: -32 - steps,
                y: 32 - steps
            }
        case direction.RIGHT:
            return {
                x: 96 - steps,
                y: 32 - steps
            }
        case direction.UP:
            return {
                x: 32 - steps,
                y: -32 - steps
            }
        case direction.DOWN:
            return {
                x: 32 - steps,
                y: 96 - steps
            }
        default:
            return {
                x: 0,
                y: 0
            }
    }
}