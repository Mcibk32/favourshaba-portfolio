# Screenshots needed

Until a real screenshot exists, the site shows a clearly labelled **UI Concept** for that screen. To switch a screen over:

1. Take the screenshot from the real running application (not a mockup, flyer or generated image).
2. Save it as WebP: `public/projects/<slug>/<shot-id>.webp`
   - Desktop: about 1600 px wide, 16:10 ratio (e.g. 1600×1000), under about 250 KB.
   - Mobile: about 600 px wide, roughly 9:19 ratio (e.g. 600×1240), under about 150 KB.
3. In `data/site.ts`, add `'<slug>/<shot-id>'` to the `available` set. The badge changes to **Screenshot** and the alt text updates automatically.

Remove or blur any real customer data, tokens, emails or account numbers before saving.

| Project | File (`public/projects/…`) | What to capture |
|---|---|---|
| Checkscrow | `checkscrow/landing.webp` | Public landing page |
| | `checkscrow/dashboard.webp` | User dashboard (use a test account) |
| | `checkscrow/trade-room.webp` | A trade room with a test trade |
| | `checkscrow/payment.webp` | Wallet / funding screen |
| | `checkscrow/mobile-trade.webp` | Trade screen in the Expo mobile app |
| Jukwaa | `jukwaa/feed.webp`, `profile.webp`, `create-post.webp`, `communities.webp`, `mobile-feed.webp` | Main feed, profile, post composer, communities page, mobile feed |
| Aurelia Global | `aurelia-global/home.webp`, `visa.webp`, `study.webp`, `destinations.webp`, `consultation.webp` | Homepage, visa/travel page, study abroad, destinations, consultation form, as screenshots of the website itself. **Promotional flyers must not be used here.** |
| VoicePilot AI | `voicepilot-ai/dashboard.webp`, `assistant.webp`, `conversation.webp`, `call-controls.webp`, `settings.webp` | Dashboard, voice assistant, conversation, call controls, settings, from the running desktop app |

A project may use real screenshots for some screens and concepts for the rest; each image is labelled individually.
