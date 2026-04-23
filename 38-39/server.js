// Загрузка переменных окружения из .env
import "dotenv/config";
// Импорт Express приложения
import app from "./src/app.js";
// Импорт конфигурации (порт и другие настройки)
import config from "./src/config.js";

// Функция запуска сервера
const startServer = async () => {
    try {
        // Запускаем сервер на указанном порту
        app.listen(config.port, () => {
            console.log(`Сервер запущен на порту http://localhost:${config.port}`);
            console.log(
                `Документация доступна на http://localhost:${config.port}/api/docs`,
            );
        });
    } catch (err) {
        // Логируем ошибку, если сервер не удалось запустить
        console.error("Не удалось запустить сервер:", err);
    }
};

// Запускаем сервер
startServer();