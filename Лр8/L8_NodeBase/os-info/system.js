const os = require('os');

function showSystemInfo() {
  const info = {
    "Платформа": os.platform(),
    "Архитектура": os.arch(),
    "Версия ОС": os.version(),
    "Свободная память": `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} ГБ`,
    "Общая память": `${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} ГБ`,
    "Главная директория": os.homedir(),
    "Имя хоста": os.hostname(),
    "Время работы": `${(os.uptime() / 3600).toFixed(2)} ч`,
    "Загрузка CPU (1 мин)": os.loadavg()[0].toFixed(2)
  };

  console.log("Системная информация");
  for (const [key, value] of Object.entries(info)) {
    console.log(`${key}: ${value}`);
  }

  console.log("\nСетевые интерфейсы");
  const interfaces = os.networkInterfaces();
  for (const [name, addrs] of Object.entries(interfaces)) {
    console.log(`\n${name}:`);
    addrs.forEach((addr, i) => {
      console.log(`  ${i + 1}. ${addr.family}: ${addr.address}`);
      if (addr.mac) console.log(`     MAC: ${addr.mac}`);
    });
  }
}

function checkMemory() {
  const freeGB = os.freemem() / 1024 / 1024 / 1024;
  return freeGB > 4;
}

function checkAccess() {
  const mode = process.env.MODE || 'user';
  return mode === 'admin';
}

module.exports = {
  showSystemInfo,
  checkMemory,
  checkAccess
};
