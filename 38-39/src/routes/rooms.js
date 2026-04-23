import { Router } from 'express';
import * as roomController from '../controllers/roomController.js';
import authenticate from '../middleware/authenticate.js';     // Middleware проверки JWT
import { validate } from '../validators/auth.js';            // Универсальный валидатор
import { createRoomSchema } from '../validators/room.js';    // Схема создания комнаты

const router = Router();

// Публичные маршруты (без аутентификации)
router.get('/', roomController.getRooms);                 // Список всех комнат
router.get('/:id', roomController.getRoomById);           // Информация о комнате по ID

// Защищённые маршруты (только для авторизованных)
router.post('/', authenticate, validate(createRoomSchema), roomController.createRoom); // Создать комнату
router.delete('/:id', authenticate, roomController.deleteRoom);                        // Удалить комнату
router.post('/:id/join', authenticate, roomController.joinRoom);                      // Войти в комнату
router.delete('/:id/leave', authenticate, roomController.leaveRoom);                   // Покинуть комнату

export default router;