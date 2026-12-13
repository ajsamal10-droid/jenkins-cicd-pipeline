# jenkins-cicd-pipeline — Simple Jenkins CI/CD Pipeline

**DevOps Internship – Task 2:** Create a simple Jenkins pipeline to build, test and deploy an application using Docker.

```
git commit ──► Jenkins (poll SCM) ──► Checkout ──► Build ──► Test ──► Deploy
                                                   docker     npm     docker run
                                                   build      test    on port 3001
```

## Project structure

```
├── Jenkinsfile          # Declarative pipeline (the deliverable)
├── app.js / index.js    # Sample Node.js (Express) app: / and /health
├── test/app.test.js     # Tests (node:test)
├── Dockerfile           # node:20-alpine image
├── package.json
└── screenshots/         # Jenkins dashboard / stage view / app running
```

## Tools
Jenkins (LTS), Docker, Node.js 20, Git/GitHub

## Pipeline stages (Jenkinsfile)
| Stage | What it does |
|---|---|
| Checkout | Pulls the latest code from GitHub |
| Build | `docker build` the image, tagged with the build number and `latest` |
| Test | Runs `npm ci && npm test` inside a `node:20-alpine` container |
| Deploy | Removes the old container, starts the new one on port 3001, checks `/health` |

**Trigger:** `pollSCM('H/2 * * * *')` — Jenkins checks the repo every 2 minutes and runs the pipeline when there is a new commit.

## How I set it up
1. Installed Docker Desktop and Jenkins LTS (`brew install jenkins-lts`) on my Mac, started Jenkins and opened http://localhost:8080.
2. Unlocked Jenkins, installed the suggested plugins and created an admin user.
3. Created a new item: **Pipeline** named `jenkins-demo-app`.
4. Under *Pipeline*, chose **Pipeline script from SCM → Git**, pasted this repo URL, branch `*/main`, script path `Jenkinsfile`.
5. Ticked **Poll SCM** (schedule `H/2 * * * *`) so each new commit triggers a build.
6. Clicked **Build Now**, then pushed a change and watched Jenkins start a new build automatically.
7. Opened http://localhost:3001 to see the deployed app.

## Run the app without Jenkins
```bash
npm install && npm test && npm start     # http://localhost:3000
docker build -t jenkins-demo-app . && docker run -p 3000:3000 jenkins-demo-app
```

## Screenshots
See the `screenshots/` folder.

---

## Interview questions

**1. What is Jenkins, and how is it used in CI/CD?**
Jenkins is an open-source automation server. It watches a repository, and when code changes it automatically builds, tests and deploys the application using a pipeline. This catches bugs early and removes manual release steps.

**2. What is a Jenkinsfile?**
A text file, stored in the project repo, that defines the pipeline as code (stages and steps). Keeping it in Git means the pipeline is versioned and reviewed like any other code.

**3. How do you create and configure Jenkins pipelines?**
Install Jenkins and plugins → create a new *Pipeline* job → point it to a Git repo and the Jenkinsfile (Pipeline script from SCM) → configure a trigger (webhook or Poll SCM) → add credentials for registries/servers if needed → run *Build Now* and check the Stage View and console output.

**4. What are some common stages in a Jenkins pipeline?**
Checkout, Build, Test, (Code analysis / Security scan), Package (e.g. Docker image), Push to registry, Deploy (staging/production), and Notify.

**5. What is the difference between a declarative and scripted pipeline?**
Declarative uses a structured `pipeline { agent, stages, steps, post }` syntax — simpler, with built-in validation; this project uses it. Scripted is Groovy-based (`node { ... }`), more flexible and powerful but more complex and less strictly structured.
