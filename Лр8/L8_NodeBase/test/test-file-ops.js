const fileOps = require('../storage/file-ops');
const { getAllFilesSync } = require('../storage/project-cleaner');

console.log("Тест файловых операций\n");

fileOps.createDirSync('test-dir');
fileOps.writeFileSync('test-dir/test.txt', 'Hello 123 ABC');
console.log("Файл записан:", fileOps.readFileSync('test-dir/test.txt'));

fileOps.cleanFileSync('test-dir/test.txt');
console.log("После очистки:", fileOps.readFileSync('test-dir/test.txt'));

fileOps.copyFileSync('test-dir/test.txt', 'test-dir/copy.txt');
console.log("Файл скопирован");

console.log("\nВсе файлы проекта");
getAllFilesSync().forEach(f => console.log('  -', f));

console.log("\nТест завершён");
