function calculateComfortIndex(temp, humidity, windSpeed, cloudiness) {

  let score =
    100
    - Math.abs(temp - 22) * 2
    - humidity * 0.5
    + windSpeed * 2
    - cloudiness * 0.2;

  // keep score between 0 and 100
  score = Math.max(0, Math.min(100, score));

  return Math.round(score);
}

module.exports = calculateComfortIndex;