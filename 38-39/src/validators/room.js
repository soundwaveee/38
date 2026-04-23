import { z } from 'zod'; // Библиотека валидации схем (Zod)

// Схема для создания комнаты: поле name — непустая строка, не длиннее 100 символов
export const createRoomSchema = z.object({
    name: z.string().min(1).max(100),
});