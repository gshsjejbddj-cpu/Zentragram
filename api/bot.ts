import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.VITE_SUPABASE_ANON_KEY!
);

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN!;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(200).send('Zentragram Auth Bot OK');

  const update = req.body;

  if (update.message?.text?.startsWith('/start')) {
    const user = update.message.from;
    const chatId = update.message.chat.id;
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    // Генерируем постоянный виртуальный номер +888 на основе ID пользователя
    const rawNum = String(user.id).padStart(8, '0').slice(-8);
    const virtualPhone = +888 ${rawNum.slice(0, 4)} ${rawNum.slice(4, 8)};

    await supabase.from('auth_codes').insert({
      code,
      telegram_id: user.id,
      username: user.username || user_${user.id},
      full_name: [user.first_name, user.last_name].filter(Boolean).join(' '),
      avatar_url: virtualPhone,
    });

    const tgUrl = ['https://', 'api.telegram.org', '/bot', BOT_TOKEN, '/sendMessage'].join('');

    await fetch(tgUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: 👋 <b>Добро пожаловать в Zentragram!</b>\n\n📱 <b>Ваш номер телефона:</b>\n<code>${virtualPhone}</code>\n\n🔐 <b>Код подтверждения:</b>\n<code>${code}</code>\n\n<i>Нажмите на номер или код, чтобы скопировать их для входа.</i>,
        parse_mode: 'HTML',
      }),
    });
  }

  return res.status(200).json({ ok: true });
}
