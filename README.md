# HERSeason

**Care grows when we understand.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?logo=vercel&logoColor=white)](https://innovateher-herseason.vercel.app/)
[![Challenge Track](https://img.shields.io/badge/InnovateHER-Women's%20Health%20%26%20Wellness-78977D)](#5-challenge-track)

**Live website:** https://innovateher-herseason.vercel.app/  
**Demo video:** https://youtu.be/Kf5FsBFjULk  
**Source code:** https://github.com/khyuannn/innovateHER-HERSeason

HERSeason is a women's midlife health education and family-awareness web application designed primarily for women aged 50 and above, as well as their families and caregivers. It provides a welcoming space to learn about menopause, bladder and bowel health, pelvic well-being, and emotional well-being, while helping families understand how to offer respectful and practical support.

The project is built around a simple belief: **care grows when we understand.**

## The problem

Women experiencing midlife and later-life body changes may find it difficult to understand what is happening, know where to find clear information, or feel comfortable discussing sensitive concerns. Family members and caregivers may want to help but may not know how to start a conversation, respond with empathy, or respect a woman's privacy and choices.

When these conversations are avoided or misunderstood, women may feel embarrassed, isolated, or unsupported. Families also miss opportunities to provide informed and considerate care.

## Our solution

HERSeason brings women's health education and family awareness together in one accessible platform. It supports women in learning about their health and expressing their needs, while giving families and caregivers practical ways to listen, understand, and offer support without taking away a woman's independence or dignity.

## Features

### 1. Family Awareness Hub
- Interactive scenarios based on situations families may encounter when supporting women through midlife health changes.
- Explanations that encourage listening without judgement, respecting privacy, asking before helping, and supporting personal choices.
- Myth-versus-fact learning quiz to challenge common misconceptions.
- Browser-local learning progress.

### 2. Women's Health Education Centre
- Searchable educational library with topic filters and article pages.
- Topics include menopause, bladder and bowel health, pelvic health, and emotional well-being.
- Links to selected public health references, including NHS resources.
- Plain-language content designed to make sensitive health topics easier to understand and discuss.

### 3. Ask HERSeason — AI Learning Guide
- An AI-assisted learning experience for women aged 50+, family members, and caregivers.
- Audience-aware responses that adapt the framing of an answer to the selected role.
- Retrieves relevant excerpts from the HERSeason learning library before generating an answer with Google's Gemini API.
- Provides relevant source links and a fallback when the available library content cannot support an answer.
- Includes a privacy acknowledgement before a question is sent to the AI service.

### 4. Accessibility and usability
- Responsive layouts for different screen sizes.
- Keyboard focus styles.
- Larger-text toggle.
- No account requirement.
- Learning progress and preferences stored locally in the browser.

## Technology stack

### Frontend
- **React 18** — component-based user interface.
- **React DOM** — rendering the React application.
- **Vite 6** — development server and production build tooling.
- **JavaScript (ES modules)** — application logic and interactions.
- **HTML5 and CSS3** — page structure, responsive layout, and styling.
- **Lucide React** — interface icons.
- **Browser Local Storage** — saving learning progress and preferences on the user's device.

### Backend and AI
- **Node.js** — local API server and backend logic.
- **Google Gemini API** — AI-generated educational responses for Ask HERSeason.
- **Keyword-based retrieval** — matching questions against the prototype's educational content before requesting an AI response.
- **Environment variables** — keeping the Gemini API key on the server.

## 5. Challenge Track

**Selected InnovateHER track: Women's Health & Wellness**

HERSeason addresses the Women's Health & Wellness track by improving access to understandable, respectful health education for women aged 50 and above, particularly around midlife and later-life health topics that can be difficult to discuss.

The project focuses on:

- **Women's physical health education:** helping users learn about menopause, bladder and bowel health, and pelvic well-being through accessible educational content and public health references.
- **Emotional well-being and confidence:** creating a less judgemental learning space where women can better understand body changes and find language for sensitive conversations.
- **Family and caregiver awareness:** helping the people around women understand these changes, listen with empathy, respect privacy, and offer appropriate support.
- **AI-assisted health learning:** using Ask HERSeason to explain information from the prototype's learning library in plain, audience-aware language, while providing source links and acknowledging when the library cannot support an answer.

HERSeason is an educational awareness and support tool. It does not diagnose medical conditions or replace professional healthcare. Its goal is to help women feel more informed and supported, and to help families become more understanding partners in their well-being.

## Run locally

### Requirements
- Node.js 22 or later.
- npm.

### Installation

```bash
git clone https://github.com/khyuannn/innovateHER-HERSeason.git
cd innovateHER-HERSeason
npm install
```

### Start the application

```bash
npm run dev
```

This starts the local development setup. Open the URL printed in the terminal.

### Build for production

```bash
npm run build
```

The compiled frontend is generated in the `dist/` directory.

To start the included production Node.js server after building:

```bash
npm start
```

## Gemini API configuration

1. Copy `.env.example` to `.env` in the project root.
2. Create an API key in Google AI Studio.
3. Add the key to `.env`:

   ```env
   GEMINI_API_KEY=your_api_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```

4. Restart the development server.

Keep `.env` private. Never place the API key in frontend code or commit `.env` to GitHub.

The local Ask HERSeason flow sends a question and selected audience role to the backend only after the visitor acknowledges the privacy note. The backend retrieves up to three matching excerpts from the HERSeason learning library and sends those excerpts with the question to the Gemini `generateContent` API. The response is returned with retrieved source links.

A configured API key only confirms that a key is present. The first Gemini request checks whether the key, project, model access, and available quota can complete a request.

## Vercel deployment

The HERSeason frontend is deployed on Vercel:

**https://innovateher-herseason.vercel.app/**

The project is configured for a Vite frontend deployment. The expected Vercel build settings are:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

### Ask HERSeason API deployment status

The local prototype uses a custom Node.js server (`server.js`) for its API routes. A Vite frontend deployment on Vercel does not automatically execute that custom server.

To make Ask HERSeason available through the deployed Vercel website, the backend API must be deployed as Vercel-compatible serverless functions (for example, `/api/status` and `/api/ask`) or hosted as a separate backend service. The Gemini key must be configured as a server-side Vercel environment variable named `GEMINI_API_KEY`; it must never be exposed through a `VITE_` variable.

**Deployment note:** The Vercel link above confirms the hosted frontend. The hosted AI assistant should only be described as live after the serverless API or separate backend has been deployed and the `/api/status` and `/api/ask` endpoints have been tested successfully.

## Content, privacy, and safety

- HERSeason is an educational prototype, not a medical service.
- It does not diagnose conditions, prescribe treatment, or replace advice from qualified healthcare professionals.
- The AI guide uses a small keyword-retrieval library. It is not an independently verified medical knowledge base.
- Do not enter names, contact details, or real personal health information into this hackathon prototype.
- The prototype's local chat flow does not save chat history in HERSeason. Questions sent to Gemini are subject to Google's API terms and data-handling practices.
- Before real-world use, the project needs qualified clinical review of educational content, a privacy and security review, stronger abuse protection, and ongoing monitoring.

## Public health references used in demo content

- [NHS: Menopause symptoms](https://www.nhs.uk/conditions/menopause/symptoms/)
- [NHS: Urinary incontinence](https://www.nhs.uk/conditions/urinary-incontinence/)
- [NHS: Bowel incontinence](https://www.nhs.uk/conditions/bowel-incontinence/)
- [NHS: Sciatica](https://www.nhs.uk/conditions/sciatica/)

## Photo credit

The homepage hero image is credited in the website to **Age Cymru / Unsplash**. Please retain the image credit when redistributing the project and verify the applicable image licence and attribution details.

## Not implemented / future improvements

The following are outside the scope of this hackathon prototype:
- User authentication and real role-based permissions.
- Cloud-based user accounts or synchronised learning progress.
- Workshop registration.
- A verified healthcare provider directory.
- Clinician-reviewed or clinically validated medical guidance.
- Production-grade monitoring and privacy controls for real health-related use.

## Acknowledgements

- Google Gemini API for the AI-assisted learning guide.
- NHS public health pages used as references in selected demo content.
- Unsplash / Age Cymru for the credited homepage photography.
- React, Vite, Node.js, and Lucide React open-source projects.

Built for the **InnovateHER** hackathon — **Women's Health & Wellness** track.
