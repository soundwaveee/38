import * as messageService from '../services/messageService.js'

// Получение сообщений (например, для чата/диалога с id из параметров)
export async function getMessages(req, res, next) {
    try {
        // Сервис получает все сообщения, связанные с идентификатором из URL
        const messages = await messageService.getMessages(req.params.id)
        res.status(200).json({ messages })
    } catch (error) {
        next(error)
    }
}

// Отправка нового сообщения
export async function createMessage(req, res, next) {
    try {
        // req.user.sub — id отправителя (добавляется middleware аутентификации)
        const message = await messageService.createMessage(
            req.params.id,        // ID чата / получателя
            req.user.sub,         // ID автора сообщения
            req.body.content      // Текст сообщения
        )
        res.status(201).json({ message })
    } catch (error) {
        next(error)
    }
}