import { z } from "zod";                         // Библиотека для валидации схем
import AppError from "../utils/appError.js";     // Кастомная ошибка приложения

// Универсальный middleware валидации: принимает Zod-схему, проверяет req.body
export function validate(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.body); // Безопасный парсинг (не выбрасывает исключений)

        if (!result.success) {
            // Если есть ошибки — берём первое сообщение и передаём в AppError (статус 400)
            return next(new AppError(result.error.errors[0].message, 400));
        }

        req.body = result.data; // Заменяем тело запроса очищенными/преобразованными данными
        next();
    };
}

// Схема для регистрации: email, пароль минимум 8 символов, имя опционально
export const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    name: z.string().min(1).optional(),
});

// Схема для входа: email и пароль минимум 8 символов
export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
});