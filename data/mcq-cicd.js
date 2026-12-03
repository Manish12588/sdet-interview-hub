// ---- Section 0: Fundamentals
M("cicd",0,"What is Continuous Integration?","Merging code often with an automatic build and tests on every change",["Releasing once a quarter","Manual QA before each merge","Deploying only to production"],"Fast feedback while the change is fresh.");
M("cicd",0,"What is the difference between Continuous Delivery and Continuous Deployment?","Delivery needs a manual approval to release; Deployment releases automatically",["Delivery is automatic; Deployment is manual","They are identical","Deployment only applies to tests"],"Both keep every change releasable.");
M("cicd",0,"What is a build artifact?","The packaged, versioned output of a build, stored for deployment",["The source code","A Git branch","A test log only"],"Build once, promote the same artifact.");
M("cicd",0,"What does trunk-based development rely on?","Short-lived branches merged often, with feature flags",["Long-lived release branches","One developer per branch for months","No code review"],"Avoids painful merges.");
M("cicd",0,"Which is a CI/CD anti-pattern?","Rebuilding the artifact separately for each environment",["Building once and promoting","Pipeline as code","Running tests on every commit"],"Different builds mean you ship something you didn't test.");
// ---- Section 1: GitHub Actions
M("cicd",1,"Where do GitHub Actions workflow files live?",".github/workflows/",[".github/actions.yml","/ci/workflow.json","pipeline/ at the repo root"],"Every YAML file in that folder is a workflow.");
M("cicd",1,"Which feature runs the same job on several browsers or OSes?","strategy.matrix",["needs","env","concurrency"],"One job definition, many parallel runs.");
M("cicd",1,"How do you read a secret in a workflow?","${{ secrets.NAME }}",["$SECRET_NAME directly","${{ env.secrets }}","github.secret('NAME')"],"Secrets are masked in logs.");
M("cicd",1,"How do you make job B run after job A?","needs: A",["after: A","depends: A","wait: A"],"Without needs, jobs run in parallel.");
M("cicd",1,"How do you speed up dependency installation?","Cache dependencies (actions/cache or setup-node cache)",["Upload artifacts","Increase permissions","Use concurrency"],"Key the cache by the lock file hash.");
// ---- Section 2: Jenkins
M("cicd",2,"What is the root block of a declarative Jenkinsfile?","pipeline { }",["job { }","workflow { }","build { }"],"It contains agent, stages and post.");
M("cicd",2,"What is the role of the Jenkins controller vs agents?","The controller schedules jobs; agents run the builds",["Agents show the UI","They are the same","The controller compiles the code"],"Keep builds off the controller.");
M("cicd",2,"How do you trigger Jenkins automatically on a commit?","A webhook from the Git host (or SCM polling)",["Manual start only","Email the admin","Restart Jenkins"],"Webhooks are faster than polling.");
M("cicd",2,"Which step publishes test results trends in Jenkins?","junit",["echo","archive only","mail"],"It reads JUnit XML.");
M("cicd",2,"How do you let users choose values when starting a build?","A parameters { } block",["An options block only","A triggers block","The agent block"],"Use params.NAME in stages.");
// ---- Section 3: Docker
M("cicd",3,"What is the difference between an image and a container?","An image is a read-only template; a container is a running instance of it",["They are the same","A container is stored in a registry; an image runs","An image is a running instance"],"Like a class and an object.");
M("cicd",3,"Where is the official Playwright Docker image hosted?","mcr.microsoft.com/playwright",["docker.io/playwright/browser","node:alpine","ubuntu:latest"],"It has browsers and dependencies preinstalled.");
M("cicd",3,"What is the main benefit of a multi-stage build?","A smaller, safer final image",["Faster CPU","Encrypted images","More layers"],"Build in a big stage, copy only the result.");
M("cicd",3,"Which tool defines a multi-container test environment in one file?","Docker Compose",["Dockerfile only","docker commit","docker prune"],"docker compose up starts everything.");
M("cicd",3,"Chromium crashes in a container. A common fix is:","Use --ipc=host or a bigger --shm-size",["Reinstall Docker","Switch to Alpine","Disable all tests"],"Small /dev/shm crashes the browser.");
// ---- Section 4: Pipeline Design
M("cicd",4,"What does shift-left testing mean?","Testing earlier in the lifecycle",["Testing only in production","Testing less","Testing after release"],"Bugs found earlier cost less.");
M("cicd",4,"What is a quality gate?","A rule that must pass before the pipeline continues",["A Git branch","A type of server","A chat notification"],"Examples: coverage threshold, no critical vulnerabilities.");
M("cicd",4,"What is a canary deployment?","Releasing to a small share of users first and watching metrics",["Releasing to everyone at once","Switching two full environments","Only manual deployment"],"It limits the blast radius.");
M("cicd",4,"What is blue-green deployment?","Two identical environments; switch traffic from old to new",["Gradual percentage rollout","One environment updated in place","A rollback-free release"],"Rollback is switching back.");
M("cicd",4,"How should database migrations be handled in CD?","Versioned migrations (Flyway/Liquibase), backward compatible",["Manual SQL on prod","Drop tables first","Skip migrations"],"Use expand/contract to keep old and new code working.");
// ---- Section 5: Testing in CI/CD
M("cicd",5,"What does the test pyramid recommend?","Many unit tests, fewer API tests, few E2E tests",["Many E2E tests","Equal numbers of all","Only UI tests"],"Fast, cheap tests at the bottom.");
M("cicd",5,"What are post-deployment smoke tests for?","Quickly checking critical functions work after deploy",["Replacing all regression","Running before the build","Measuring code style"],"On failure, alert or roll back.");
M("cicd",5,"What is DAST?","Testing a running application for vulnerabilities (e.g. OWASP ZAP)",["Scanning source code statically","Scanning dependencies only","Scanning Dockerfiles"],"SAST scans code; DAST attacks the running app.");
M("cicd",5,"How can you keep E2E tests from slowing the pipeline?","Shard and parallelize, use API set-up, keep E2E for critical journeys",["Add sleeps","Run with one worker","Run all tests serially"],"Move the large regression to nightly.");
M("cicd",5,"What is SAST?","Scanning source code without running it",["Scanning the running app","Load testing","Monitoring"],"Examples: SonarQube, CodeQL.");
// ---- Section 6: Infrastructure
M("cicd",6,"What does Terraform do?","Declaratively provisions infrastructure",["Only configures installed software","Runs CI jobs","Executes UI tests"],"Ansible is more about configuring servers.");
M("cicd",6,"Where should pipeline secrets live?","In a secrets manager/vault, read at runtime",["In the repo","In the Dockerfile","In the README"],"Prefer short-lived tokens (OIDC).");
M("cicd",6,"What is GitOps?","Git holds the desired state and an agent syncs it to the cluster",["CI pushes with kubectl only","Deploys without Git","Manual changes in production"],"Examples: ArgoCD, Flux.");
M("cicd",6,"What is an ephemeral environment?","A temporary environment created per PR or run and destroyed afterwards",["A permanent production copy","A shared QA server","A local laptop only"],"No queueing for shared environments.");
M("cicd",6,"How should artifacts be versioned?","Immutable versions (semver + commit SHA)",["Overwrite 'latest' always","No tags","Delete after deploy"],"Never overwrite a released version.");
// ---- Section 7: Advanced
M("cicd",7,"What do feature flags give you?","Separate deployment from release with an instant off switch",["Faster compile","Replace tests","Database backups"],"Ship dark, enable later.");
M("cicd",7,"What is pull-based deployment?","An agent inside the cluster pulls desired state from Git",["CI connects and pushes to the cluster","Manual FTP upload","Emailing a zip"],"Safer: cluster credentials stay inside.");
M("cicd",7,"How do monorepo pipelines stay fast?","Path filters / affected-only builds with caching",["Build everything every time","Run one giant test","One pipeline per file"],"Only changed packages are built and tested.");
M("cicd",7,"How do you handle long-running tests without blocking merges?","Run them post-merge or nightly in a separate pipeline",["Block all merges","Delete them","Skip them"],"Keep PR checks fast.");
M("cicd",7,"What are deployment rings?","Staged audiences: internal first, then more users",["Parallel regions only","Different test types","Same environment copies"],"Each ring must be healthy before the next.");
// ---- Section 8: Tools comparison
M("cicd",8,"When might you choose Jenkins over GitHub Actions?","On-premise, full control or heavy custom plugins",["Public code on GitHub with no ops","You want zero maintenance","You need free hosted minutes"],"The trade-off is that you maintain it.");
M("cicd",8,"What is ArgoCD?","A GitOps continuous-delivery tool for Kubernetes",["A CI server for compiling","A test framework","A container registry"],"Often used with Jenkins/Actions for CI.");
M("cicd",8,"What is GitLab CI's main strength?","An integrated all-in-one platform (repo, CI, registry, security)",["Windows only","No YAML","Only plugins"],"Fewer tools to connect.");
M("cicd",8,"Self-hosted vs hosted runners: what is the trade-off?","Self-hosted gives network access and control, but you maintain it",["Hosted needs patching by you","Hosted can reach your intranet","No difference"],"Banks often use self-hosted for internal systems.");
M("cicd",8,"What is Tekton?","A Kubernetes-native framework for building CI/CD pipelines",["A Docker alternative","A test tool","A Git host"],"Tasks run as pods.");
// ---- Section 9: Scenarios
M("cicd",9,"A test passes locally but fails in CI. What is the best first step?","Compare environments and check logs/trace/screenshots",["Add retries and move on","Delete the test","Ignore it"],"Look for timing, data, timezone or browser differences.");
M("cicd",9,"A pipeline takes 45 minutes. What is the best approach?","Measure first, then cache, parallelize and move slow suites to nightly",["Buy faster laptops","Remove all tests","Run fewer commits"],"Fix the slowest stage first.");
M("cicd",9,"How should secrets be rotated?","Keep them in a manager and read at runtime so updates apply automatically",["Hardcode new ones","Email them","Commit them"],"Short-lived tokens reduce rotation pain.");
M("cicd",9,"50 PRs a day: what keeps the pipeline healthy?","Merge queue, parallelism, caching and autoscaled runners",["Disable CI","Manual merges","One runner"],"Keep main always green.");
M("cicd",9,"A third-party API is flaky in CI. What do you do?","Mock or use a sandbox, with contract tests",["Call production","Skip the tests","Retry forever"],"Keep a few real integration checks outside the critical path.");
