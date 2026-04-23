import { Router } from 'express';                        // Роутер Express
import * as authController from '../controllers/authController.js';
import authenticate from '../middleware/authenticate.js'; // Middleware проверки JWT
import { validate, registerSchema, loginSchema } from '../validators/auth.js'; // Валидация схем

const router = Router();

// POST /register — регистрация с предварительной валидацией тела запроса
router.post('/register', validate(registerSchema), authController.register);

// POST /login — вход, также с валидацией
router.post('/login', validate(loginSchema), authController.login);

// POST /logout — выход, только для аутентифицированных пользователей
router.post('/logout', authenticate, authController.logout);

export default router;