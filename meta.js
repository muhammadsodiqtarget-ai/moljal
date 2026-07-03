const GRAPH = 'https://graph.facebook.com/v19.0';

export function tokens() {
  try { return JSON.parse(process.env.META_TOKENS || '{}'); } catch { return {}; }
}

export async function listAccounts() {
  const t = tokens();
  const out = [];
  for (const [business, token] of Object.entries(t)) {
    try {
      const r = await fetch(`${GRAPH}/me/adaccounts?fields=name,account_id,account_status&limit=200&access_token=${encodeURIComponent(token)}`);
      const j = await r.json();
      if (j.error) { out.push({ business, error: j.error.message }); continue; }
      for (const a of j.data || []) {
        out.push({ business, id: `act_${a.account_id}`, name: a.name, status: a.account_status });
      }
    } catch (e) { out.push({ business, error: String(e) }); }
  }
  return out;
}

function extractLeads(actions) {
  if (!Array.isArray(actions)) return 0;
  let n = 0;
  for (const a of actions) {
    if (a.action_type === 'lead' || a.action_type === 'onsite_conversion.lead_grouped' || a.action_type === 'offsite_conversion.fb_pixel_lead') {
      n += Number(a.value) || 0;
    }
  }
  return n;
}

export async function dailyInsights(business, actId, since, until) {
  const t = tokens();
  const token = t[business];
  if (!token) throw new Error(`Token for business "${business}" not found`);
  const fields = 'spend,impressions,clicks,ctr,cpm,actions,date_start';
  const url = `${GRAPH}/${actId}/insights?level=account&time_increment=1&fields=${fields}&time_range=${encodeURIComponent(JSON.stringify({ since, until }))}&limit=200&access_token=${encodeURIComponent(token)}`;
  const r = await fetch(url);
  const j = await r.json();
  if (j.error) throw new Error(j.error.message);
  return (j.data || []).map((d) => {
    const leads = extractLeads(d.actions);
    const spend = Number(d.spend) || 0;
    return {
      date: d.date_start,
      spend,
      impressions: Number(d.impressions) || 0,
      clicks: Number(d.clicks) || 0,
      ctr: Number(d.ctr) || 0,
      cpm: Number(d.cpm) || 0,
      leads,
      cpl: leads > 0 ? spend / leads : 0,
    };
  });
}
