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

    await supabase.from('auth_codes').insert({
      code,
      telegram_id: user.id,
      username: user.username || user_${user.id},
      full_name: [user.first_name, user.last_name].filter(Boolean).join(' '),
    });

    const tgUrl = ['https://', 'api.telegram.org', '/bot', BOT_TOKEN, '/sendMessage'].join('');

    await fetch(tgUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: 🔐 <b>Код для входа в Zentragram:</b>\n\n<code>${code}</code>\n\nНажмите на код, чтобы скопировать, и вставьте его на сайте.,
        parse_mode: 'HTML',
      }),
    });
  }

  return res.status(200).json({ ok: true });
}
