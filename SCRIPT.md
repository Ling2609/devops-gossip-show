# DevOps: the gossip show, full script

## Episode 1: The Breakup

Ch 1–2 · Tutorials 1–3

### Over the wall

**Mei:** Aina. Sit. Put down your teh ais. You will not believe what Dev did to Ops last night.

**Aina:** Dev and Ops? The couple from the third floor? What happened?

**Mei:** So Dev finishes his code. Doesn't test it properly. And throws it over the wall.

**Dev:** My part is done! Good night!

**Ops:** It crashed! It is midnight! What did you give me?

**Dev:** Works on my machine. You set up the server wrong!

**Aina:** So Dev blames Ops, Ops blames Dev, and the users suffer.

**Mei:** See the problem? Dev is paid for change. 

**Mei:** Ops is paid for keeping things stable.

**Aina:** So every new feature is a fight. Toxic.

**Mei:** Then DevOps sits them down. One team. One goal. Nobody goes home until it runs well for the users.

**Aina:** Shorter cycles, more frequent deployment. That's the definition we write.

**Ah Ma:** Dev and Ops share one shop. Short cycles, ship non-stop. Team up, automate, climb to the top. (开发运维一家亲，周期缩短部署勤，协作自动天天进。)

**Aina:** Ah Ma! You knew about this too?

Question: Dev wants change. What does Ops want? Answer: Stability. Change against stability is the root of the whole fight.

### The exes

**Aina:** So who did they date before DevOps?

**Waterfall:** I planned our whole relationship on day one. We are not discussing it again.

**Mei:** Waterfall. One phase must finish before the next one starts. Fine if the requirements never change.

**Agile:** Hi! Quick check-in! It's been two weeks. Do you still want what you wanted?

**Aina:** That's Agile. Short sprints, and changing your mind is allowed.

**Mei:** Then there's Spiral. The anxious one. Does a risk analysis in every single loop.

**Aina:** Good for big risky projects, though.

**Mei:** And RAD. Shows you a prototype on the first date. Perfect for a hackathon.

**Aina:** And DevOps?

**Mei:** DevOps is basically Agile, but Ops is finally invited to dinner.

Question: Your project has fixed, clear requirements that will not change. Who suits you? Answer: Waterfall. Waterfall suits small projects with fixed, clear requirements.

### What they believe, what they do

**Mei:** Now this one, people lose easy marks. Principles and practices.

**Aina:** Not the same thing?

**Mei:** Principles are what they post about. Practices are what they actually do on a Tuesday, with a tool.

**Dev:** We believe in talking to each other. We automate. We integrate continuously.

**Ops:** And we keep monitoring, we learn from feedback, and the customer comes first.

**Aina:** Aww. Counselling is working.

**Mei:** Practices come with name tags. Version control, Git. Pipelines, Jenkins or GitHub Actions. Containers, Docker. Orchestration, Kubernetes.

**Aina:** Infrastructure, Terraform. Configuration, Ansible. Monitoring, Prometheus and Grafana.

**Ah Ma:** Cool Aunties Make Fried Chicken. (协作自动，监控反馈，客户最大。)

Question: The question says "list THREE practices". Which answer is safest? Answer: Version control with Git, containerisation with Docker, IaC with Terraform. Practices need a tool. Collaboration, automation and feedback are principles.

### The three who look alike

**Aina:** I always mix up CI, CD and the other CD.

**Mei:** Okay, picture three people going out tonight.

**CI:** Stop! Before you join the group, I check you. Every single merge. Build, test, no excuses.

**Mei:** Continuous Integration. Finds bugs early.

**Delivery:** I'm dressed. I'm at the door. I just need someone to say yes.

**Mei:** Continuous Delivery. Always ready, but a human presses the button.

**Deployment:** I'm already outside! Nobody asked, nobody approved. I passed my tests, so I left!

**Aina:** Continuous Deployment. Main character energy.

**Mei:** That one line is worth memorising.

**Ah Ma:** CI: merge it and test it. Delivery: the boss must bless it. Deployment: nobody needs to press it. (集成天天合，交付等人批，部署自动飞。)

