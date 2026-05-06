function parseCoordinate(coord) {
  const x = coord.charCodeAt(0) - "a".charCodeAt(0);
  const y = parseInt(coord[1]) - 1;
  return { x, y };
}

function getPieceColor(piece) {
  return piece === piece.toUpperCase() ? "white" : "black";
}

function formatClock(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

module.exports = { parseCoordinate, getPieceColor, formatClock };