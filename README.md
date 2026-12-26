# Short Hills Psych website

A Next.js 16 site with AI features built on Claude. No database, and no Vercel, GitHub or Supabase needed.

## See it on your computer

1. Install Node.js 22 or newer from https://nodejs.org
2. Open a terminal in this folder and run:

       npm install
       npm run dev

3. Open http://localhost:3000

## Turn on the live AI

Copy `.env.example` to `.env.local`, put your key after `ANTHROPIC_API_KEY=`, and restart.
Keys are created at https://platform.claude.com and usage is billed to your account there.
Without a key every AI feature still answers, using saved replies written into the site.
The key stays on the server. It is never sent to a visitor's browser.

The default model is Claude Opus 5.6, which needs Anthropic's standard 30-day data retention.
Set `ANTHROPIC_MODEL` to use another one.

| Feature | Where | Code |
|---|---|---|
| Practice assistant (chat) | Every page | `app/api/chat` |
| What's been going on? | Home, What we help with | `app/api/match` |
| First-visit card | Where to start | `app/api/plan` |
| Help me word this | Request a visit | `app/api/note` |
| Lines that sound like you | Home, What we help with | `app/api/match` |

Messages that suggest someone is at risk are caught in the browser and again on the server,
before the AI sees them, and show 911 and 988. The word list is in `lib/safety.ts`. It can miss things.

## Fill in the missing details

Open `lib/site.ts`. Anything set to `null` shows on the site as "to be added".

- Phone, email and office address
- Fees and accepted insurance
- Therapist photo: put it in `public/`, then set `photo: "/madiha.jpg"`
- License number, once the practice confirms it

Topics are in `lib/concerns.ts`, questions in `lib/faq.ts`, colours at the top of `app/globals.css`.

## The photos

The pictures in `public/room` were made with AI for this site. They show an example room, not the
real office, and the people in them aren't clients or staff. Replace a file with your own photo of the same name and it changes
everywhere. `room-off.jpg` is the same view as `room.jpg` with the lamps off, so replace both together.
The `.webp` files are cut-outs with a see-through background, so lettering and colour can sit behind them:
`couple`, `lamp`, `room-front` and `home-front`. Swap them only for other see-through images.

## Motion

Scroll reveals are in `components/Motion.tsx`: add `data-r="up"`, `"left"`, `"right"` or `"wipe"` to any
element. The room that opens up on the home page is `components/Room.tsx`. Its tappable things are listed at the top, with their
place on the photo in percent. The sideways panels are `components/Kinds.tsx` and the cards are `components/Deck.tsx`.
Movement tied to scrolling is in one block near the end of `app/globals.css`; browsers without it show the same pages standing still. Visitors can pause the drifting motion, and anyone whose device asks for
reduced motion gets a still site. The breathing minute is in `components/Breathe.tsx`.

## On a phone

Below 900 pixels the header gives way to a bar at the bottom of the screen with Menu, Ask AI and Request a visit
(`components/Dock.tsx`). The menu and the AI chat rise from the bottom and close when pulled down
(`components/useSheet.ts`). The room, the therapy panels and the cards are all swiped. The phone layout is the
`@media (max-width: 899px)` block in `app/globals.css`.

## Before it goes live

- Set `REQUEST_WEBHOOK_URL` so visit requests are delivered. Until then the form only prepares
  text to copy. Requests hold health-related contact details, so use a service that will sign a
  HIPAA agreement, and check the same for the AI.
- Have the practice review all wording, including the topic pages, and add its privacy policy.
- Remove the `robots` line in `app/layout.tsx` so search engines can find the site.
- The AI request limit is kept in memory (`lib/limit.ts`). Use a shared store if you run several servers.

To run it on any Node server: `npm run build`, then `npm start`.