Question: Every change that passes the tests goes live with no human step. Who is it? Answer: Continuous Deployment. No human gate means Deployment. Delivery waits for approval.

### The nine-stage routine

**Mei:** Want to know what they do all day now? The same nine things. In a loop. Forever.

**Dev:** Plan, code, build, test.

**Ops:** Release.

**Ops:** Deploy, operate, monitor, feedback. And then back to plan.

**Aina:** Nine things. In order. How to remember?

**Mei:** Easy. Please Call Back, The Rumour Definitely Offended My Friend.

**Aina:** P, C, B, T, R, D, O, M, F. Wait, that actually works!

**Ah Ma:** Please Call Back. The Rumour Definitely Offended My Friend. (计码建测发，部运监回家。)

**Aina:** And feedback goes home, back to Plan. Ah Ma is a genius.

Question: Which stage comes right after Test? Answer: Release. Release means approved and ready. Deploy means actually put on the servers.

### How to launch without a scandal

**Aina:** So how do they release now without everything exploding?

**Ops:** Blue-green. I keep two identical homes. If Green gives me trouble, I go straight back to Blue.

**Mei:** Canary. You tell five percent of people first, and watch their faces.

**Aina:** Before telling the whole group chat. Smart.

**Mei:** Rolling update. Replace a few servers at a time, so there's no downtime.

**Mei:** And shift-left. Find the red flags early. Test at the start, not after the wedding.

Question: Release to about 5% of users, watch, then release to everyone. What is this? Answer: Canary deployment. Canary goes to a small group first. Blue-green switches all traffic between two environments.

## Episode 2: Git Never Forgets

Ch 3 · Tutorials 4 and 10

### The friend with the receipts

**Mei:** New drama. Somebody broke the project at three in the morning.

**Dev:** Wasn't me.

**Git:** Three oh four A M. Your name. Your message says, final final fix, really final.

**Aina:** Git has receipts!

**Mei:** That's version control. It records changes over time, so you can go back.

**Git:** I track every change. I can take you back. And everyone can work together.

**Git:** I know who changed what, and why. And you can experiment on a branch without hurting anyone.

**Aina:** Five benefits. Give me a sentence.

**Mei:** Tracy Really Can't Avoid Boyfriends.

**Aina:** Tracking, rollback, collaboration, audit, branching. Poor Tracy.

**Ah Ma:** Aiyo. Tracy really can't avoid boyfriends. (记得住，退得回，大家改，查得到，开分支。)

Question: "Who changed this line, and why?" Which benefit answers that? Answer: Audit trail. The audit trail shows who changed what and why, through commit messages.

### Clingy SVN, independent Git

**SVN:** Everyone's history stays with me. In my one server. Don't go offline!

**Aina:** Wow. Clingy.

**Mei:** That's SVN. Centralised. One server keeps all the history.

**SVN:** If I fall down, nobody works.

**Git:** If the server falls down, I just carry on. I have the full copy at home.

**Mei:** Git is distributed. Every developer has the whole repository.

**Aina:** What if they ask for three types?

**Mei:** Add local version control. History on just one computer. But our slides only teach the first two.

Question: The office internet dies. Can a Git user still commit and see history? Answer: Yes, only sharing is blocked. Add, commit, log, branch and merge all work offline. Only push, pull, fetch and pull requests need the internet.

### Git is not GitHub

**Aina:** Git and GitHub. Same person, different outfit?

**GitHub:** Excuse me. I host the party.

**Git:** And I do the work.

**Mei:** Git is version control software on your laptop.

**Mei:** GitHub is where the repository goes online.

**GitHub:** Pull requests, reviews, comments. Everybody has an opinion at my place.

**Aina:** So branches are Git's thing, and pull requests are GitHub's thing.

**Mei:** Exactly what we wrote in the tutorial.

Question: Pull requests belong to... Answer: GitHub. Git is used for branches. GitHub is used for pull requests.

### Who knows what: add, commit, push

**Dev:** I committed my work! Why can't my teammate see it?

