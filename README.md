# Fortuna Hybrid — LaunchPilot

A Firebase-hosted browser prototype that turns five details into a standalone website, five-step launch checklist, outreach message, and reusable project JSON.

Live demonstration: https://fortuna-website-d0154.web.app/launch-pilot.html

## Run
Open `index.html` or `launch-pilot.html` in a browser, or visit the hosted demo. Enter a business name, intended audience, offer, desired outcome, and email; select **Create launch kit**. Download the resulting HTML and launch plan. The embedded preview may appear blank in some browsers; download HTML for inspection.

## Experimental AI integration
`ai-builder.html` contains optional local-only Ollama and browser LanguageModel API integration. `firebase-poc.html` contains Firebase AI Logic SDK integration experiments. **No verified successful Firebase AI Logic inference or hybrid fallback has been demonstrated.** Cloud inference remains intentionally disabled in `firebase-poc-config.js` pending operator authorization and entitlement verification. Deterministic launch-kit generation should not be represented as AI model inference.

## Source and privacy
This public repo contains only reviewed hackathon app files, not private Fortuna-AI infrastructure or service-account credentials. The Firebase Web API key is intentionally included in the browser Firebase SDK configuration, as Firebase documents such keys as public client configuration. A GitHub secret-scanning alert may flag this key by its syntax; the alert is not evidence by itself of compromised credentials. Actual protection requires Google Cloud API key application/API restrictions plus enforced Firebase App Check and Firebase security rules where relevant. Restriction settings have NOT been independently verified. Cloud inference remains disabled through the explicit approval guard. Never commit service-account JSON private keys, server secrets, debug tokens, or other confidential credentials. See [LICENSE](LICENSE). Hosting configuration targets the existing Firebase project. Never place GitHub secrets or Firebase service-account JSON files into this repository.

## Test example
Business: Harbour Trail Coaching. Audience: Busy professionals in Victoria considering a career change. Offer: One-on-one coaching to clarify career options and prepare for interviews. Outcome: A practical transition plan. Email: hello@example.com.

## Status
Firebase production Hosting deploy succeeded on November 30, 2026; browser preview and model-inference acceptance remain incomplete. The independently downloaded generated HTML rendered correctly. This repository is a scoped open-source snapshot of the hackathon application.
