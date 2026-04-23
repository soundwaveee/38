import { z } from 'zod'; // Библиотека валидации схем (Zod)

// Схема для создания сообщения: поле content — непустая строка, не длиннее 2000 символов
export const createMessageSchema = z.object({
    content: z.string().min(1).max(2000),
});