**Mei:** Classic. Here's how gossip travels.

**Dev:** I have a story.

**Mei:** Git add. You pick which stories to include.

**Git:** Git commit. You write it in my diary. Only you can see it.

**GitHub:** Git push. Now the whole group chat knows!

**Aina:** So commit is only local. He forgot to push.

**Mei:** Git init starts a brand new diary. Git clone copies someone's entire diary.

**Mei:** Git fetch hears the news but doesn't react. Git pull hears it and gets involved.

**Aina:** And git revert is publicly taking it back.

**Ah Ma:** Add packs it. Commit keeps it. Push sends it. Pull brings it back. (先加，再存，最后推。只存不推，没人知。)

Question: Which command creates a NEW local repository? Answer: git init. init is new. clone copies an existing one. This is a review question in the Chapter 3 slides.

### Four households

**Aina:** Why can't Dev just commit to main? It's his house also.

**Mei:** No! That's announcing gossip on stage without checking if it's true. No review, no tests, and production can crash.

**Git flow:** In my house, everybody has a room. Main. Develop. Feature. Release. Hotfix.

**Aina:** So organised. What's the catch?

**Git flow:** Too many long-lived branches. Merging is... a family reunion.

**GitHub flow:** My house is simple. Branch, commit, push, pull request, test and review, merge, deploy.

**Mei:** GitHub flow. Main is always ready to deploy.

**Aina:** GitLab flow adds branches for environments, like staging and production. And feature branch is the general idea.

**Ah Ma:** My Dog Found Rotten Ham. (主、开、功、发、急，五间房间各管各的。)

Question: One long-lived main branch, a pull request, tests and review, then deploy. Which strategy? Answer: GitHub flow. Git flow keeps main AND develop as long-lived branches.

### Merge tells the truth, rebase edits it

**Mei:** Two ways to end an argument between branches. Merge and rebase.

**Git:** Merge. I keep everything. Including the arguments.

**Dev:** Rebase. I retell it as if it all went perfectly.

**Aina:** So rebase is the friend who edits the story.

**Mei:** And you can't rewrite a story other people already heard. So never rebase a shared branch.

**Ah Ma:** Merge keeps the story. Rebase edits the story. Never edit a story others have read. (合并留历史，变基改历史，大家的枝不要动。)

Question: Where must you never rebase? Answer: Shared branches such as main and develop. Rebase rewrites commit hashes, so it breaks the history other people already have.

## Episode 3: Docker Moves In

Ch 4 · Tutorials 5–7 and 11

### The robot who does the boring part

**Aina:** Before Docker, who is this?

**Build robot:** I compile. I manage dependencies. I test. I package. I do not complain.

**Mei:** Software integration. Getting everybody's modules into one system.

**Mei:** Build automation. That's the robot.

**Mei:** And containerisation automation, which is about to walk in with luggage.

**Build robot:** Same process every time. You save time. Tests catch mistakes early.

**Build robot:** I can repeat any build. You can trace the changes. And you hear bad news sooner.

**Ah Ma:** Cats Eat Quickly. Rats Take Food. (一致、省时、质量好；能重现、能追踪、反馈早。)

Question: "Builds can be recreated reliably." Which benefit is it? Answer: Reproducibility. Traceability is about tracking changes between builds.

### The landed house and the flat

**VM:** I require my own house. My own foundation. My own operating system. Give me a few minutes to get ready.

**Docker:** I have one suitcase. Where do I sleep? Never mind, I'm already running!

**Aina:** Docker is a whole personality.

**Mei:** The VM is a landed house. Its own guest operating system, on a hypervisor.

**Mei:** Docker rents a flat. Everyone shares the foundation. That's the host kernel.

**Aina:** So Docker is lighter and faster.

**VM:** But my walls are thicker, dear.

**Mei:** True! VMs have stronger isolation. Always write that, it shows balance.

**Aina:** And that's how it fixes, works on my machine.

**Ah Ma:** A VM carries the whole house. A container carries one box. Thick walls, slow to start. Thin walls, quick to start. (虚拟机带整间屋，容器只带一个箱。屋重墙厚，箱轻墙薄。)

