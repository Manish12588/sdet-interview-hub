// ---- Section 0: Fundamentals
M("ai",0,"What are self-healing tests?","Tests that try alternative attributes when a locator fails",["Tests that rewrite the application","Tests that skip failures","Tests that fix production bugs"],"Healed locators should be reported for review.");
M("ai",0,"What does predictive test selection do?","Predicts which tests are most likely to fail for a change and runs them first",["Picks tests randomly","Always runs all tests","Runs the fewest tests only"],"Keep nightly full runs as a safety net.");
M("ai",0,"AI-assisted vs autonomous testing?","Assisted: human drives, AI suggests. Autonomous: AI acts largely on its own",["They are the same","Assisted means no human","Autonomous needs more humans"],"Most real use today is assisted.");
M("ai",0,"What is the biggest risk of AI in testing?","Trusting hallucinated or weak output without review",["It is too cheap","It is too fast","There is no risk"],"Always verify and review.");
M("ai",0,"What does visual AI testing do?","Compares screenshots like a human, ignoring noise",["Reads source code","Generates test data","Manages databases"],"Examples: Applitools, Percy.");
// ---- Section 1: Tools
M("ai",1,"What is Applitools mainly used for?","Visual AI validation",["Load testing","CI server","Databases"],"It catches layout and content problems.");
M("ai",1,"What does GitHub Copilot do for test code?","Suggests code in the editor as you type",["Runs the tests","Hosts browsers","Manages pipelines"],"Review every suggestion.");
M("ai",1,"What are Mabl and Testim known for?","Low-code testing with self-healing",["Only unit testing","Only performance","Hardware"],"Good for teams starting automation.");
M("ai",1,"How should you choose an AI testing tool?","Pilot it with metrics, considering team skills and cost",["Pick the newest","Pick the cheapest","Follow hype"],"Measure maintenance saved.");
M("ai",1,"What is a good way to use ChatGPT/Claude for a failing test?","Paste the error and relevant code and ask for likely causes, then verify",["Share production secrets","Accept the first answer unverified","Ask without context"],"Mask secrets and data.");
// ---- Section 2: Test generation
M("ai",2,"How should AI-generated tests be validated?","Run them and break the feature on purpose to see them fail",["Trust them","Count lines","Ignore them"],"A test that never fails has no value.");
M("ai",2,"What is the best test data approach with AI?","Synthetic, privacy-safe data",["Copy production","Use real customers","Unlimited personal data"],"Follow GDPR.");
M("ai",2,"What is fuzzing?","Sending random or malformed input to find crashes and vulnerabilities",["Checking UI colours","Load testing","Writing docs"],"AI can guide inputs to reach more code.");
M("ai",2,"What can AI generate from an OpenAPI spec?","Valid, invalid and auth test requests per endpoint",["UI designs","CSS","Infrastructure"],"Humans add business rules.");
M("ai",2,"A key risk of AI-generated tests is:","Weak assertions or tests that mirror the bug",["They are too many","They are too slow","There is no risk"],"Review the assertions.");
// ---- Section 3: Maintenance
M("ai",3,"How should flaky tests be handled?","Quarantine in a non-blocking suite with an owner, then fix",["Delete them","Ignore them","Auto-pass them"],"Track a flakiness score.");
M("ai",3,"What is change impact analysis?","Predicting which areas a change can affect",["Formatting code","Measuring speed","Writing docs"],"It focuses testing on risky areas.");
M("ai",3,"How do you measure ROI of AI maintenance?","Compare maintenance hours before and after against tool cost",["Count the number of tests","Tool popularity","Lines of code"],"Pilot for 2-3 months.");
M("ai",3,"What is a risk of self-healing?","Silently healing onto the wrong element",["It is too slow","It always fails","There is no risk"],"Log and review heals.");
M("ai",3,"Smart test selection uses:","Code changes and test history",["Random seeds","Font sizes","Developer names only"],"Run high-value tests first.");
// ---- Section 4: LLMs & Copilots
M("ai",4,"What makes a good prompt for test code?","Role, context, framework, constraints and output format",["Just 'write test'","Only emoji","Pasting secrets"],"Specific briefs give better results.");
M("ai",4,"What is few-shot prompting?","Giving an example, then asking for similar output",["No examples","Very long prompts","Random prompts"],"Show one sample test, then ask for the next.");
M("ai",4,"A top security concern with AI assistants is:","Leaking proprietary code or secrets to external services",["Typing speed","Colours","None"],"Use approved enterprise tools.");
M("ai",4,"What should you give an AI to debug a failing test?","The stack trace, the code and environment details",["Only 'it doesn't work'","Nothing","A desktop screenshot only"],"Ask for causes and ways to verify.");
M("ai",4,"How do you get repeatable mock data?","Ask for a Faker-based generator script",["Static data from memory","Copy production","Random each time with no seed"],"Scripts can be reused.");
// ---- Section 5: AI in CI/CD
M("ai",5,"How can AI help with automated rollback?","Compare live metrics to a baseline and trigger rollback on deviation",["Read code only","Write tests","Rename branches"],"Needs well-tuned thresholds.");
M("ai",5,"What is AIOps?","Applying AI to IT operations data (logs, metrics, alerts)",["A test tool","A Jenkins plugin","A cloud vendor"],"It reduces alert noise.");
M("ai",5,"How does AI find root causes of CI failures?","Clusters logs and correlates them with commits and events",["Deletes logs","Reruns forever","Hides errors"],"It summarises likely cause.");
M("ai",5,"A build-failure prediction model might use:","Change size, files touched and history",["Weather","Font colours","Nothing"],"Risky changes get extra checks.");
M("ai",5,"How do you measure AI effectiveness in a pipeline?","Before/after pipeline time and escaped defects",["Number of prompts","Vendor claims","Likes"],"Compare to a baseline.");
// ---- Section 6: Bug detection
M("ai",6,"What is anomaly detection?","Learning normal behaviour and flagging deviations",["Fixed assertions only","Manual review only","Compiling code"],"It finds issues without a pre-written assertion.");
M("ai",6,"How does AI detect duplicate bug reports?","Semantic similarity of the text",["Exact match only","Random choice","By date"],"Saves triage time.");
M("ai",6,"What does defect prediction use?","Code complexity, change frequency and past bugs",["Variable colours","Font size","File length only"],"It gives probabilities, not certainty.");
M("ai",6,"How does AI detect visual bugs?","Computer vision on screenshots",["Reading logs","DB queries","Network traces"],"It spots overlaps and clipped text.");
M("ai",6,"AI-powered exploratory testing means:","An agent explores the app while humans guide and judge the findings",["It replaces all testers","It only records clicks","It only runs unit tests"],"Findings become regression tests.");
// ---- Section 7: Strategy & Ethics
M("ai",7,"What is bias testing?","Checking whether the system treats groups fairly",["Checking speed","Checking colours","Checking cost"],"Compare outcomes across groups.");
M("ai",7,"How do you test a chatbot?","Paraphrases, multi-turn context, safety and injection attempts",["One exact string","Speed only","Nothing"],"Use scored evaluation sets.");
M("ai",7,"What is the role of human oversight?","Humans review, approve and remain accountable",["AI decides alone","None","Only legal"],"AI is a helper.");
M("ai",7,"How should data privacy be handled with AI tools?","Mask or anonymise data and use approved tools",["Paste production data","Share keys","Ignore GDPR"],"Prefer synthetic data.");
M("ai",7,"What does testing an ML model include?","Accuracy metrics, robustness, bias and drift",["Only UI checks","Only load tests","Only unit tests of code"],"Monitor drift in production.");
// ---- Section 8: Performance & Security
M("ai",8,"How can AI help predict performance bottlenecks?","Forecasting from metrics and load test results",["Compiling code","Formatting","Nothing"],"It can predict saturation points.");
M("ai",8,"What is adversarial testing?","Feeding tricky or malicious inputs to make an AI fail",["Load testing","UI testing","Unit testing"],"Example: prompt injection.");
M("ai",8,"What is prompt injection?","Input that tries to override the AI's instructions",["SQL query","XSS only","DDoS"],"Test it for chatbots.");
M("ai",8,"Can AI detect all accessibility issues?","No, it finds some (missing alt, contrast); humans still needed",["Yes, all","None","Only colours"],"Add keyboard and screen-reader checks.");
M("ai",8,"What is synthetic monitoring?","Bots running key user journeys on production at intervals",["Real users only","Unit tests","Logs only"],"Alert when journey time exceeds the baseline.");
// ---- Section 9: Future
M("ai",9,"Will AI replace testers?","It will automate repetitive work; judgement, risk and accountability stay human",["It will replace all testers","It will replace none","Only juniors are affected"],"Adapt and upskill.");
M("ai",9,"How do you stay relevant as a tester?","Learn AI tools and fundamentals, and specialise",["Ignore AI","Only manual testing","Quit"],"Use AI daily to be faster.");
M("ai",9,"Which is a role emerging from AI?","AI quality / evaluation engineer",["Typist","Mainframe operator","Flash developer"],"Also red-team testers.");
M("ai",9,"How will autonomous agents change QA?","QA supervises, reviews and sets guardrails",["Nothing changes","QA disappears","Only unit tests remain"],"Trust and verification are key.");
M("ai",9,"How should teams prepare for AI?","Clean data, stable pipelines, a usage policy and training",["Wait and see","Ban AI","Buy tools randomly"],"Foundations make AI effective.");
