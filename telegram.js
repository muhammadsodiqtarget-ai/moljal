export async function sendTelegram(chatId, text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error('TELEGRAM_BOT_TOKEN is not set');
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
  });
  const j = await r.json();
  if (!j.ok) throw new Error(j.description || 'Telegram error');
  return j;
}

export function fmtNum(n, digits = 0) {
  return (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: digits }).replace(/,/g, ' ');
}

export function formatDailyReport(projectName, currency, day) {
  return [
    `📊 <b>${projectName}</b> — kunlik hisobot`,
    `📅 ${day.date}`,
    ``,
    `💸 Sarf: <b>${fmtNum(day.spend, 2)} ${currency}</b>`,
    `👁 Ko'rsatuvlar: <b>${fmtNum(day.impressions)}</b>`,
    `🖱 Bosishlar: <b>${fmtNum(day.clicks)}</b>  (CTR ${fmtNum(day.ctr, 2)}%)`,
    `🎯 Lidlar: <b>${fmtNum(day.leads)}</b>`,
    day.leads > 0 ? `💰 CPL: <b>${fmtNum(day.cpl, 2)} ${currency}</b>` : null,
  ].filter(Boolean).join('\n');
}