Question: What do containers share that VMs do not? Answer: The host OS kernel. Each VM runs its own guest OS. Containers share the host kernel.

### Docker's bakery

**Docker:** Welcome to my bakery! Everybody asks, how do I make the same cake every time?

**Docker:** The Dockerfile is my recipe.

**Docker:** The image is the mould. Read-only. Don't touch it.

**Docker:** And the container is the cake! One mould, many cakes.

**Aina:** The registry is the shop. Like Docker Hub.

**Mei:** And the volume is the fridge outside. Throw away the cake, the data is still there.

**Docker:** Build, push, pull, run. Say it with me!

**Mei:** Trap one. Run happens during the build. C M D happens when the container starts.

**Mei:** Trap two. Expose just talks about the port. Dash p actually opens the door.

**Ah Ma:** Build it, push it. Pull it, run it. (建好推上去，拉下来就跑。)

Question: You delete the MySQL container. What keeps the data? Answer: A volume. A volume stores data outside the container's life cycle.

### Leave the baggage behind

**Docker:** Confession. I used to travel with all my kitchen equipment. Ovens. Knives. Everything.

**Aina:** To deliver one cake?

**Docker:** Then I discovered multistage builds.

**Build robot:** Stage one. Install everything. Build. Make a mess.

**Docker:** Stage two. Copy only what I need, and walk away lighter.

**Mei:** Smaller image, more secure, faster to deploy.

**Aina:** So now Docker can fix everything?

**Docker:** No. If the recipe is wrong, I bake the wrong cake. Consistently.

**Mei:** Logic errors, vulnerable packages, wrong configuration. Docker does not fix those.

Question: What marks a multistage Dockerfile? Answer: More than one FROM. Each FROM starts a new stage.

### Airport security

**CI:** Passport! Unit tests! Step this way!

**Dev:** I only changed one button.

**Mei:** This is the pipeline. You commit. It triggers by itself. It builds in a clean environment.

**CI:** I test. I check the quality. If you pass, I package you. If one alarm rings, you are not getting on that plane.

**Aina:** Then CD. Store it in a registry, rehearse on staging, go live, and watch carefully in case you need to run back.

**Mei:** And the toolchain from class. GitHub, GitHub Actions, Docker, Docker Hub, Kubernetes, then Prometheus and Grafana.

**Ah Ma:** Crazy Tigers Bite Ten Chicken Pies. Store it, rehearse it. Release it, watch it. (交、触、建、测、查、包。存好，彩排，上台，看。)

Question: The image passed testing. What goes to production? Answer: The exact same image. A rebuild may pull in different dependencies, so production would run something nobody tested.

### The festival manager

**Aina:** Docker has fifty suitcases now. Who's managing?

**Kubernetes:** Me. You, there. You fainted? Replaced. Lunch crowd? Ten more. Night time? Go home.

**Mei:** Compose is for a house party. One file, several containers.

**Mei:** But only one host.

**Kubernetes:** I run the festival. Many servers. I scale automatically, and I replace anyone who faints.

**Aina:** And VM, still alive?

**VM:** Where do you think they're holding the festival, darling? On my land.

**Mei:** True! In the cloud, containers often run inside VMs.

Question: Docker packs the app. Kubernetes... Answer: Runs, scales and replaces containers across servers. Docker is containerisation. Kubernetes is orchestration.

## Episode 4: Put It in Writing

Ch 5 · Tutorial 8

### The one nobody thanks

**Server A:** Everyone claps for the app. Has anyone ever clapped for a server?

**Aina:** Aww. Come here.

**Mei:** That's infrastructure. The whole ecosystem under the app.

**Ops:** Compute, storage, networking, and supporting services. I look after all of them.

**Mei:** And why it matters. Automation, consistency, scalability. Those three are from class.

**Ah Ma:** Cats Sleep Near Sofas. Four things, one house. (算、存、网、护，四根柱子撑起屋。)

**Aina:** Four pillars holding up the house. Cute.

