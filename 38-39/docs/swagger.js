// Подключаем модуль для отдачи интерфейса Swagger UI через Express
import swaggerUi from "swagger-ui-express";

// Функция для синхронного чтения файлов (нужна, чтобы загрузить YAML-спецификацию)
import { readFileSync } from "fs";

// Библиотека для парсинга YAML в JavaScript-объект
import { load } from "js-yaml";

// Помогает преобразовать URL текущего модуля (import.meta.url) в путь файловой системы
import { fileURLToPath } from "url";

// Функции для работы с путями: получение директории, абсолютный путь, нормализация
import { dirname, resolve, normalize } from "path";

// В ESM-модулях нет глобальной переменной __dirname, создаём её вручную,
// преобразуя URL текущего файла в путь и беря из него директорию
const __dirname = dirname(fileURLToPath(import.meta.url));

// Формируем абсолютный путь к файлу openapi.yaml, который должен лежать
// в той же папке, что и данный модуль. resolve склеивает __dirname и имя файла
// и приводит путь к абсолютному (избавляемся от возможных "../")
const specPath = resolve(__dirname, "openapi.yaml");

// Дополнительная проверка безопасности: убеждаемся, что после нормализации
// результирующий путь начинается с директории нашего модуля.
// Это защита от "path traversal", когда в пути могли бы быть "../" и т.п.,
// хотя в данном случае specPath гарантированно внутри __dirname из-за resolve.
if (!normalize(specPath).startsWith(normalize(__dirname))) {
  // Если проверка не прошла — выбрасываем ошибку, загрузка останавливается
  throw new Error("Невозможно загрузить файл спецификации OpenAPI");
}

// Читаем содержимое openapi.yaml как строку в кодировке UTF-8,
// парсим её из YAML в объект JavaScript и сохраняем в переменную spec
const spec = load(readFileSync(specPath, "utf8"));

// Экспортируем swaggerUi (обычно он нужен для .serve() и .setup() в Express)
// и распарсенную спецификацию (передаётся в swaggerUi.setup(spec))
export { swaggerUi, spec };