const { fetchData } = require('./modules/data-fetcher');
const { sortStringsByContent } = require('./modules/string-sorter');
const fileOps = require('./storage/file-ops');

async function main() {
  console.log("Использование модулей\n");

  console.log("1. Загрузка пользователей...");
  const result = await fetchData('https://jsonplaceholder.typicode.com/users');
  if (result.error) {
    console.error("Ошибка:", result.error);
    return;
  }

  console.log(`Загружено: ${result.data.length} пользователей\n`);

  console.log("2. Сортировка имён...");
  const names = result.data.map(u => u.name);
  const sortedNames = sortStringsByContent(names);
  console.log("Первые 5 имён:");
  sortedNames.slice(0, 5).forEach((name, i) => console.log(`${i + 1}. ${name}`));

  console.log("\n3. Создание структуры...");
  const dir = './users';
  await fileOps.createDirAsync(dir);

  const namesText = sortedNames.join('\n');
  const emailsText = result.data.map(u => u.email).join('\n');

  await fileOps.writeFileAsync(`${dir}/names.txt`, namesText);
  await fileOps.writeFileAsync(`${dir}/emails.txt`, emailsText);

  console.log("Файлы созданы:");
  console.log("  - users/names.txt");
  console.log("  - users/emails.txt");

  console.log("\nГотово");
}

main().catch(console.error);