Question: Load balancers, firewalls and DNS belong to... Answer: Networking. Networking also covers network configuration.

### Buy the power plant, or plug in

**Traditional:** I bought the whole power plant. I repair it myself. A new server arrives in six weeks.

**Cloud:** I plugged in this morning. Took two minutes.

**Mei:** Ownership and cost. Traditional pays a lot up front. Cloud pays as you go.

**Aina:** Then speed, scaling and maintenance. Five points already.

**Cloud:** Meet my family. EC2 runs the app. RDS keeps the records. S3 stores the photos.

**Cloud:** CloudWatch watches everyone. And ElastiCache remembers, so you don't have to ask the database twice.

**Ah Ma:** EC2 executes. RDS records. S3 stores. CloudWatch watches. ElastiCache is express. (跑、记、装、看、快，云上五兄弟。)

Question: Where do QuickFood's food photos go? Answer: Amazon S3. S3 is object storage: images, videos and static files.

### Just quickly changed one thing

**Server B:** Somebody just quickly changed one thing on me. Then went on holiday.

**Aina:** Which thing?

**Server B:** Nobody knows.

**Mei:** That's configuration drift. Plus human error, slow setup, no record, and no easy way back.

**Terraform:** Enough. From now on, if it is not in the file, it does not exist.

**Mei:** Infrastructure as Code. Terraform wants it in writing.

**Aina:** Speed, consistency, version control, collaboration, scalability. Sentence please!

**Mei:** Some Crazy Vendors Cause Scandals.

**Terraform:** Init, I get ready. Plan, I tell you what I am about to do. Apply, I do it.

**Ah Ma:** Ready. Steady. Go! (先准备，再预览，后动手。)

Question: Which command shows the changes WITHOUT making them? Answer: terraform plan. Plan is the preview. Apply creates the real infrastructure.

### The licence divorce

**OpenTofu:** Hi! I'm OpenTofu. I look exactly like Terraform because we used to be family.

**Terraform:** We do not discuss that.

**Mei:** Terraform changed to the B S L licence. So part of the community left and started OpenTofu.

**Aina:** Same language, H C L. Different surname.

**Pulumi:** And I refuse to learn a new language. I use Python.

**Mei:** That's Pulumi. Real programming languages.

**Aina:** Declarative says what you want. Imperative gives every step. Like my mother with the rice cooker.

Question: Which IaC tool uses general languages such as Python and TypeScript? Answer: Pulumi. Terraform and OpenTofu both use HCL.

## Episode 5: Three Servers, One Lie

Ch 6–7 · Tutorial 9

### The strict auntie

**Auntie Ansible:** I have one list. This is how the house must look. Who moved the timeout?

**Server B:** ...Not me.

**Mei:** Configuration management. She defines the desired state, and she enforces it.

**Auntie Ansible:** Idempotence. Press the on switch ten times. The light is still just on.

**Auntie Ansible:** Consistency. I declare one desired state, and every server must match it.

**Auntie Ansible:** Traceability. Every change is in version control. I know exactly who touched it.

**Aina:** Terrifying. I love her.

**Mei:** Ansible is agentless. She turns up over S S H. Puppet and Chef leave an agent living on the server.

**Ah Ma:** Same switch, same light. Say what, not how. Save it in Git. (做几次都一样，只讲结果不讲怎样，存进仓库有本账。)

Question: You run the same playbook 100 times and the server ends up the same. What is this? Answer: Idempotency. Idempotency (or idempotence): the same configuration always gives the same end state.

### The hotel that gave three answers

**Aina:** Someone booked a hotel, refreshed the page, and the booking failed?

**Mei:** Same website, three servers. The load balancer sends you to any one of them.

**Server A:** Java twenty-one. Thirty seconds. Version two point oh. Everything as agreed.

**Server B:** Java... seventeen. And I wait sixty seconds. And I write down everything.

**Server C:** I'm still on version one point eight. Also I missed my security updates.

**Mei:** So go row by row and find the odd one out.

**Aina:** Java seventeen on B. Code built for twenty-one can fail there.

