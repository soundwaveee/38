import express from 'express';                  // Фреймворк Express
import helmet from 'helmet';                    // Защита HTTP-заголовков
import cors from 'cors';                        // Поддержка Cross-Origin Resource Sharing
import rateLimit from 'express-rate-limit';     // Ограничение частоты запросов
import config from './config.js';               // Конфигурация приложения (порты, CORS и др.)
import errorHandler from './middleware/errorHandler.js'; // Глобальный обработчик ошибок
import authRouter from './routes/auth.js';      // Маршруты аутентификации
import roomsRouter from './routes/rooms.js';    // Маршруты комнат
import messagesRouter from './routes/messages.js'; // Маршруты сообщений
import { swaggerUi, spec } from '../docs/swagger.js'; // Swagger UI и спецификация OpenAPI

const app = express();

// Настройка ограничения запросов: 100 запросов за 15 минут
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 минут
    max: 100,                 // максимум 100 запросов с одного IP
});

// Подключение middleware в порядке обработки запросов
app.use(helmet());                  // Устанавливает безопасные HTTP-заголовки
app.use(cors(config.cors));         // Настраивает CORS согласно конфигурации
app.use(express.json());            // Парсинг JSON в теле запросов

// Маршруты с ограничением частоты (только для auth)
app.use('/api/auth', limiter, authRouter);
// Публичные и защищённые маршруты комнат (лимитер не применяется глобально)
app.use('/api/rooms', roomsRouter);
// Вложенные маршруты сообщений (под /api/rooms, т.к. сообщения принадлежат комнатам)
app.use('/api/rooms', messagesRouter);

// Swagger-документация по пути /api/docs
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(spec));

// Глобальный обработчик ошибок (должен идти последним)
app.use(errorHandler);

export default app;