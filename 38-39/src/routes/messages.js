import { Router } from 'express';
import * as messageController from '../controllers/messageController.js';
import authenticate from '../middleware/authenticate.js';          // Проверка JWT
import { validate } from '../validators/auth.js';                 // Универсальный валидатор
import { createMessageSchema } from '../validators/message.js';   // Схема для сообщения

const router = Router();

// GET /:id/messages — получить все сообщения (требует аутентификации)
router.get('/:id/messages', authenticate, messageController.getMessages);

// POST /:id/messages — создать новое сообщение с валидацией тела запроса
router.post('/:id/messages', authenticate, validate(createMessageSchema), messageController.createMessage);

export default router;