**Mei:** Sixty seconds on B. Slow payments work there but time out on A and C.

**Aina:** Version one point eight on C. Old logic, wrong bookings.

**Mei:** Debug logging on B. Slower, and it fills the disk.

**Aina:** And C has no security updates. Attackers love that.

**Auntie Ansible:** One desired state for everybody. I find the drift, I fix it, and I leave Server A alone.

**Ah Ma:** Spot it. Name it. Say who suffers. Set one standard. (找不同，点名字，讲后果，一份标准管大家。)

Question: Server C runs app 1.8 while A and B run 2.0. What do you write next? Answer: The impact: some users get old logic and bookings may fail. Name the inconsistency, name the server, then give an impact the user can feel.

### Four tools, one job

**Mei:** The hotel needs one person to look after all its servers. Four people came for the interview.

**Puppet:** I put an agent on every server, and my master sends them updates. I manage the big places.

**Chef:** I write recipes in Ruby, step by step. Imperative! For complicated logic, call me.

**Auntie Ansible:** I install nothing. I bring S S H and YAML, and I leave. Simple. Easy to learn.

**SaltStack:** Agent or no agent, up to you. YAML with Jinja. And I respond in real time.

**Aina:** So Chef gives steps, and the other three just say the result?

**Mei:** Yes. Declarative says what you want. Nginx must be present.

**Mei:** Imperative gives every command, one by one, like a shell script.

**Ah Ma:** Puppet plants an agent. Chef cooks step by step. Ansible arrives alone. Salt goes either way. (木偶派人驻，大厨一步步。阿姨空手来，盐巴都可以。)

**Aina:** Auntie got the job, didn't she?

**Auntie Ansible:** I start on Monday.

Question: Which tool does your Chapter 6 table list as imperative? Answer: Chef. Chef uses Ruby and step-by-step recipes. The table lists Puppet, Ansible and SaltStack as declarative.

### Auntie's house rules

**Auntie Ansible:** Who typed directly into the live server?

**Dev:** Only one line. In the Nginx config. To make it quick.

**Mei:** And now one server behaves differently. Some users get errors, some do not. Very hard to debug.

**Auntie Ansible:** Packages and config files. That is my business.

**Auntie Ansible:** Network, timezone, user accounts. Also my business.

**Aina:** So with her, everything matches and deployment is faster. Without her, you get inconsistencies, errors and delays.

**Auntie Ansible:** Rule one. Every change goes in Git. Rule two. Test it in staging first.

**Auntie Ansible:** Rule three. Passwords never go in the code!

**Mei:** Environment variables are basic protection. A vault is stronger, because it encrypts the secrets.

**Dev:** I will delete that line now.

**Ah Ma:** Save it. Rehearse it. Lock it. (改动进仓库，上线先彩排，密码锁起来。)

Question: Where should a database password go? Answer: In a vault tool. A vault encrypts secrets and controls access. Environment variables are the basic option. Code is never the place.

### The neighbour and the diary

**Monitoring:** Something is happening! Right now! Come and see!

**Logging:** Ten oh three, he said this. Ten oh four, it crashed. I have it in writing.

**Mei:** Monitoring is the neighbour at the window. Logging is the friend with the diary.

**Aina:** One gives alerts. One gives evidence.

**Mei:** Monitoring helps you detect faster. Logging helps you fix faster.

**Monitoring:** Infrastructure. Is the body healthy?

**Monitoring:** Application. Is it behaving?

**Monitoring:** Network. Are they even talking to each other?

**Ah Ma:** Monitors cry. Logs say why. (监控喊出事，日志讲故事。)

**Aina:** That one I will never forget.

Question: The error rate jumped and an alert fired. Now you need the reason. Where do you look? Answer: The logs. Monitoring detects. Logs explain what happened and why.

### The neighbour who shouted too much

**Ops:** Forty alerts since breakfast. I stopped reading them.

**Mei:** That is the danger. Too many alerts, and nobody hears the real one.

**Monitoring:** I see the memory climbing before the server crashes. That is my real job.

