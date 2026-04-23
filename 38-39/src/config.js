import 'dotenv/config'; // Загружает переменные окружения из .env файла

const config = {
    // Порт сервера (по умолчанию 3000)
    port: process.env.PORT || 3000,

    // Настройки подключения к Supabase
    supabase: {
        url: process.env.SUPABASE_URL,               // URL проекта Supabase
        anonKey: process.env.SUPABASE_ANON_KEY,       // Анонимный (публичный) ключ API
    },

    // Настройки CORS (междоменных запросов)
    cors: {
        origin: process.env.CORS_ORIGIN || 'http://localhost:5173', // Разрешённый источник (по умолчанию Vite dev server)
        credentials: true, // Разрешить передачу куки и заголовков авторизации
    },

    // Текущее окружение (development/production)
    nodeEnv: process.env.NODE_ENV || 'development',
};

export default config;