# HERSeason

**Care grows when we understand.** A responsive, interactive prototype for women aged 50+, their families and caregivers. It focuses on respectful awareness of menopause, bladder and bowel health, pelvic wellbeing, and family support.

## Run locally

Requires Node.js 22+.

```sh
npm install
npm run dev
```

This starts the Vite frontend and local Node API. Visit the URL shown in the terminal. Use `npm run build` to create a production bundle. The production server starts with `npm start` after building.

## Connect the Ask HERSeason API

1. Copy `.env.example` to `.env` in the project root.
2. Create a project API key in your AI provider dashboard and put it in `.env` as `GEMINI_API_KEY=...`. Keep the key private; never put it in React code or commit `.env`.
3. Leave `GEMINI_MODEL=gemini-3.5-flash-lite` or set another generateContent API model available to your account.
4. Stop and restart `npm run dev`. The Ask HERSeason page will show when the server has connected.

The browser sends the current question and selected audience role to the local backend only after the visitor confirms the privacy note. The backend retrieves up to three matching excerpts from the HERSeason learning library and sends those excerpts plus the question to the Gemini generateContent API. It returns the answer with the retrieved source links. The API key stays on the server. Requests use `store: false`; HERSeason does not save chat history. Gemini API access and usage may have separate billing and data-handling terms; check your provider settings before inviting users to enter real health information.

If no API key is set, the guide shows a setup message and sends no question to the model. A source-matched emergency rule bypasses the model for sudden new bladder or bowel control loss together with back pain, leg weakness, or numbness around the groin or bottom.

## Features

- Homepage with licensed Unsplash community photography.
- Family Awareness Hub with three interactive scenarios, answer explanations, a myth-versus-fact quiz and browser-local progress.
- Searchable Health Education Centre with filters, article details and source links.
- Role-aware Ask HERSeason guide with retrieved source excerpts, linked references, privacy consent and safe fallback behavior.
- Responsive layout, keyboard focus styles, larger-text toggle and no account requirement.

## Audience and product distinction

**Primary audience:** Women aged 50+ navigating midlife body changes. **Supporting audience:** Daughters, sons, partners, caregivers and community members who want to understand and support them.

HERSeason pairs women's health education with family awareness. The guide adapts its framing for women, family members or caregivers and cites material from the prototype's learning library. This makes the project's distinctive contribution shame-free understanding and practical, respectful support around concerns women may find hard to discuss.

## Content and safety

Educational copy is a starting point and needs review by qualified healthcare professionals before public release. The guide does not diagnose, prescribe or replace medical assessment. It uses a small keyword-retrieval library, not an independently verified medical knowledge base. Do not enter names, contact information, or real personal health details in this hackathon prototype. If deploying publicly, add production-grade abuse protection, privacy review, clinician review and monitoring before collecting real health queries.

## Photo credit

Hero image: [Age Cymru on Unsplash](https://unsplash.com/photos/elderly-women-sit-and-chat-together-indoors-KOwtOUBF-MU), free under the Unsplash License.

## Public health references used in demo content

- [NHS: Menopause symptoms](https://www.nhs.uk/conditions/menopause/symptoms/)
- [NHS: Urinary incontinence](https://www.nhs.uk/conditions/urinary-incontinence/)
- [NHS: Bowel incontinence](https://www.nhs.uk/conditions/bowel-incontinence/)
- [NHS: Sciatica urgent warning signs](https://www.nhs.uk/conditions/sciatica/)

## Not implemented

Authentication, real role permissions, cloud storage, workshop registration and a verified provider directory are not part of this hackathon frontend/API prototype.


API setup note: a configured key only confirms that the server found a key. The first Gemini request verifies model access and quota. The chat shows a helpful error if the key, project, model, or quota needs attention.
