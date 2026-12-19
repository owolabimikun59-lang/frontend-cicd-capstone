# Todo App: Automated CI/CD Pipeline

![CI/CD](https://github.com/owolabimikun59-lang/frontend-cicd-capstone/actions/workflows/ci.yml/badge.svg)

A small vanilla JavaScript todo list (add, complete and delete tasks) with a complete GitHub Actions pipeline: lint, test, build, Docker image, and automated staging and production deployments.

- Production: https://owolabimikun59-lang.github.io/frontend-cicd-capstone/
- Staging: https://owolabimikun59-lang.github.io/frontend-cicd-capstone/staging/

## Project structure

- `src/` : the app (`index.html`, `style.css`, `app.js` for the DOM, `todo.js` for the logic)
- `test/` : automated tests
- `build.js` : copies `src/` to `dist/`
- `Dockerfile` : nginx:alpine image serving `dist/` on port 80
- `.github/workflows/ci.yml` : the pipeline

## Run locally

    npm install
    npm run lint
    npm test
    npm run build
    python3 -m http.server 8000 --directory dist

## Tests

`npm test` runs 6 tests with Node's built-in test runner (`node --test`). They cover adding (including trimming and empty input), toggling, removing, counting, and checking that the functions do not mutate their input.

## Pipeline

Triggers: push and pull request to `main` and `develop`.

The `ci` job runs these steps in order: checkout, set up Node.js 20, install dependencies, lint (ESLint), run tests, build, build the Docker image, smoke-test the container (`curl` against it), upload the build artifact. Any failing step stops the pipeline.

Deployment jobs use `needs: ci`, so they run only if CI passed:

- Push to `develop` runs `deploy-staging` (environment `staging`), publishing to `/staging/`.
- Push to `main` runs `deploy-production` (environment `production`), publishing to the site root.

## Docker

    npm run build
    docker build -t todo-frontend .
    docker run -d -p 8080:80 todo-frontend

The app is then available at http://localhost:8080. The container exposes port 80 and starts nginx in the foreground via `CMD`.

## Secrets management

- No credentials, API keys or tokens are stored in the repository.
- Deployments authenticate with GitHub's built-in `secrets.GITHUB_TOKEN`, scoped by the `permissions: contents: write` block in the deploy jobs only.
- `.env` and `.env.*` files are listed in `.gitignore` and `.dockerignore`.
- Any future sensitive value (for example a hosting provider token) belongs in Settings > Secrets and variables > Actions and is referenced as `${{ secrets.NAME }}`.

## Branching

`develop` is for integration and staging. `main` is production. Changes reach `main` through pull requests from `develop`.

## Screenshots

### Staging pipeline run (push to `develop`)
`ci` and `deploy-staging` pass; `deploy-production` is skipped.

![Staging pipeline run](screenshots/1-actions-staging-run.png)

### Production site
![Production site](screenshots/2-production-site.png)

### Staging site
![Staging site](screenshots/3-staging-site.png)

### Pipeline failing correctly
A deliberately broken test file makes `ci` fail on the lint step, and both deploy jobs are skipped.

![Failed run summary](screenshots/4-failed-pr.png)
![Failed lint step](screenshots/5-failed-step.png)
![Pull request closed without merging](screenshots/6-pr-closed.png)
