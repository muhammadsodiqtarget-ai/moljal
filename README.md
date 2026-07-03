# Mo'ljal — agentlik boshqaruv tizimi

Doska (kanban) · Kalendar · Dashboard · Meta Ads (jonli) · Jamoa · Telegram kunlik hisobot (cron 04:00 UTC = 09:00 Toshkent).

## Environment variables (Vercel → Settings → Environment Variables)
- ACCESS_PASSWORD — #Parol@Yoq#
- META_TOKENS — JSON: {EAAcNnahgIKwBRZBBwdRrOkiwmLTwumgCZCZCHZA5YawQHha25flS9FqOtZBD7h2BCKc4bytYB126810Dic6zH3LxpyP76fpfriQ5Nk1GZBVVE2j5rZAxsRrSZBwPZBHqb9lROh0Ib5lTOl8rL4ZAo4vuhZAvJMoUCdGP8Bj8NmEwgh5Jajcc0k9znRm5ADG4jSKAaZAktZBhOqOaRsYc9PZAJz3lqSZBt8XhCppQyCGtrhr3jnMoNc3UCZB773aQUQZDZD}
- TELEGRAM_BOT_TOKEN — 8704083321:AAEb8LPWwXeIK-hL0KYwffbBuVZ0QEyOx_Q
- CRON_SECRET — istalgan uzun tasodifiy satrlar (cron himoyasi)
- DATABASE_URL — Neon Postgres (Vercel Marketplace → Neon, bir bosishda ulanadi)

DATABASE_URL bo'lmasa sayt ishlayveradi, lekin ma'lumot deploy qayta ishga tushganda o'chadi — production uchun albatta ulang.
