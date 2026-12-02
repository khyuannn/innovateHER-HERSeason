# HERSeason

**Understanding Her. Supporting Her. Caring for Her.**

Responsive women's health education and family-awareness frontend prototype.

## Modules

- Family Awareness Hub — interactive learning cards, family scenarios, quizzes and support guides.
- Women's Health Education Centre — searchable health articles, topic categories, myth-versus-fact, FAQs and bookmarks.
- AI Educational Assistant — frontend mock chat; live AI API is not connected yet.
- Role-aware navigation and browser-local demo progress.

## Run locally

Requires Node.js 22+.

```sh
npm install
npm run dev
```

Useful checks: `npm run lint`, `npm test`, `npm run build`.

## Prototype notes

Authentication, role permissions, cloud persistence, reviewer workflows and AI API calls require backend implementation before production. Keep AI provider keys on the server. The assistant should retrieve information only from reviewed, approved health references.

Health content requires review by qualified healthcare professionals before public release. HERSeason provides general education and does not diagnose, prescribe or replace personal medical advice.
