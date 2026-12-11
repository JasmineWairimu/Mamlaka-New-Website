# Mamlaka — Cloudflare quick tunnel (team preview)

Share via **Cloudflare quick tunnel** (`*.trycloudflare.com`).

## Live URL (2026-12-11)

https://rochester-motel-supports-lol.trycloudflare.com

Previous (expired): https://signed-corrections-estimates-stereo.trycloudflare.com
Previous (expired): https://modular-agencies-quotations-preparation.trycloudflare.com

- Home: add `#home`
- About: `#about`
- Products: `#products`

## Setup

1. Local app: `npm run dev` → `http://127.0.0.1:5173`
2. Tunnel (separate terminal, leave running):

   ```bash
   npm run share
   ```

   Requires [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/) on PATH (Windows: `C:\Program Files (x86)\cloudflared\cloudflared.exe`).

3. Copy the **new** `https://….trycloudflare.com` URL from the tunnel output and share it.

**Note:** The hostname changes every time you restart `cloudflared`. Update this file when you get a new URL.

## Binary

`C:\Program Files (x86)\cloudflared\cloudflared.exe`