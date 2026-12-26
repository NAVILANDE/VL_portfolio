export const MAX_SCENE_FPS = 30;
export const MIN_SCENE_WIDTH = 768;
export function canAnimateScene({
  width,
  reducedMotion,
  saveData,
  cores,
}: {
  width: number;
  reducedMotion: boolean;
  saveData: boolean;
  cores: number;
}) {
  return width >= MIN_SCENE_WIDTH && !reducedMotion && !saveData;
}
export const graphNodes: [number, number, number][] = [
  [-3, 1.4, 0],
  [-2.4, -0.7, 0.5],
  [-1.5, 2.2, -0.4],
  [-1.4, 0.6, 0.6],
  [-1.1, -1.8, -0.2],
  [0, 1.4, 0.2],
  [0, -0.2, 0],
  [0.5, -1.6, 0.5],
  [1.2, 2, -0.4],
  [1.7, 0.6, 0.2],
  [2.3, -1, -0.2],
  [3, 1.4, 0.5],
  [3.2, -2, 0],
];
export const graphEdges: [number, number][] = [
  [0, 2],
  [0, 3],
  [1, 3],
  [1, 4],
  [2, 5],
  [3, 5],
  [3, 6],
  [4, 6],
  [4, 7],
  [5, 6],
  [5, 8],
  [6, 9],
  [7, 9],
  [7, 10],
  [8, 9],
  [8, 11],
  [9, 11],
  [9, 10],
  [10, 12],
  [11, 12],
];
