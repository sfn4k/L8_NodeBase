const bcrypt = require('bcryptjs');

async function encryptPasswords() {
  const passwords = Array.from({ length: 13 }, (_, i) => `pass${i + 1}`);
  const times = [];

  for (let i = 0; i < passwords.length; i++) {
    const start = Date.now();
    const hash = await bcrypt.hash(passwords[i], 10);
    const time = Date.now() - start;
    times.push(time);
    console.log(`Пароль ${i + 1}: зашифрован за ${time} мс`);
  }

  console.log("\nСтатистика шифрования");
  console.log(`Всего: ${times.length}`);
  console.log(`Мин: ${Math.min(...times)} мс`);
  console.log(`Макс: ${Math.max(...times)} мс`);
  console.log(`Среднее: ${(times.reduce((a, b) => a + b, 0) / times.length).toFixed(2)} мс`);
  console.log(`Общее время: ${times.reduce((a, b) => a + b, 0)} мс`);
  console.log("\nПояснение: значения зависят от загрузки CPU и рандомной соли.");
}

module.exports = { encryptPasswords };
