#!/usr/bin/env node
/**
 * Tests the REAL Supabase connection used by the admin login. Prints no secrets.
 *   npm run check:supabase
 */
import { existsSync, readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const file = process.env.ENV_FILE || ['.env.local', '.env'].find(existsSync);
if (!file || !existsSync(file)) { console.log('✗ No .env.local found. Run `npm run check:env` first.'); process.exit(1); }
const env = {};
for (const raw of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const l = raw.trim(); const i = l.indexOf('=');
    if (!l || l.startsWith('#') || i < 1) continue;
    env[l.slice(0, i).trim()] = l.slice(i + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
}
const url = env.NEXT_PUBLIC_SUPABASE_URL, anon = env.NEXT_PUBLIC_SUPABASE_ANON_KEY, svc = env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !svc) { console.log('✗ URL or SUPABASE_SERVICE_ROLE_KEY missing. Run `npm run check:env`.'); process.exit(1); }

let problems = 0;
const fail = (m) => { problems++; console.log('✗ ' + m); };
const ok = (m) => console.log('✓ ' + m);

// 1) Which kind of key is in SUPABASE_SERVICE_ROLE_KEY?
if (svc.startsWith('sb_publishable_')) fail('SUPABASE_SERVICE_ROLE_KEY contains the PUBLISHABLE key. Use the SECRET key (sb_secret_...) from Project Settings → API Keys.');
else if (svc === anon) fail('SUPABASE_SERVICE_ROLE_KEY is identical to the anon key. It must be the secret / service_role key.');
else if (svc.startsWith('sb_secret_')) ok('SUPABASE_SERVICE_ROLE_KEY is a secret key');
else {
    try {
        const role = JSON.parse(Buffer.from(svc.split('.')[1], 'base64url').toString()).role;
        role === 'service_role' ? ok('SUPABASE_SERVICE_ROLE_KEY is a service_role key') : fail(`SUPABASE_SERVICE_ROLE_KEY is a "${role}" key, not service_role. Copy the service_role/secret key.`);
    } catch { fail('SUPABASE_SERVICE_ROLE_KEY is not a recognised key format (expected sb_secret_... or a JWT).'); }
}

const db = createClient(url, svc, { auth: { persistSession: false, autoRefreshToken: false } });
const explain = (e) => {
    const m = `${e.code || ''} ${e.message || ''}`;
    if (/fetch failed|ENOTFOUND|network/i.test(m)) return 'cannot reach Supabase – check NEXT_PUBLIC_SUPABASE_URL (no typos, no trailing path) and your internet connection.';
    if (/invalid api key|JWT|apikey/i.test(m)) return 'Supabase rejected the key – it does not belong to this project URL, or it was rotated. Copy both again from the same project.';
    if (/PGRST205|42P01|schema cache|does not exist/i.test(m)) return 'the table does not exist – run supabase-schema.sql in this project\'s SQL Editor (check you are in the SAME project as the URL).';
    if (/42501|permission denied/i.test(m)) return 'permission denied – run the GRANT statements from the updated supabase-schema.sql (or re-run the whole file), and make sure the key is the SECRET key.';
    return 'unexpected error – send me this line.';
};

// 2) Can the server read every table?
for (const t of ['admin_sessions', 'news', 'erasmus_projects']) {
    const { error } = await db.from(t).select('*').limit(1);
    error ? fail(`read public.${t}: [${error.code || '-'}] ${error.message} → ${explain(error)}`) : ok(`read public.${t}`);
}

// 3) Exactly what login does: insert a session row, then delete it.
const hash = 'f'.repeat(64);
const ins = await db.from('admin_sessions').insert({ token_hash: hash, role: 'admin', expires_at: new Date(Date.now() + 60000).toISOString() });
if (ins.error) fail(`insert into admin_sessions (what login does): [${ins.error.code || '-'}] ${ins.error.message} → ${explain(ins.error)}`);
else {
    ok('insert into admin_sessions (what login does)');
    const del = await db.from('admin_sessions').delete().eq('token_hash', hash);
    del.error ? fail(`delete from admin_sessions: [${del.error.code}] ${del.error.message}`) : ok('delete from admin_sessions');
}

// 4) Storage bucket
const b = await db.storage.getBucket('school-media');
b.error ? fail(`storage bucket "school-media": ${b.error.message} → run supabase-schema.sql (it creates the bucket).`) : ok('storage bucket "school-media" exists');

console.log(problems ? `\n${problems} problem(s) found – fix the first ✗ above, then run this again.` : '\nEverything works. Restart "npm run dev" and log in.');
process.exit(problems ? 1 : 0);