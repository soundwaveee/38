import * as roomService from '../services/roomService.js'

// Получить список всех комнат
export async function getRooms(req, res, next) {
    try {
        const rooms = await roomService.getRooms()
        res.status(200).json({ rooms })
    } catch (error) {
        next(error)
    }
}

// Получить информацию о конкретной комнате по её ID
export async function getRoomById(req, res, next) {
    try {
        const room = await roomService.getRoomById(req.params.id)
        res.status(200).json({ room })
    } catch (error) {
        next(error)
    }
}

// Создать новую комнату (имя берётся из тела запроса, создатель — из токена)
export async function createRoom(req, res, next) {
    try {
        const room = await roomService.createRoom(req.body.name, req.user.sub)
        res.status(201).json({ room })
    } catch (error) {
        next(error)
    }
}

// Удалить комнату по ID, возвращает 204 No Content при успехе
export async function deleteRoom(req, res, next) {
    try {
        await roomService.deleteRoom(req.params.id)
        res.status(204).send()  // без тела ответа
    } catch (error) {
        next(error)
    }
}

// Войти в комнату (текущий пользователь добавляется в участники)
export async function joinRoom(req, res, next) {
    try {
        await roomService.joinRoom(req.params.id, req.user.sub)
        res.status(200).json({ message: 'Вы вошли в комнату' })
    } catch (error) {
        next(error)
    }
}

// Покинуть комнату
export async function leaveRoom(req, res, next) {
    try {
        await roomService.leaveRoom(req.params.id, req.user.sub)
        res.status(200).json({ message: 'Вы покинули комнату' })
    } catch (error) {
        next(error)
    }
}