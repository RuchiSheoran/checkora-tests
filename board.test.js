const { parseCoordinate, getPieceColor, formatClock } = require("./board");

describe("parseCoordinate", () => {
  test("converts e4 correctly", () => {
    expect(parseCoordinate("e4")).toEqual({ x: 4, y: 3 });
  });

  test("converts a1 correctly", () => {
    expect(parseCoordinate("a1")).toEqual({ x: 0, y: 0 });
  });

  test("converts h8 correctly", () => {
    expect(parseCoordinate("h8")).toEqual({ x: 7, y: 7 });
  });
});

describe("getPieceColor", () => {
  test("returns white for uppercase pieces", () => {
    expect(getPieceColor("K")).toBe("white");
    expect(getPieceColor("Q")).toBe("white");
  });

  test("returns black for lowercase pieces", () => {
    expect(getPieceColor("k")).toBe("black");
    expect(getPieceColor("p")).toBe("black");
  });
});

describe("formatClock", () => {
  test("formats 125 seconds correctly", () => {
    expect(formatClock(125)).toBe("2:05");
  });

  test("formats 65 seconds correctly", () => {
    expect(formatClock(65)).toBe("1:05");
  });

  test("formats 0 seconds correctly", () => {
    expect(formatClock(0)).toBe("0:00");
  });
});
