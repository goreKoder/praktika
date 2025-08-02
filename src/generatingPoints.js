import fs from 'fs'

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateDroneData(numDrones = 500) {
  const drones = {};

  for (let i = 401; i <= numDrones; i++) {
    const droneId = `drone${i}`;
    const numPoints = getRandomInt(3, 15);
    const points = [];

    let usedTimes = new Set();
    points.push({
        time: 0,
        position: [getRandomInt(0, 500), getRandomInt(0, 500)],
        altitude: getRandomInt(200, 400)
      });
    for (let j = 0; j < numPoints; j++) {
      let time;
      // Уникальное время
      do {
        time = getRandomInt(5, 60);
      } while (usedTimes.has(time));
      usedTimes.add(time);

      points.push({
        time,
        position: [getRandomInt(0, 500), getRandomInt(0, 500)],
        altitude: getRandomInt(200, 400)
      });
    }

    // Сортируем по времени
    points.sort((a, b) => a.time - b.time);
    drones[droneId] = points;
  }

  return drones;
}

// Генерация и сохранение в файл
const data = generateDroneData();
fs.writeFileSync('drones5.json', JSON.stringify(data, null, 2));
console.log('Сгенерировано: drones.json');

//  node src/generatingPoints.js