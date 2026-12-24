/* Study material under the stage. */
const STORIES = [
  {t: 'The wedding of Dev and Ops', s: 'Dev + Ops, the principles', x: "At the wedding, Dev and Ops promised to talk to each other: [collaboration]. They hired robots to do the housework: [automation]. Every day they merged their things and checked that nothing broke: [continuous integration]. Dinner was always ready to serve, waiting for one yes: [continuous delivery]. The house plan was written down in a file: [Infrastructure as Code]. A neighbour watched the windows and a diary recorded the nights: [monitoring and logging]. After every fight they asked what they could learn: [feedback and learning]. And the guest always came first: [customer-centricity]."},
  {t: "Tracy's phone", s: 'Five benefits of version control', x: "Tracy really can't avoid boyfriends, so Git keeps the records. Git notes every message with a time: [tracking changes]. When a date goes badly, she returns to last Tuesday's life: [rollback]. Her friends all write in the same group plan: [collaboration]. When someone lies, she can see who changed what and why: [audit trail]. And she tries out a new boyfriend on the side without touching her main life: [branching and experimentation]."},
  {t: 'The cake that never changed', s: "Docker's five parts", x: "Docker writes a recipe: the [Dockerfile]. From the recipe comes a mould nobody may touch: the [image]. From the mould come many cakes: each one a running [container]. The moulds are kept in a shop so every branch can collect the same one: the [registry]. The cream stays in a fridge outside, so when a cake is thrown away the cream is safe: the [volume]."},
  {t: 'Some crazy vendors cause scandals', s: 'Five benefits of IaC', x: "The vendors used to build every stall by hand. Then Terraform gave them a file. Stalls went up in minutes: [speed and automation]. Every stall looked the same: [consistency]. Every change to the plan was saved and could be undone: [version control]. All the vendors reviewed the plan together: [collaboration]. And when the crowd doubled, they simply added more stalls: [scalability]."},
  {t: "Auntie Ansible's inspection", s: 'Configuration management and monitoring', x: "Auntie presses the light switch ten times and it is still just on: [idempotency]. She writes down one way the rooms must look, and every room must match it: [consistency]. Her list is kept in Git, so she knows who changed what: [traceability]. The spare key is in a locked box, never taped to the door: [secrets in a vault]. Next door, the neighbour shouts the moment something looks wrong: [monitoring]. The quiet man writes down the time of everything, so later they know why: [logging]. And when three rooms slowly stop matching because people touched things by hand, she calls it by its name: [configuration drift]."}
];
const ENGLISH = [
  ['Five benefits of IaC', 'Some Crazy Vendors Cause Scandals', 'Speed and automation, Consistency, Version control, Collaboration, Scalability'],
  ['Five reasons to adopt DevOps', 'Funny Queens Raise Cute Sheep', 'Faster delivery, Quality, Risk reduced, Collaboration, Scalability'],
  ['Four problems with manual configuration', "Don't Hire Sleepy Aunties", 'Drift, Human error, Slow provisioning, Audit trail missing'],
  ['Three reasons infrastructure matters', 'All Cats Scratch', 'Automation, Consistency, Scalability']
];
const PATTERNS = [
  {t: 'Define or explain what something is', in: [1, 2, 4, 5, 6, 7, 8, 9], ex: '"Define DevOps in your own words." (Tutorial 2)', how: ['One-sentence definition with the keywords', 'Say it again in your own words', 'One tool or example'], trap: 'Stopping after the definition. "Explain" needs the second and third steps.'},
  {t: 'Compare two or three things', in: [3, 4, 5, 7, 9, 10, 11], ex: '"Differentiate between monitoring and logging." (Tutorial 9)', how: ['Draw a table', 'Compare the same aspect in every row', 'Finish with when to use each one'], trap: 'Writing two separate descriptions. Every row must answer the same aspect for both sides.'},
  {t: 'Solve a case study', in: [3, 6, 8, 9, 10, 11], ex: '"Recommend suitable DevOps tools for each component. Justify." (Tutorial 8)', how: ['Find: quote the problem', 'Fix: name the practice', 'Name the tool', 'Link: how it helps this company'], trap: 'Good tools with no link to the case. Use the company name in your answer.'},
  {t: 'Write, draw or read something technical', in: [4, 5, 6, 9, 10, 11], ex: '"Classify each log entry by format and type." (Tutorial 9)', how: ['Git: clone, switch -c, add, commit, push', 'Dockerfile: FROM, WORKDIR, COPY, RUN, EXPOSE, CMD', 'Table or log: name the odd one, then its impact'], trap: 'Forgetting git push, or mixing up RUN and CMD.'},
  {t: 'Give a number of reasons or benefits', in: [2, 5, 6, 8], ex: '"State FIVE reasons why organisations adopt DevOps." (Tutorial 2)', how: ['Count what they ask for', 'Underline the keyword', 'One sentence for each: what it means and why it helps'], trap: 'Two points that are the same idea in different words.'},
  {t: 'Explain a process in order', in: [6, 7, 10, 11], ex: '"Describe the stages from committing source code to deploying." (Tutorial 6)', how: ['Number the steps', 'Use arrows if time is short', 'End with monitoring and rollback'], trap: 'Stopping at "deploy". Monitoring and rollback complete the story.'}
];
const VILLAINS = [
  ['Everything is done by hand', [2, 3, 8, 11], 'CI/CD, Infrastructure as Code'],
  ['Environments do not match', [2, 5, 6, 8, 9, 11], 'Containers, configuration management'],
  ['Errors found late or hard to trace', [2, 3, 8], 'Automated tests, monitoring and logging'],
  ['Crashes at peak hours', [8, 11], 'Orchestration, load balancing, auto-scaling'],
  ['No safe way to go back', [10, 11], 'Tags, versioned images, rollback']
];
/* Case practice: r = [what it is, fix, tool, link to this company] when the sentence is a red flag */
const CASES = [
  {t: 'The clinic that loses bookings', tag: 'New case, made up for practice', p: [
    ['A clinic group runs an online booking app used by 40 branches.'],
    ['Each developer installs Java and MySQL on their own laptop, and the versions are often different.', ['Inconsistent environments', 'Containerisation', 'Docker, with Docker Compose', 'Every developer and every branch server runs the same image, so a booking works the same everywhere.']],
    ['The app has a clean design that patients like.'],
    ['A new version is copied to the servers by hand every Sunday night.', ['Manual deployment', 'CI/CD pipeline', 'GitHub Actions', 'Each update is built, tested and deployed the same way, so the clinic does not open on Monday to a broken app.']],
    ['On Monday mornings the app slows down because many patients book at the same time.', ['No scaling at peak time', 'Container orchestration with auto-scaling', 'Kubernetes', 'It adds backend copies for the Monday rush and removes them afterwards.']],
    ['The team usually learns about failures when patients call the front desk.', ['No monitoring', 'Monitoring and centralised logging', 'Prometheus + Grafana, ELK', 'Failed bookings raise an alert at once, and the logs show which request failed and why.']],
    ['Passwords for staff accounts are changed every 90 days.']]},
  {t: 'The gaming platform', tag: 'Based on Tutorial 3', p: [
    ['A gaming platform is developing a new in-app shopping feature.'],
    ['New features are released once every three months.', ['Big, infrequent releases', 'Continuous delivery: small, frequent releases', 'GitHub Actions or Jenkins', 'Shopping features reach gamers in small steps, and a bad one is easy to roll back.']],
    ['Development, testing, security and operations teams work independently.', ['Siloed teams', 'Collaboration and shared responsibility', 'Shared boards such as Jira, one repository on GitHub', 'Security is involved before the payment feature is built, not after.']],
    ['Testing is mostly manual and sometimes outsourced.', ['Manual testing', 'Automated testing in the CI pipeline (shift-left)', 'JUnit, Selenium', 'Every change to the shop is tested on each push, so bugs are caught before gamers see them.']],
    ['Infrastructure is configured manually.', ['Manual infrastructure setup', 'Infrastructure as Code', 'Terraform', 'Extra game servers for a big in-game event can be created quickly and identically.']],
    ['Gamers frequently report problems after a release.', ['Late feedback, limited monitoring', 'Monitoring and logging', 'Prometheus + Grafana, ELK', 'The team sees failed purchases before gamers complain.']]]},
  {t: 'QuickFood', tag: 'Based on Tutorial 8', p: [
    ['QuickFood is an online food delivery platform that adds new features often.'],
    ['Testing and deployment are done manually, which delays releases.', ['Manual testing and deployment', 'CI/CD pipeline', 'GitHub Actions', 'Each merge is tested and deployed automatically, so new menu features stop waiting in a queue.']],
    ['Development, testing and production environments are configured differently.', ['Inconsistent environments', 'Containers and Infrastructure as Code', 'Docker, Terraform', 'The same image and the same infrastructure code are used in all three environments.']],
    ['The platform has downtime during peak ordering hours.', ['Cannot scale at peak', 'Container orchestration', 'Kubernetes', 'It adds order-service containers for lunch and dinner, so customers can still pay.']],
    ['Customers can pay by card or e-wallet.'],
    ['The teams have difficulty identifying application errors quickly.', ['Errors are hard to trace', 'Monitoring, logging and alerting', 'Prometheus + Grafana, ELK', 'Alerts show that orders are failing, and central logs show which service caused it.']]]}
];
const EXTRA = [
  ['A Dockerfile has <b>EXPOSE 3000</b> but no <b>-p</b> on docker run. Can your browser open the app?', ['No, EXPOSE only documents the port', 'Yes, EXPOSE opens it', 'Only on Linux'], 'Publish it with docker run -p 3000:3000.'],
  ['Which pair is IaC first, then configuration management?', ['Terraform, Ansible', 'Ansible, Terraform', 'Docker, Kubernetes'], 'Terraform builds the house. Ansible sets up what is inside it.'],
  ['git pull equals...', ['git fetch + git merge', 'git clone + git push', 'git add + git commit'], 'Fetch only downloads. Pull downloads and merges.'],
  ['Which command starts a side story on a new branch?', ['git switch -c feature/login', 'git branch -d feature/login', 'git tag feature/login'], 'git checkout -b does the same in the older style.'],
  ['Packet loss between the load balancer and web servers is found by...', ['Network monitoring', 'Application monitoring', 'Infrastructure monitoring'], 'Network monitoring covers connectivity, bandwidth, packet loss and traffic flow.'],
  ['A Continuous Integration run fails. What should happen to the merge?', ['It is blocked until fixed', 'It goes ahead', 'It goes to staging'], 'CI blocks the merge and alerts the developer.'],
  ['Which one is a principle, not a practice with a tool?', ['Collaboration and communication', 'Containerisation with Docker', 'Version control with Git'], 'Principles are ideas. Practices are what you do, with a tool.'],
  ['An app needs an exact copy of production for final tests. What is that environment called?', ['Staging', 'Development', 'Registry'], 'Staging mirrors production.']
];
