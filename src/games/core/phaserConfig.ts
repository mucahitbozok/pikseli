import Phaser from "phaser";

export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;

export function createBasePhaserConfig(
  parent: HTMLElement,
  scene: Phaser.Types.Scenes.SceneType | Phaser.Types.Scenes.SceneType[]
): Phaser.Types.Core.GameConfig {
  return {
    type: Phaser.AUTO,
    parent,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: "#F7F5EF",
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    input: {
      activePointers: 4, // İki kişilik dokunmatik oyunlar için çoklu dokunma
    },
    scene,
  };
}
