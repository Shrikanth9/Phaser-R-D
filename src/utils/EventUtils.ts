// Sets the Events for the buttons which causes scene transition.

export const setBtnEvents = (currentScene : Phaser.Scene, button : Phaser.GameObjects.Image, scaleDown : number, redirectScene : string, sceneData : any) => {
    button.setInteractive();

    let originalScale = button.scale;

    button.on("pointerdown", () => {
            button.setScale(scaleDown);
        })


        button.on('pointerup', () => {
            button.setScale(originalScale);
            currentScene.scene.start(redirectScene, sceneData)
        })

        button.on('pointerout', () => {
            button.setScale(originalScale)
        })
}

