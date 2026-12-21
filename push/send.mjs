// Sends the hourly "Jak energia?" reminder to every subscription in PUSH_SUB.
// Runs from .github/workflows/remind.yml. Carries no user data.
import webpush from 'web-push';

const tz = process.env.TZ_NAME || 'Europe/Warsaw';
const from = Number(process.env.REMIND_FROM || 9);
const to = Number(process.env.REMIND_TO || 22);
const force = process.env.FORCE === 'true';
const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', hour12: false }).format(new Date()));

if (!force && (hour < from || hour > to)) {
  console.log(`Hour ${hour} outside ${from}-${to} in ${tz}, skipping.`);
  process.exit(0);
}
if (!process.env.PUSH_SUB) { console.log('PUSH_SUB secret not set yet, nothing to send.'); process.exit(0); }

let subs = JSON.parse(process.env.PUSH_SUB);
if (!Array.isArray(subs)) subs = [subs];
webpush.setVapidDetails('mailto:noreply@example.com', process.env.VAPID_PUBLIC, process.env.VAPID_PRIVATE);

const hh = String(hour).padStart(2, '0');
const payload = JSON.stringify({ title: 'Jak energia?', body: `Zapisz godzinę ${hh}:00. Jedno dotknięcie wystarczy.` });
let failed = 0;
for (const s of subs) {
  try { await webpush.sendNotification(s, payload, { TTL: 1800, urgency: 'normal' }); console.log('sent'); }
  catch (e) { failed++; console.log('failed', e.statusCode, e.body); }
}
if (failed === subs.length) process.exit(1);
