#!/usr/bin/env node
/**
 * Generates the value for ADMIN_PASSWORD_HASH.
 *   npm run admin:hash                       (asks for the password; typing is hidden)
 *   npm run admin:hash -- --password "..."   (non-interactive; the password stays in shell history)
 * Algorithm/format must stay in sync with src/lib/auth/password.ts (covered by a unit test).
 */
import { randomBytes, scrypt } from 'node:crypto';
import { createInterface } from 'node:readline';

const N = 2 ** 15, r = 8, p = 1, KEYLEN = 64;

/** Asks several hidden questions in ONE readline session. */
function askHidden(questions) {
    return new Promise((resolve) => {
        const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
        const write = rl._writeToOutput;
        let showing = true;
        rl._writeToOutput = (s) => (showing ? write.call(rl, s) : write.call(rl, ''));
        const answers = [];
        const next = () => {
            if (answers.length === questions.length) { rl.close(); process.stdout.write('\n'); return resolve(answers); }
            showing = true;
            rl.question(questions[answers.length], (a) => { answers.push(a); next(); });
            showing = false; // everything typed after the prompt text is hidden
        };
        next();
    });
}

const flag = process.argv.indexOf('--password');
let password = flag > -1 ? process.argv[flag + 1] : undefined;
if (!password) {
    const [first, again] = await askHidden(['Admin password: ', '\nRepeat password: ']);
    if (first !== again) { console.error('\nPasswords do not match.'); process.exit(1); }
    password = first;
}
if (!password || password.length < 10) { console.error('Use a password of at least 10 characters.'); process.exit(1); }

const salt = randomBytes(16);
scrypt(password, salt, KEYLEN, { N, r, p, maxmem: 256 * N * r }, (err, key) => {
    if (err) { console.error(err); process.exit(1); }
    console.log(`\nADMIN_PASSWORD_HASH=scrypt:${N}:${r}:${p}:${salt.toString('base64url')}:${key.toString('base64url')}`);
});