**Mei:** S L A means service level agreement. It is the service you promised the customer.

**Aina:** And when something breaks, she helps you find it and respond.

**Monitoring:** CPU, memory, disk. That is the machine.

**Monitoring:** Uptime, response time, error rate. That is what the users feel.

**Ops:** So give me clear thresholds. Ninety percent CPU, then you shout. Not before.

**Monitoring:** Fine. And I will draw you a dashboard, for the servers and the applications.

**Ah Ma:** Can Mei date Uncle Ravi's ex? (忙不忙，满不满，慢不慢。在不在，快不快，错没错。)

Question: The team ignores alerts because there are too many. What do you fix first? Answer: Set meaningful thresholds and send fewer alerts. An alert should mean that somebody must act. Too many alerts hide the real one.

### Guess the log

**Logging:** Six notes under my door this morning. Guess who sent them.

**Aina:** A payment error. That's the application log.

**Mei:** Post, a path, and status five hundred. Access log.

**Aina:** An admin changed a price! Who did what. Audit log.

**Mei:** Out of memory. The system log.

**Aina:** The firewall blocked a port. Network log.

**Mei:** An exception with a stack trace. Somebody fainted. Crash log.

**Mei:** The first three are structured. The last three are usually plain text, so unstructured.

**Mei:** Curly brackets with key and value, that's structured. A plain sentence is unstructured.

**Aina:** And DevOps prefers structured, because tools can filter and query it by field. Fast.

**Ah Ma:** Auntie Always Asks Silly Neighbours' Cats. (应用访问审计，系统网络崩溃，六张字条六个样。)

Question: {"userId":"admin001","action":"UPDATE_PRODUCT_PRICE"} What type is it? Answer: Structured, audit log. It records who did a sensitive action. That is an audit log, in JSON.

### The life of a diary

**Aina:** Does he keep those diaries forever?

**Logging:** No. Every entry has four stages in its life.

**Logging:** Collection. Every service writes, and I gather it.

**Logging:** Storage. One central place, so nobody runs from server to server.

**Logging:** Analysis. I parse it, I draw it, and I look for patterns.

**Logging:** Retention. I keep it for a set time. Then I archive it, or I delete it.

**Mei:** Use the right level. And never write passwords or tokens in a log.

**Aina:** One structured format. And rotate old logs, so the disk does not fill up.

**Monitoring:** My team is Prometheus, Grafana and Alertmanager.

**Logging:** For logs, Loki, Promtail and Grafana. For heavy searching, the Elastic Stack.

**Ah Ma:** Catch it. Store it. Study it. Shred it. (收进来，放一起，看仔细，到期理。)

Question: Logs older than 90 days are archived, then deleted. Which stage is this? Answer: Retention. Retention decides how long to keep logs, and when to archive or delete them.

### The robot arm with a fever

**Mei:** Last gossip from this street. A car factory. The robot arm got hot.

**Monitoring:** The temperature is too high! Prometheus sees it on the sensor. Grafana shows the technicians.

**Build robot:** I have worked three shifts. Nobody checked my schedule.

**Logging:** It is all in my diary. A scheduling error. They never let him rest.

**Mei:** So they changed the schedule, and the arm did not break.

**Aina:** Monitoring found the heat. The logs explained it. And the traffic light?

**Mei:** Same story. Prometheus saw it go down. The logs, through Fluentd, showed a power surge. So they added surge protectors.

**Aina:** Detect, alert, explain, fix. I can use that for any company.

Question: The traffic light failed and an alert fired. What did the logs add? Answer: The cause: a power surge. Monitoring found the failure. The logs showed why, so the fix was surge protectors.

## Episode 6: The Big Cases

Tutorials 3, 8, 10 and 11

### Every scandal has the same plot

**Aina:** Case studies scare me. So long, so many words.

**Mei:** Listen. I read every case in our tutorials. Same plot every time.

**Mei:** One. Find the red flag. Use the words from the case.

**Mei:** Two. Fix it with a practice.

**Mei:** Three. Name a tool.

**Mei:** Four. Link it back. How does it help this company?

