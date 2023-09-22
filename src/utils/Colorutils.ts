// Converts given boxFrame to its respective diamond and vice versa (Only Green Box and Green diamond is used now)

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

export const tileToBoxColor = (targetColor: number) => {

    switch (targetColor) {
        case color.TARGET_RED:
            return color.RED_BOX
        case color.TARGET_BLUE:
            return color.BLUE_BOX
        case color.TARGET_GREEN:
            return color.GREEN_BOX
        case color.TARGET_ORANGE:
            return color.ORANGE_BOX
        case color.TARGET_GRAY:
            return color.GRAY_BOX
    }
}