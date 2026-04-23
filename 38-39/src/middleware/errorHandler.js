// Глобальный middleware обработки ошибок Express (4 аргумента)
const errorHandler = (err, req, res, next) => {
    // Если ошибка операционная (ожидаемая, создана через AppError) —
    // возвращаем понятный клиенту ответ с соответствующим статусом
    if (err.isOperational) {
        return res.status(err.statusCode).json({
            status: "error",
            message: err.message,
        });
    }

    // Для неоперационных ошибок логируем подробности и отдаём общее сообщение
    console.error("Необработанная ошибка:", err);
    res.status(500).json({
        status: "error",
        message: "Что-то пошло не так. Пожалуйста, попробуйте позже.",
    });
};

export default errorHandler;