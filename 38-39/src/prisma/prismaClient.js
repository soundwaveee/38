import { PrismaClient } from './generated/prisma/index.js'; // Сгенерированный клиент Prisma
import { PrismaPg } from '@prisma/adapter-pg';               // Адаптер для прямого подключения к PostgreSQL
import pg from 'pg';                                         // Драйвер pg

const { Pool } = pg; // Пул соединений PostgreSQL

// Создаём адаптер, передавая пул с настройками подключения из переменной окружения
const adapter = new PrismaPg(
  new Pool({
    connectionString: process.env.DATABASE_URL, // Строка подключения к БД
  }),
);

// Инициализируем PrismaClient с адаптером (без использования Prisma Accelerate)
const prisma = new PrismaClient({ adapter });
export default prisma;