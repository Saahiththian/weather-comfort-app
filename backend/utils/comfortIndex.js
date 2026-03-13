function calculateComfort(temp, humidity, wind) {
  let score = 100;

  score -= Math.abs(temp - 22) * 2;    // no conversion
  score -= Math.abs(humidity - 50) * 0.5;
  score -= wind * 2;

  if (score < 0) score = 0;
  if (score > 100) score = 100;

  return Math.round(score);
}

module.exports = { calculateComfort }; 