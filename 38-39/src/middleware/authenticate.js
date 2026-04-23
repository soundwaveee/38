import { createRemoteJWKSet, jwtVerify } from "jose"; // JWT-верификация с использованием JWKS
import config from "../config.js";                       // Конфигурация приложения (URL Supabase)
import AppError from "../utils/appError.js";            // Кастомный класс ошибок

// Создаём удалённый набор ключей JWKS, автоматически обновляется при необходимости
const JWKS = createRemoteJWKSet(
  new URL(`${config.supabase.url}/auth/v1/.well-known/jwks.json`),
);

// Ожидаемый издатель токенов (issuer) — Supabase Auth
const ISSUER = `${config.supabase.url}/auth/v1`;

// Middleware аутентификации
export default async function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  // Если заголовок отсутствует или начинается не с "Bearer " — ошибка 401
  if (!authHeader?.startsWith("Bearer ")) {
    return next(new AppError("Вы не авторизованы", 401));
  }

  // Извлекаем сам токен (убираем "Bearer " prefix)
  const token = authHeader.slice(7).trim();

  try {
    // Проверяем токен: подпись ключами из JWKS, issuer и audience
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: ISSUER,
      audience: "authenticated",
    });

    // Сохраняем расшифрованные данные пользователя в объект запроса
    req.user = payload;

    next(); // Передаём управление следующему middleware/обработчику
  } catch (err) {
    console.error("JWT verify error:", err?.message);
    return next(new AppError("Недействительный или истекший токен", 401));
  }
}