import * as color from "../constants/colors"

export const boxToTileColor = (boxColor: number) => {

    switch (boxColor) {
        case color.RED_BOX:
            return color.TARGET_RED
        case color.BLUE_BOX:
            return color.TARGET_BLUE
        case color.GREEN_BOX:
            return color.TARGET_GREEN
        case color.ORANGE_BOX:
            return color.TARGET_ORANGE
        case color.GRAY_BOX:
            return color.TARGET_GRAY
    }
}