require('./config/env');

const studentData = {
  "Имя": process.env.STUDENT_NAME,
  "Фамилия": process.env.STUDENT_SURNAME,
  "Группа": process.env.GROUP_CODE,
  "Номер в списке": process.env.STUDENT_ID,
  "Режим доступа": process.env.MODE
};

console.log("Данные студента");
for (const [key, value] of Object.entries(studentData)) {
  console.log(`${key}: ${value}`);
}
console.log("-------------------------\n");

const system = require('./os-info/system');
system.showSystemInfo();

console.log("\nПроверка памяти");
const hasEnoughMemory = system.checkMemory();
console.log(`Свободной памяти > 4 ГБ: ${hasEnoughMemory ? 'Да' : 'Нет'}`);

console.log("\nПроверка доступа");
if (system.checkAccess()) {
  console.log("Доступ разрешён. Повторный вывод информации:");
  system.showSystemInfo();
} else {
  console.log("Доступ запрещён. Требуется режим 'admin'.");
}

const { encryptPasswords } = require('./modules/password-encrypt');
encryptPasswords();
