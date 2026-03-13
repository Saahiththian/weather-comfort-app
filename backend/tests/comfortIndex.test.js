// backend/tests/comfortIndex.test.js

const calculateComfortIndex = require("../comfortIndex");

describe("Comfort Index Algorithm", () => {

  test("Ideal weather should give high score", () => {
    const score = calculateComfortIndex(22, 40, 5, 20);
    expect(score).toBeGreaterThan(70);
  });

  test("Very hot weather should reduce score", () => {
    const score = calculateComfortIndex(40, 60, 2, 10);
    expect(score).toBeLessThan(60);
  });

  test("Very humid weather should reduce comfort", () => {
    const score = calculateComfortIndex(25, 90, 3, 20);
    expect(score).toBeLessThan(65);
  });

  test("Score should never exceed 100", () => {
    const score = calculateComfortIndex(22, 10, 10, 0);
    expect(score).toBeLessThanOrEqual(100);
  });

  test("Score should never go below 0", () => {
    const score = calculateComfortIndex(60, 100, 0, 100);
    expect(score).toBeGreaterThanOrEqual(0);
  });

});