**Aina:** Everybody forgets number four, right?

**Mei:** Everybody.

**Aina:** So if I see manually, I think automation. Teams work independently, I think collaboration. Every three months, small releases.

**Mei:** Different versions, containers. Peak hours, auto-scaling. Hard to find errors, monitoring and logging.

**Ah Ma:** Find it. Fix it. Name it. Link it. (找错、开药、点名、对症，看病一样简单。)

Question: "Use Docker." What is missing from this case study answer? Answer: How it solves this company's problem. Find, fix, name, LINK. Tie the tool back to the problem in the case.

### QuickFood at seven P M

**QuickFood:** It's seven P M! Everyone is hungry! Why is the app down?

**Kubernetes:** Because you test by hand, deploy by hand, and prayed at dinner time.

**Mei:** Five components, five tools. Git and GitHub, so many developers can work safely.

**Aina:** GitHub Actions, because everything was manual.

**Kubernetes:** Me! Fifteen extra copies for dinner. Gone by midnight.

**Mei:** Terraform and Ansible, because the environments didn't match.

**Monitoring:** And me, because nobody could find the errors!

**Aina:** Every tool answers one complaint from the case.

Question: Why is Kubernetes right for QuickFood in particular? Answer: It scales containers up for lunch and dinner peaks. Always tie the tool to the case: here, downtime at peak ordering hours.

### Emergency at the bank

**FinTech:** Critical defect in production! We are on version two point three. And version two point four is only half finished!

**Aina:** Just release two point four quickly?

**Mei:** No! You'd ship unfinished code to a bank!

**Git flow:** Hotfix room. Now. Branch from the tag. Nobody touches develop.

**Git:** Branch from the production tag. Fix it, test it. Then a pull request into main. No direct push. Main is protected.

**Git:** Tag it, deploy it, and merge the fix back into develop and the release branch. Or the bug comes back.

**Mei:** So Git flow wins. Release branches, hotfix branches, and tags.

**Aina:** Why not the others?

**Mei:** GitHub flow has no branch to stabilise a release. Trunk-based development needs mature testing and feature flags, and they don't have that yet.

**Ah Ma:** Branch from the old tag. Fix it, send it to main. Tag it and ship it. Bring it back home. (旧标开枝，修好进主，贴标上线，合回开发。)

Question: After the hotfix goes live, what do people forget? Answer: Merge it back into develop and the release branch. Without the merge back, version 2.4.0 would bring the bug back.

### ExpressFood gets organised

**QuickFood:** React team installs by hand. Java team installs by hand. The database lost its memory. Again.

**Docker:** Three teams, three containers. One network. Let me unpack.

**Docker:** Frontend faces the public. Backend does the work. And MySQL gets a volume, so it keeps its memory.

**Mei:** One network, so they find each other by name. Docker Hub for the images. Compose to run it all.

**Kubernetes:** Busy? Copy the backend, put a load balancer in front. And never deploy latest. Latest is a liar. It keeps changing.

**Docker:** Broken release? Run the previous tag.

**Aina:** And the data also goes back?

**Mei:** No! That's the trap. The image rolls back. The database does not. So back it up first.

**Ah Ma:** More copies share the load. Every version wears a tag. Check who is sick. Broken? Bring the old one back. (多开几个有人分，每个版本贴标签，有病要查，坏了换旧的。)

Question: You roll back the backend image. What does NOT roll back with it? Answer: The data in the MySQL volume. Only the image version changes. Database changes need backups and backward-compatible migrations.

### One last cup

**Aina:** Okay. So Dev and Ops made up. Git keeps receipts. Docker travels light.

**Mei:** Terraform wants it in writing. Auntie Ansible checks the house. The neighbour watches, the diary explains.

**Ops:** Honestly? I sleep at night now.

**Dev:** I test before I throw. I mean, before I share.

**Mei:** Before you write anything in the exam. Define, explain, name a tool, give an example.

**Aina:** And if you panic, just remember the gossip.

**Ah Ma:** Good luck! Ah Ma is proud of you already. (加油，好好考！)
