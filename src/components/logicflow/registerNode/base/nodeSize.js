export function initNodeSize() {
  const width = 170
  const height = 78
  const anchorsOffset = [
    [width / 2, 0],
    [0, height / 2],
    [-width / 2, 0],
    [0, -height / 2]
  ]
  return {
    width,
    height,
    anchorsOffset
  }
}
