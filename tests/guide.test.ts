// Tests for the "How to buy USDT" guide + support auto-reply — run with: npm test
// Guide page (/guide) with numbered steps + video link; Buy + Support pages
// link to it; bot webhook auto-replies to support DMs with the video URL.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...parts: string[]) => join(ROOT, ...parts);
const src = (f: string) => readFileSync(p(f), 'utf8');

const VIDEO_URL = 'https://youtube.com/shorts/NIIZFQlR7A8?si=znLKwl2eey4W2vkK';

test('guide lib holds the exact video URL (single source of truth)', () => {
  const lib = src('src/lib/guide.ts');
  assert.ok(lib.includes(`GUIDE_VIDEO_URL`), 'lib must export GUIDE_VIDEO_URL');
  assert.ok(lib.includes(VIDEO_URL), 'lib must hold the exact YouTube Shorts URL including the si parameter');
});

test('guide page exists with all five steps, the Important note and the video link', () => {
  assert.equal(existsSync(p('src/app/guide/page.tsx')), true, 'src/app/guide/page.tsx must exist');
  const page = src('src/app/guide/page.tsx');
  for (const step of [
    'Open the app',
    'Choose the amount and your receive address',
    'Send the exact TRX amount',
    'Wait for confirmation',
    'Receive your USDT',
  ]) {
    assert.ok(page.includes(step), `guide page must include step: ${step}`);
  }
  assert.ok(page.includes('minimum 1000 USDT'), 'guide must state the 1000 USDT minimum');
  assert.ok(page.includes('19 confirmations'), 'guide must mention 19 confirmations');
  assert.ok(page.includes('TXID'), 'guide must mention submitting the TXID');
  assert.ok(page.includes('Orders tab'), 'guide must point to the Orders tab');
  assert.ok(page.includes('Important'), 'guide must have the Important note');
  assert.ok(page.includes('only TRX (TRON network)'), 'Important note must warn to send only TRX');
  assert.ok(page.includes('USDT (TRC20) address'), 'Important note must warn to use only TRC20 receive addresses');
  assert.ok(page.includes('GUIDE_VIDEO_URL'), 'guide page must use the shared video URL constant');
  assert.ok(page.includes('Watch video guide'), 'guide page must have a Watch video guide button');
  assert.ok(page.includes('TelegramGate'), 'guide page must sit behind the Telegram gate');
  assert.ok(page.includes('FooterMenu'), 'guide page must render the footer menubar');
  assert.ok(!page.toLowerCase().includes('referral'), 'guide must not mention referrals');
});

test('Buy page links to the guide', () => {
  const buy = src('src/app/page.tsx');
  assert.ok(buy.includes('href="/guide"'), 'Buy page must link to /guide');
  assert.ok(buy.includes('How to buy'), 'Buy page must show a How to buy link');
});

test('Support page shows the video guide card at the top', () => {
  const support = src('src/app/support/page.tsx');
  assert.ok(support.includes('GUIDE_VIDEO_URL'), 'Support page must use the shared video URL constant');
  assert.ok(support.includes('Watch video guide'), 'Support page must have a Watch video guide button');
  assert.ok(support.includes('href="/guide"'), 'Support page must link to the step-by-step guide');
  // The video card sits above the conversation card.
  assert.ok(
    support.indexOf('Watch video guide') < support.indexOf('Your conversation'),
    'video guide card must appear before the conversation on the Support page',
  );
});

test('webhook support-DM auto-reply contains the video link and admin forwarding is intact', () => {
  const webhook = src('src/app/api/webhook/route.ts');
  assert.ok(webhook.includes('GUIDE_VIDEO_URL'), 'webhook must use the shared video URL constant');
  assert.ok(webhook.includes('How to buy USDT'), 'auto-reply must mention the how-to-buy guide');
  assert.ok(
    webhook.includes("notifyAdmin(`💬 Support DM from"),
    'webhook must still forward support DMs to the admin',
  );
  assert.ok(
    webhook.includes("from('support_messages').insert"),
    'webhook must still store support messages',
  );
  assert.ok(
    webhook.includes('Thanks — your message was sent to support'),
    'auto-reply must still acknowledge the message',
  );
});

test('footer menubar is unchanged — no extra tab added for the guide', () => {
  const menu = src('src/components/FooterMenu.tsx');
  assert.ok(!menu.includes('/guide'), 'menubar must not gain a Guide tab (Buy + Support links are enough)');
  assert.ok(menu.includes("href: '/support'"), 'menubar must keep the Support tab');
});
