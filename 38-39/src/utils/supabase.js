import { createClient } from '@supabase/supabase-js'; // Официальный клиент Supabase
import config from '../config.js';                    // Конфигурация с URL и анонимным ключом

// Инициализируем клиент Supabase для взаимодействия с сервисами (Auth, Storage и др.)
const supabase = createClient(config.supabase.url, config.supabase.anonKey);

export default supabase;