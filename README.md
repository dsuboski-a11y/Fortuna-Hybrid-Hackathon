# Fortuna Hybrid — LaunchPilot

A Firebase-hosted browser prototype that turns five details into a standalone website, five-step launch checklist, outreach message, and reusable project JSON.

Live demonstration: https://fortuna-website-d0154.web.app/launch-pilot.html

## Run
Open `index.html` or `launch-pilot.html` in a browser, or visit the hosted demo. Enter a business name, intended audience, offer, desired outcome, and email; select **Create launch kit**. Download the resulting HTML and launch plan. The embedded preview may appear blank in some browsers; download HTML for inspection.

## Experimental AI integration
`ai-builder.html` contains optional local-only Ollama and browser LanguageModel API integration. `firebase-poc.html` contains Firebase AI Logic SDK integration experiments. **No verified successful Firebase AI Logic inference or hybrid fallback has been demonstrated.** Cloud inference remains intentionally disabled in `firebase-poc-config.js` pending operator authorization and entitlement verification. Deterministic launch-kit generation should not be represented as AI model inference.

## Source and privacy
This public repo contains only reviewed hackathon app files, not private Fortuna-AI infrastructure or service-account credentials. The Firebase Web API key was removed from the CURRENT public source snapshot following a GitHub secret-scanning alert; its previous value still exists in Git history, and the deployed browser application may expose its own Firebase configuration. Firebase Web API keys are client identifiers, not service-account secrets. Actual protection requires restrictions on the key's permitted APIs and web origins plus enforced Firebase App Check. The public code's missing key and disabled inference gate intentionally prevent public-source-only AI calls. This is not proof that the original key has been rotated, revoked or restricted. See [LICENSE](LICENSE). Hosting configuration targets the existing Firebase project. Never place GitHub secrets or Firebase service-account JSON files into this repository.

## Test example
Business: Harbour Trail Coaching. Audience: Busy professionals in Victoria considering a career change. Offer: One-on-one coaching to clarify career options and prepare for interviews. Outcome: A practical transition plan. Email: hello@example.com.

## Status
Firebase production Hosting deploy succeeded on November 30, 2026; browser preview and model-inference acceptance remain incomplete. The independently downloaded generated HTML rendered correctly. This repository is a scoped open-source snapshot of the hackathon application.
