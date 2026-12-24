# DeceptiScan

Paste checkout text into a React form and use the evidence cards to review urgency wording, recurring charges and interface choices. The Express API evaluates explicit rules. Use **Try an example** to see the workflow.

[Project article](https://www.linkedin.com/pulse/deceptiscan-how-machine-learning-can-flag-dark-patterns-vikash-kumar-tw7gc/) · [Workflow diagram](workflow.png)

## Getting started

```sh
git clone https://github.com/vikash-bytes/DECEPTISCAN.git deceptiscan
cd deceptiscan
```

Requires Node.js 22.12 or later and npm. From the cloned repository:

```sh
npm ci
npm test
npm run build
npm start
```

Open `http://127.0.0.1:3001`.

## Run with Nix

With Nix and a configured Nixpkgs channel, run these commands from the repository root. `shell.nix` uses the Nixpkgs revision selected by your environment.

```sh
nix-shell
npm ci
npm test
npm run build
npm start
```

## Packages and standalone use

This repository is a standalone application. Use the source checkout or source archive described below as the installation unit. Startup needs the local runtime and project dependencies. Google AI Ultra sign-in is unnecessary because the app makes no Google AI requests.

## Permissions and containerization

The image runs as a non-root user. The port mapping restricts access to the local machine.

```sh
docker build -t deceptiscan:local .
docker run --rm --cap-drop=ALL --security-opt=no-new-privileges -p 127.0.0.1:3001:3001 deceptiscan:local
```

The app needs read access to its files. Keep tokens and personal data out of the build context. The analyzer processes pasted text in memory.

## Development

Run `npm test` for the analyzer and `npm run build` for the frontend. Keep `npm start` running in one terminal and use `npm run dev` in another for Vite hot reload. Vite proxies `/api` to port 3001.

The local analyzer is a pure module. From a standalone checkout, you can import it into a Node ES module using the path to that checkout's `analyze.js`. The HTTP interface accepts JSON at `POST /api/analyze` with `text`, `preselected` and `hardToDecline`.

## Contributing

Fork the repository on GitHub, clone your fork and create a branch:

```sh
git switch -c docs/improve-setup
git status --short
```

Run the checks under **Development** before opening a pull request. Include the problem, what changed and how you tested it. For changes made with a coding agent, you can share a short, reviewed summary in the pull request. Include the goal, commands and test results. Remove credentials, private prompts, local paths and personal data from logs or screenshots.

## Release source and licensing

Use a verified commit SHA or an existing release tag to create a source archive:

```sh
git archive --format=zip --output=project-source.zip HEAD
```

You can replace `HEAD` with the release tag you verified. Extract the archive and follow **Getting started** or build the container. The release artifact described here is a source archive; the application runs with its documented runtime. Check the repository for a license before redistributing the code or derivatives.

## Supply-chain hardening

Install with `npm ci` to respect the committed lockfile. Review lockfile diffs and run `npm audit` when changing packages. Pin the base image by digest for reproducible production builds.
