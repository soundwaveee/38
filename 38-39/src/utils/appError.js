// Кастомный класс ошибок для операционных (ожидаемых) ошибок приложения
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        // Статус зависит от кода: 4xx — "fail", остальные — "error"
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        // Флаг, по которому глобальный обработчик отличает операционные ошибки
        this.isOperational = true;

        // Исключаем конструктор из стек-трейса для чистоты логов
        Error.captureStackTrace(this, this.constructor);
    }
}

export default AppError;