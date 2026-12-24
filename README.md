# DeceptiScan

A new implementation of the DeceptiScan portfolio project. Paste shopping-page text and mark interface choices you observed. The app explains each matching rule and suggests what to check before paying.

This version uses transparent text rules and manual interface observations. The earlier project article describes a Python-model design.

## Run locally

Requires Node.js 22.12 or newer and npm.

```sh
npm ci
npm test
npm run build
npm start
```

Open http://localhost:3001. For frontend development, start the server and run `npm run dev` in a second terminal. The frontend proxies API calls to port 3001.

## Implementation

- React provides the form and evidence cards.
- Express accepts JSON at `POST /api/analyze`. The fields are `text`, `preselected` and `hardToDecline`.
- The analyzer flags urgency wording, guilt-based declines, recurring charges and two user-observed interface choices.
- Analysis runs locally. The app has no external requests or database.

[Original project article](https://www.linkedin.com/pulse/deceptiscan-how-machine-learning-can-flag-dark-patterns-vikash-kumar-tw7gc/)

![Conceptual workflow for the earlier project](workflow.png)
