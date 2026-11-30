'use client';

import TelegramGate from '../../components/TelegramGate';
import FooterMenu from '../../components/FooterMenu';
import { GUIDE_VIDEO_URL } from '@/lib/guide';

const STEPS = [
  {
    title: 'Open the app',
    body: 'Open @buy_usdt_now_bot in Telegram and tap “Buy USDT” to open the exchange app.',
  },
  {
    title: 'Choose the amount and your receive address',
    body: 'Choose how much USDT you want (minimum 1000 USDT) and enter your USDT (TRC20) receive address. Double-check the address — a wrong address means the USDT is lost.',
  },
  {
    title: 'Send the exact TRX amount',
    body: 'The app shows the exact TRX to pay at the live fixed rate. Send exactly that amount of TRX to the payment wallet address shown — or scan the QR code on the payment page.',
  },
  {
    title: 'Wait for confirmation — or submit your TXID',
    body: 'Wait for the payment to reach 19 confirmations on the TRON blockchain. To speed it up, paste your TRX transaction ID (TXID) in the app on the payment page.',
  },
  {
    title: 'Receive your USDT',
    body: 'The admin verifies the payment and sends USDT to your address. Track the status anytime on the Orders tab.',
  },
];

/**
 * GET /guide — "How to buy USDT" guide for users.
 * Numbered steps + video guide link, in the app's white + sky-blue theme.
 * Linked from the Buy page and the Support page. Not a footer menubar tab
 * (four tabs already fill the menubar).
 */
export default function GuidePage() {
  return (
    <TelegramGate>
      <div className="wrap">
        <div className="header">
          <div className="logo">
            <span className="trx">TRX</span> → <span className="usdt">USDT</span> Guide
          </div>
        </div>
        <p className="subtitle">How to buy USDT with TRX on this exchange — step by step.</p>

        <div className="card video-card">
          <h2><i className="fa fa-youtube-play" aria-hidden="true" /> Watch video guide</h2>
          <p className="hint" style={{ fontSize: 13, marginTop: 0 }}>
            Prefer video? Watch the full buying walkthrough on YouTube.
          </p>
          <a
            className="btn-primary"
            style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
            href={GUIDE_VIDEO_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            ▶ Watch video guide
          </a>
        </div>

        <div className="card">
          <h2>How to buy USDT</h2>
          {STEPS.map((s, i) => (
            <div key={i} className="guide-step">
              <span className="guide-num" aria-hidden="true">{i + 1}</span>
              <div>
                <b>{s.title}</b>
                <div className="hint" style={{ fontSize: 13, marginTop: 2 }}>{s.body}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="notice">
          <b>Important:</b> send <b>only TRX (TRON network)</b> to the payment
          address shown in the app — never send any other coin or token there.
          For receiving, use <b>only a USDT (TRC20) address</b> (starts with T).
          USDT sent to a wrong address cannot be recovered.
        </div>

        <a href="/" className="btn-ghost" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
          ← Back to Buy
        </a>
      </div>
      <FooterMenu />
    </TelegramGate>
  );
}
