import prisma from '../prisma/prismaClient.js';
import AppError from '../utils/appError.js';

// Вспомогательная функция: найти пользователя по supabaseId или выбросить ошибку
async function getUserBySupabaseId(supabaseId) {
    const user = await prisma.user.findUnique({ where: { supabaseId } });
    if (!user) throw new AppError('Пользователь не найден', 404);
    return user;
}

// Получить все сообщения комнаты, отсортированные по возрастанию даты
export async function getMessages(roomId) {
    const room = await prisma.room.findUnique({ where: { id: roomId } });
    if (!room) throw new AppError('Комната не найдена', 404);

    return prisma.message.findMany({
        where: { roomId },
        orderBy: { createdAt: 'asc' },
        include: { sender: { select: { id: true, name: true, email: true } } }, // Только нужные поля отправителя
    });
}

// Создать сообщение: проверить, что пользователь — участник комнаты, затем записать
export async function createMessage(roomId, supabaseId, content) {
    const user = await getUserBySupabaseId(supabaseId);

    // Проверяем членство (составной уникальный ключ userId + roomId)
    const member = await prisma.roomMember.findUnique({
        where: { userId_roomId: { userId: user.id, roomId } },
    });
    if (!member) throw new AppError('Вы не являетесь участником этой комнаты', 403);

    return prisma.message.create({
        data: { roomId, senderId: user.id, content },
        include: { sender: { select: { id: true, name: true, email: true } } },
    });
}