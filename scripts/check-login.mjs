#!/usr/bin/env node
/**
 * Verifies a username + password against ADMIN_USERNAME / ADMIN_PASSWORD_HASH in .env.local.
 * Runs locally, prints no secrets.   npm run check:login
 */
import { existsSync, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { scryptSync, timingSafeEqual } from 'node:crypto';

const file = process.env.ENV_FILE || ['.env.local', '.env'].find(existsSync);
if (!file || !existsSync(file)) { console.log('✗ No .env.local found.'); process.exit(1); }
const env = {};
for (const raw of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const l = raw.trim(); const i = l.indexOf('=');
    if (!l || l.startsWith('#') || i < 1) continue;
    env[l.slice(0, i).trim()] = l.slice(i + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
}

function ask(q, hidden) {
    return new Promise((resolve) => {
        const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
        if (hidden) { const w = rl._writeToOutput; rl._writeToOutput = (s) => (s.includes(q) ? w.call(rl, s) : w.call(rl, '*')); }
        rl.question(q, (a) => { rl.close(); process.stdout.write('\n'); resolve(a); });
    });
}
const arg = (n) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : undefined; };

const username = arg('--username') ?? (await ask('Username: ', false));
const password = arg('--password') ?? (await ask('Password (hidden): ', true));
console.log(`\nTyped username: ${username.length} chars, ${/^[\x20-\x7e]*$/.test(username) ? 'plain Latin' : '⚠ contains NON-Latin characters (wrong keyboard layout?)'}`);
console.log(`Typed password: ${password.length} chars, ${/^[\x20-\x7e]*$/.test(password) ? 'plain Latin' : '⚠ contains NON-Latin characters (wrong keyboard layout?)'}  (expected length for Angelasabaadmin: 15)`);

const expectedUser = env.ADMIN_USERNAME ?? '';
console.log(`\n${username === expectedUser ? '✓' : '✗'} username ${username === expectedUser ? 'matches' : `does NOT match ADMIN_USERNAME in ${file} (it has ${expectedUser.length} chars)`}`);

const parts = (env.ADMIN_PASSWORD_HASH ?? '').split(':');
let passOk = false;
if (parts.length !== 6 || parts[0] !== 'scrypt') {
    console.log('✗ ADMIN_PASSWORD_HASH in the file is not in the expected format (must be one line starting with scrypt:).');
} else {
    const [, N, r, p, salt, hash] = parts;
    try {
        const key = scryptSync(password, Buffer.from(salt, 'base64url'), 64, { N: +N, r: +r, p: +p, maxmem: 256 * N * r });
        const expected = Buffer.from(hash, 'base64url');
        passOk = expected.length === 64 && timingSafeEqual(key, expected);
    } catch (e) { console.log('✗ hash could not be processed: ' + e.message); }
    console.log(`${passOk ? '✓' : '✗'} password ${passOk ? 'matches the hash' : 'does NOT match the hash'}  (hash length: ${env.ADMIN_PASSWORD_HASH.length} chars; the one I gave you is 126)`);
}
console.log(passOk && username === expectedUser ? '\nLogin data is correct. Restart "npm run dev" and use exactly these values.' : '\nSee the ✗ above.');
process.exit(passOk && username === expectedUser ? 0 : 1);