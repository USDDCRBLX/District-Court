// Script Property WEBHOOK = your Discord webhook URL. Never write the URL in this file.
function doPost(e) {
  const p = e.parameter, cache = CacheService.getScriptCache();
  const reply = ok => ContentService.createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON);
  if (p.website || !p.username || !p.link || cache.get('wait')) return reply(false);
  cache.put('wait', '1', 10); // one filing every 10 seconds, to slow spam
  const fields = ['username', 'case_number', 'parties', 'type', 'link', 'notes']
    .map(k => ({ name: k.replace('_', ' '), value: String(p[k] || '—').slice(0, 1000) }));
  const res = UrlFetchApp.fetch(PropertiesService.getScriptProperties().getProperty('WEBHOOK'), {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    payload: JSON.stringify({ embeds: [{ title: 'New filing', fields: fields }], allowed_mentions: { parse: [] } })
  });
  return reply(res.getResponseCode() < 300);
}
