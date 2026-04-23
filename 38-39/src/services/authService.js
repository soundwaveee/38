import supabase from '../utils/supabase.js';        // Клиент Supabase для аутентификации
import prisma from '../prisma/prismaClient.js';      // Prisma-клиент для работы с БД
import AppError from '../utils/appError.js';         // Кастомный класс ошибок

// Регистрация: создаёт учётную запись в Supabase Auth и запись пользователя в БД
export async function register(email, password, name) {
    // Регистрируем через Supabase
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw new AppError(error.message, 400);

    // Сохраняем пользователя в своей БД, связывая по supabaseId
    const user = await prisma.user.create({
        data: {
            supabaseId: data.user.id,  // ID из Supabase Auth
            email,
            name,
        },
    });

    return { user, session: data.session };
}

// Вход: аутентифицирует пользователя и возвращает сессию
export async function login(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new AppError('Неверный электронный адрес или пароль', 401);

    return { session: data.session };
}

// Выход: инвалидирует переданный токен доступа
export async function logout(accessToken) {
    const { error } = await supabase.auth.signOut(accessToken);
    if (error) throw new AppError(error.message, 400);
}