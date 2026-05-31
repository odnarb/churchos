# ChurchOS Idea Development

## Church Network Layer

Allow churches to connect to other churches inside ChurchOS.

### Examples

#### Shared Events

Churches nearby can publish:

- conferences
- worship nights
- youth events
- mission trips

Other churches can subscribe to or promote them instantly.

#### Shared Sermon Library

Pastors can optionally share sermons.

Other churches can:

- watch them
- reuse sermon outlines
- run sermon series together

Think GitHub for sermons.

#### Volunteer Sharing

Small churches often lack volunteers. Nearby churches could share:

- worship teams
- childcare workers
- event volunteers

#### Shared Mission Projects

Churches can collaborate on:

- disaster relief
- food banks
- missions

And coordinate the work inside the platform.

#### Church Discovery

A person moving cities could open ChurchOS and see:

- nearby churches
- events
- livestreams
- sermon styles
- theology tags

---

## Sermon to Instant Media Engine

Pastors spend hours every week turning a sermon into:

- a YouTube upload
- a podcast
- clips
- social posts
- an email summary
- a small-group discussion guide

Most churches do not have staff for this.

### The Feature

A pastor uploads one sermon video or audio file. ChurchOS automatically generates:

1. Sermon summary
   - short summary
   - key points
   - scripture references
2. Social clips
   - 5 to 10 short clips
   - vertical format
   - captions added
3. Discussion guide
   - small-group questions
   - reflection prompts
4. Devotional
   - a 3 to 5 day devotional from the sermon
5. Blog post
   - sermon turned into a website article
6. Podcast
   - cleaned audio plus publishing support

### Why Pastors Would Love This

Pastors already spend 8 to 20 hours preparing sermons weekly. This turns one sermon into an entire content pipeline and massively amplifies their work.

### What It Replaces

Churches currently juggle:

- YouTube editing
- social media volunteers
- podcast editing
- blog writing
- email writing

ChurchOS automates that stack.

### Why This Spreads Fast

Pastors talk to other pastors about sermons constantly. A line like this spreads quickly:

> "I upload my sermon and it creates all my media automatically."

### Strategic Note

You could launch ChurchOS with only this feature and still get traction. Everything else, including ChMS, apps, events, and giving, can follow later.

---

## Plugin Architecture From Day One

If ChurchOS is not modular, it will eventually become a giant monolith like most church software. That kills ecosystems.

### The Decision

Build ChurchOS so that almost everything is a module or plugin, not core code.

Core responsibilities should stay very small:

- auth
- database
- permissions
- plugin loader
- API
- UI framework

Everything else should be modules.

### Example Modules

These should be installable and uninstallable:

- giving
- sermons
- events
- messaging
- prayer wall
- needs wall
- volunteer scheduling
- kids check-in
- accounting
- small groups
- Bible reading plans
- livestream
- AI sermon tools
- facility booking

Each church installs only what it needs.

### Why This Matters

Church needs vary wildly.

A 50-person church needs:

- sermons
- events
- prayer
- giving

A 5,000-person church needs:

- CRM
- volunteer management
- facility scheduling
- check-in systems
- finance

Plugins let the platform adapt.

### Developer Ecosystem

If plugins exist, you can create a ChurchOS marketplace. Developers can build modules that are:

- free
- paid
- ministry-specific

Examples:

- Catholic liturgy planner
- youth ministry tools
- missions management
- counseling scheduling

This is how you suddenly get hundreds of contributors.

### Why WordPress Won

WordPress core is small. The power is:

- plugins
- themes

ChurchOS could follow the same model.

### The Mistake to Avoid

Most church platforms did this:

- core platform
- plus 50 hardcoded features

Then they became:

- slow
- bloated
- impossible to customize

That is exactly what happened to platforms like Rock RMS.

### Winning Architecture

~~~text
churchOS core
    ↓
plugin system
    ↓
feature marketplace
~~~

That is what allows the platform to grow without you building everything yourself.

---

## Avoid "Cathedral Before Community"

Developers often think:

> "We need a complete church operating system before anyone can adopt it."

So they build:

- CRM
- giving
- events
- groups
- messaging
- apps
- livestream
- accounting
- volunteer scheduling
- check-in
- facility management

### Result

You get 3 to 5 years of development before a single church uses it. By then:

- the team burns out
- requirements drift
- churches never adopt

This pattern has killed many church tech projects.

### The Winning Pattern

Start with one extremely painful problem. Then grow outward.

Example progression:

1. Solve one killer problem.
   - sermon to media pipeline
   - or a simple church website plus sermons
2. Add one operational feature.
   - events
   - volunteer signup
   - small groups
3. Add member management.
4. Add giving.
5. Add a mobile app.

### Why This Works

Churches adopt tools incrementally. They do not replace their entire system at once.

They start with:

> "We'll try this for sermons."

Then later:

> "Maybe we can move events here too."

### The Real Secret

The first feature should be something that:

- solves a weekly pain
- creates visible value
- requires almost no migration

Uploading sermons does not require migrating member data. That is a huge advantage.

### Another Open-Source Trap

A second killer is lack of clear product leadership.

Open-source projects often become:

- endless debates
- design committees
- slow decisions

The successful model is BDFL, "Benevolent Dictator for Life."

Examples:

- Linux -> Linus
- Python -> Guido
- WordPress -> Matt

You set the direction. The community contributes.

### Honest Take

The instincts in these notes align with successful platform patterns:

- open plus hosted hybrid
- plugin ecosystem
- transparency
- community contributions
- ministry focus

Those are strong signals.

---

## The Real Buyer Is Usually the Operator

Startups often assume the buyer is the pastor, so they build around:

- sermons
- theology
- ministry ideas

But the pastor often does not run the systems.

### The Real Operator

In most churches, day-to-day tech is run by:

- executive pastors
- operations directors
- church administrators
- communications directors
- volunteer IT people

These people handle:

- websites
- giving tools
- databases
- apps
- livestream
- email systems
- event calendars

They care about workflow, not theology.

### What Operators Want

Operators want:

- fewer tools
- less manual work
- simple dashboards
- automation
- easy volunteer coordination

Typical pain:

> "Why do I have to update events in 4 places?"

### Example Church Stack Today

Many churches run:

- Planning Center
- Mailchimp
- Squarespace
- YouTube
- Subsplash
- Stripe
- Google Docs
- Excel

That is 8 to 10 systems. Operators hate this.

### Winning Positioning

Not:

> "Better church software"

But:

> "Run your entire church from one system."

Or:

> "Replace 8 tools with one."

### Why This Matters

Pastors care about:

- people
- preaching
- discipleship

Operators care about:

- systems
- efficiency
- coordination

The common pattern is:

1. Pastor sees the vision and approves.
2. Operator tests the tool and decides.
3. Church adopts it.

### Quick Reality Check

If ChurchOS solves:

- website
- sermons
- events
- messaging

You already eliminate four tools for many churches. That is a big deal.

---

## Church Landscape Notes

Most U.S. churches are small, with a median of roughly 60 to 65 regular attendees. At the same time, about 70 percent of churchgoers attend the largest 10 percent of congregations, generally those above roughly 250 attendees.

### Church Size Breakdown

- Small, 1 to 100 attendees: about 59 percent of churches, median around 60 worshippers, but only about 14 percent of total attendees
- Medium-small, 100 to 499 attendees: about 35 percent of churches
- Medium, 500 to 999 attendees: about 4 percent of churches
- Large, 1,000 to 1,999 attendees: about 2 percent of churches
- Megachurches, 2,000 plus: a small percentage of churches, but a growing share of total worshippers, with more than 1,300 churches in this category

### Denomination Snapshot

- Southern Baptist Convention: about 47,198 congregations in 2022
- National Baptist Convention, USA, Inc.: about 31,000 congregations in 2013
- United Methodist Church: about 30,051 congregations in 2020
- Non-denominational: about 44,319 congregations in 2020
- Evangelical churches with weekly attendance above 2,000: more than 1,800

### Reference

https://en.wikipedia.org/wiki/List_of_megachurches_in_the_United_States

---

## Raw Roadmap Notes

These notes reflect the main strategic direction:

- develop a roadmap and flowchart that reflect the findings
- keep the core small, likely TypeScript, Express or similar, and Vite or similar
- let church admins add features as needed
- start with a pastor sermon to content publishing pipeline
- later incorporate operations-level features
- later incorporate the church network layer
- document features clearly and early so they can be translated to other languages and stacks later
- avoid locking the project to one database or language
- build community early
- make the code public early
- talk to church developers
- talk to bloggers
- talk to pastors
- talk to content creators

### Later Note: Encryption and Identity

There is also a later idea around encryption and trust signals, tied loosely to the early Christian fish symbol and mutual recognition.

---

## Foundational Roadmap

### Phase 0: Vision and Specification

Goal: prevent tech lock-in and keep the project portable for decades.

Actions:

- write clear English specifications for every system component
- document data models
- document feature behavior
- document API contracts
- document workflows

Treat documentation as the primary artifact, not just the code.

Principles:

- English spec over code
- portable architecture
- modular features
- language-agnostic and database-agnostic design

Outputs:

- architecture.md
- feature-specs/
- workflows/
- contributor guide

This makes the project resilient if:

- TypeScript stops being the right choice
- better databases appear
- a Rust or Go rewrite becomes desirable

### Phase 1: Small Core Platform

Goal: build the minimal ChurchOS kernel.

Initial stack ideas:

- TypeScript
- Express or Fastify
- Vite frontend
- SQLite or Postgres
- minimal REST API

Core features only:

- authentication
- roles
- content publishing
- plugin or module system
- simple admin UI

The key rule is that the core must stay tiny.

### Phase 2: Sermon to Content Pipeline

This is the first real feature because it solves a universal church need.

Pipeline:

~~~text
Pastor Sermon
↓
Audio/Video Upload
↓
Transcript Generation
↓
Content Extraction
↓
Auto-generated Outputs
~~~

Outputs:

- blog article
- devotional
- study guide
- social clips
- podcast feed
- newsletter content

This turns one sermon into 10 pieces of ministry content.

This alone could replace tools like:

- sermon hosting platforms
- blog CMS
- podcast CMS

### Phase 3: Admin Feature Modules

Church admins enable modules as needed.

Example modules:

- member directory
- prayer requests
- event management
- volunteer scheduling
- giving tracking
- small group management

Key principle: feature modules should not bloat the core.

Example install model:

~~~bash
churchos module install events
churchos module install giving
churchos module install prayer
~~~

### Phase 4: Church Operations Layer

Now the platform starts becoming a church operating system.

Operational tools:

- facility scheduling
- ministry dashboards
- attendance tracking
- pastoral care CRM
- budgeting tools
- outreach management

This phase moves beyond media and content.

### Phase 5: Church Network Layer

Now the long-term vision emerges. Churches connect into a federated network.

Capabilities:

- shared sermon libraries
- cross-church events
- mission coordination
- ministry collaboration
- shared content discovery

Think ActivityPub for churches, but without the chaos of social media.

### Phase 6: Encryption and Identity

The IXOYE idea fits a deeper concept: Christian identity verification without central authority.

Early Christians used symbols like the fish because they needed:

- trust signals
- secure identification

Modern equivalents could include:

- cryptographic identity keys
- decentralized trust verification
- church-signed credentials

Possible uses:

- verify pastors
- verify church leadership
- support private church networks
- support secure pastoral communication

This layer should come later, not early.

### Parallel Track: Community Building

This should start immediately.

Steps:

- open-source repo
- public roadmap
- Discord server
- contributor guide
- talk to church developers
- talk to pastors
- talk to Christian bloggers
- talk to Christian content creators

You are not just building software. You are building a movement around church infrastructure.

### Development Philosophy

Avoid the mistakes of church SaaS.

Typical church SaaS problems:

- expensive
- closed-source
- vendor lock-in
- bloated features
- slow innovation

ChurchOS principles:

- open
- modular
- simple
- portable
- community-driven

### High-Level System Flow

~~~text
                 ChurchOS Core
                        |
            ---------------------------
            |            |            |
        Content       Admin        Identity
        Pipeline      Modules      Layer
            |            |            |
        Sermons      Church Ops    Encryption
        Podcasts     Events        Trust Network
        Blogs        Members       Verified Pastors
            |
        Church Network
            |
      Cross-church collaboration
      Content sharing
      Ministry coordination
~~~

### Strategic Advantage

The opportunity here is not just software.

The opportunity is open infrastructure for churches.

Right now the ecosystem is fragmented across:

- sermon platforms
- giving platforms
- church management systems
- social media
- website CMS
- email platforms

ChurchOS could become the Linux of church infrastructure.

---

## Other Strategic Areas to Think About

1. Data ownership
   - churches must own and export all data
   - simple backup and migration tools
   - no vendor lock-in
2. Offline-first capability
   - some churches have bad internet
   - local-first sync model
   - usable during outages
3. Multi-language support
   - churches are global
   - built-in i18n from day one
4. Self-host vs managed
   - self-host baseline
   - optional managed service later
5. Simple install
   - "docker compose up"
   - 5 to 10 minute setup
6. Plugin marketplace
   - community modules
   - free and paid options
7. Sermon intelligence
   - transcript search
   - verse detection
   - topic tagging
8. Bible integration
   - verse lookup
   - scripture linking
   - sermon cross-references
9. API-first design
   - everything accessible via API
   - easy integrations
10. Import tools
   - migrate from existing systems
   - CSV and API imports
11. Mobile-first usage
   - pastors often work on mobile
   - quick sermon publishing
12. Identity layer later
   - pastor verification
   - church verification
   - trust graph
13. Federation
   - churches optionally connect
   - share resources
   - missions coordination
14. Security
   - strong permission model
   - audit logs
15. Documentation excellence
   - diagrams
   - architecture specs
   - language-agnostic design

---

## Five MVP Features

1. Sermon to content pipeline
   - upload sermon
   - auto transcript
   - generate blog, devotional, and notes
2. Content publishing
   - simple church website pages
   - sermon library
   - podcast feed
3. Member directory, light
   - basic people records
   - roles such as pastor, staff, and volunteer
4. Events
   - services
   - ministries
   - calendar
5. Modular system
   - enable or disable features
   - plugin architecture

---

## Overdevelopment Warning

Yes, overdevelopment too early is a risk. Do not do that.

---

## Care, Safety, and Accountability Layer

Leadership issues can arise, and the Bible offers a framework for dealing with them. This should become a serious feature set later, not a side tool.

### Potential Features

#### Incident Reporting

- anonymous or named reports
- harassment, abuse, financial misconduct, leadership concerns
- attachments, timeline, witnesses

#### Case Management

- secure intake
- status tracking
- restricted access
- notes, evidence, follow-ups

#### Third-Party Investigator Mode

- outside reviewer access
- temporary scoped permissions
- full audit trail of every action

#### Chain of Accountability

- who received the report
- when it was escalated
- whether required steps happened
- whether conflicts of interest exist

#### Policy and Response Templates

- intake checklist
- investigation workflow
- interview guide
- resolution and restoration steps

#### Safety Guardrails

- immutable logs
- encryption later
- role separation
- mandatory escalation rules for severe cases

### Framing

This is not "church drama software." It is church integrity infrastructure.

### Placement

Add it later under a phase like:

- reporting
- investigations
- reconciliation workflows
- third-party oversight

### Caution

Do not put this in the early MVP. It raises legal, privacy, and trust stakes very quickly.

### Best Early Move

Document it now as a future module, but keep the core product focused first.

---

## Biblical Church Operations to Consider

### 1. Eldership and Leadership Governance

Biblical basis:

- 1 Timothy 3
- Titus 1
- Acts 14:23

Church leadership is plural elders, not a single CEO model.

Possible features:

- elder board documentation
- leadership decisions log
- elder meeting notes
- governance records
- leadership accountability tracking

Why this matters: many churches lose institutional memory of decisions.

### 2. Church Discipline and Restoration Process

Biblical basis:

- Matthew 18:15-17
- Galatians 6:1

Biblical flow:

- private correction
- bring witnesses
- bring before the church
- restoration

Possible system support:

- conflict resolution workflow
- mediation tracking
- reconciliation status
- elder review

This prevents chaos and protects both sides.

### 3. Pastoral Care and Shepherding

Biblical basis:

- 1 Peter 5:2
- Hebrews 13:17

Churches should know:

- who is sick
- who needs counseling
- who needs visitation
- who has not attended

Possible features:

- pastoral care CRM
- visitation notes
- prayer tracking
- care follow-ups

This is very different from a corporate CRM.

### 4. Deacon Ministry and Practical Needs

Biblical basis:

- Acts 6:1-6

Deacons handled:

- food distribution
- widows
- practical needs

Possible features:

- needs request system
- benevolence fund tracking
- volunteer care teams
- service scheduling

### 5. Spiritual Gift Coordination

Biblical basis:

- Romans 12
- 1 Corinthians 12

Church members have gifts.

Possible features:

- gift profiles
- ministry matching
- volunteer discovery

Example: "Need someone with a teaching gift for youth."

### 6. Discipleship Tracking

Biblical basis:

- Matthew 28:19-20

Churches are commanded to make disciples, not just run services.

Possible features:

- discipleship groups
- mentoring relationships
- Bible reading plans
- spiritual growth milestones

### 7. Prayer Infrastructure

Biblical basis:

- James 5:16

Possible features:

- prayer request board
- private prayer groups
- answered prayer tracking

Churches underestimate how important this is.

### 8. Financial Transparency

Biblical basis:

- 2 Corinthians 8:20-21

Paul emphasized financial integrity.

Possible features:

- transparent giving reports
- elder oversight logs
- audit history

This builds trust.

### 9. Missions Coordination

Biblical basis:

- Acts 13

Possible features:

- missionary profiles
- missions updates
- support tracking
- prayer support

### 10. Baptism and Membership Records

Biblical basis:

- Acts 2:41

Possible features:

- baptism records
- membership covenant tracking
- class completion

### 11. Testimony Archive

Churches historically preserved testimonies.

Possible features:

- salvation testimonies
- answered prayer testimonies
- church history timeline

This becomes powerful over decades.

### 12. Church Conflict and Integrity System

This ties back to the earlier accountability module.

Includes:

- abuse reporting
- leadership misconduct reporting
- investigation workflow
- third-party access

### Strategic Insight

Most church software focuses on:

- events
- donations
- attendance

But biblical church life revolves around:

- discipleship
- shepherding
- service
- restoration
- prayer
- teaching

The platform should support those realities.

### Additional Idea: Spiritual Health Dashboard

Not just attendance, but indicators like:

- discipleship group participation
- prayer activity
- volunteer engagement
- care visits

This helps elders see actual church health.

### Final Thought

ChurchOS as open infrastructure is powerful because churches historically ran on shared infrastructure:

- letters
- councils
- shared doctrine
- missionary networks

ChurchOS could become the digital version of that infrastructure.

---

## Church-Specific Operating Realities

### 1. Authority Is Distributed, Not Hierarchical

Companies look like:

- CEO
- managers
- employees

Churches look more like:

- elders
- pastors
- deacons
- ministry leaders
- volunteers

Authority is shared and contextual. Biblical precedent appears in Acts and in the elder qualifications from 1 Timothy.

Example:

- a youth pastor can manage youth volunteers
- a youth pastor can schedule youth events
- a youth pastor should not edit finances
- a youth pastor should not discipline members
- a youth pastor should not modify elder decisions

So you need multi-layer permissions, not simple flat roles.

Think in terms of:

- role
- ministry
- context

Example permission model:

~~~text
User: John
Role: Ministry Leader
Scope: Youth Ministry
Permissions:
  events.manage
  volunteers.manage
  messages.send
~~~

### 2. Churches Change Leadership Often

Pastors move. Elders rotate. Volunteers change constantly.

Typical church software assumes stable staff. Church reality includes:

- heavy volunteer turnover
- ministry leaders changing yearly
- pastors changing suddenly

Design implication: ownership must belong to the church entity, not the individual.

Critical requirements:

- leadership transition tools
- role transfer
- historical records
- safe access revocation

Otherwise churches lose data every leadership change.

### 3. Churches Are Hybrid Public and Private Communities

Church life has two layers.

Public layer:

- sermons
- events
- livestream
- website

Private layer:

- counseling
- discipline
- prayer requests
- benevolence
- pastoral notes

These must be strictly separated.

Example separation:

- public content
  - sermons
  - blog
  - events
- member content
  - prayer requests
  - groups
  - directory
- leadership content
  - counseling notes
  - discipline cases
  - elder discussions

Without this separation, you create massive privacy problems.

### 4. Churches Run on Volunteers

This breaks almost every SaaS workflow.

Businesses assume:

- trained staff
- full-time operators
- standardized processes

Church reality often means:

- volunteers log in once a week
- people forget passwords
- people make mistakes
- turnover is high

Design implication: everything must be:

- extremely simple
- forgiving
- easy to undo

Helpful features:

- volunteer mode UI
- simplified dashboards
- step-by-step flows

### Bonus: Churches Do Not Migrate All at Once

They adopt tools one piece at a time:

~~~text
start with sermons
↓
add events
↓
add volunteers
↓
add giving
↓
add CRM
~~~

That fits the modular plugin architecture.

If you require full migration at the start, adoption dies.

### One More Biblical Reality

The church is not just an organization. It is:

- a body
- a community
- a mission network

Scripture repeatedly describes the church as a body with many parts in 1 Corinthians 12. The software should reflect collaboration and interdependence, not rigid corporate structure.

### Honest Take

The architecture direction here is surprisingly correct for this space:

- small core
- plugin ecosystem
- open infrastructure
- church network layer

Those align well with how churches actually operate.

---

## Early Church Network Patterns

### 1. The Epistle Network, Information System

Letters circulated between churches. Examples include:

- Romans
- 1 Corinthians
- Colossians

Paul explicitly instructed churches to share letters. Colossians 4:16 is the clearest example.

Operationally:

~~~text
Church A
   ↓
Letter sent
   ↓
Church B
   ↓
Copied and circulated
   ↓
Church C
~~~

ChurchOS implication:

- sermon libraries
- theological resources
- ministry guides
- leadership training

This is not social media. It is curated church-to-church exchange.

### 2. Traveling Leaders, Accountability System

Early churches had recognized traveling leaders, including:

- Paul
- Barnabas
- Timothy
- Titus

They served as:

- teachers
- investigators
- conflict mediators
- doctrinal guards

Example situation: Paul confronts leadership problems in Corinth.

Operationally:

~~~text
Local church issue
     ↓
Regional leader sent
     ↓
Investigation
     ↓
Correction / teaching
~~~

ChurchOS implication:

- certified investigators
- conflict mediation
- outside church review
- doctrinal advisory network

### 3. The Jerusalem Council, Dispute Resolution System

The early church resolved major doctrinal disputes through a council process.

Issue:

- do Gentile believers need to follow Jewish law?

Process:

~~~text
Local dispute
↓
delegates sent
↓
leaders gather
↓
decision issued
↓
letters sent to churches
~~~

ChurchOS implication:

- inter-church councils
- theological review
- conflict mediation panels

This should be optional and network-based, not mandatory.

### 4. Resource Sharing, Mutual Aid Network

Churches supported each other financially. Paul organized relief for Jerusalem, especially in 2 Corinthians 8 to 9 and Acts 11.

Operationally:

~~~text
Church A abundance
↓
relief fund
↓
Church B need
~~~

ChurchOS implication:

- disaster response
- missions funding
- church planting support

### 5. Trusted Identity Signals

Early Christians used symbols and letters of recommendation.

Examples:

- fish symbol, IXOYE
- letters confirming leadership

Relevant reference: 2 Corinthians 3:1.

This functioned as a trust verification system.

ChurchOS implication:

- verified pastors
- verified churches
- trusted ministry networks

This aligns directly with the later cryptographic identity concept.

### What This Reveals

The early church already had rough equivalents for:

| Function | Early Church | ChurchOS Equivalent |
| --- | --- | --- |
| Information sharing | circulating epistles | sermon libraries |
| Conflict mediation | traveling leaders | third-party investigators |
| Doctrinal governance | councils | church networks |
| Resource sharing | relief collections | missions coordination |
| Trust verification | letters of recommendation | identity layer |

ChurchOS is not inventing something totally new. It is digitizing how the church historically functioned.

### Strategic Insight

Most church software builds tools for individual churches.

Historically, the church often functioned as a network of churches.

That is why the network layer idea is unusually powerful.

---

## Shared Funding Thoughts

Acts 2:44-45 and Acts 4:32-35 describe the early church in Jerusalem practicing radical communal sharing. Believers held everything in common, sold property to fund needs, and distributed resources so no one in the community was left in need.

### Key Aspects of Early Church Sharing

- one heart and soul
- voluntary asset liquidation
- distribution based on need
- a shared, common mentality
- daily life together in fellowship and prayer

### Funding Questions

The platform may eventually need to be funded by the church itself.

Open questions in the notes:

- can costs be shared so small churches can still afford the platform?
- can churches lift each other up financially?
- can the platform become fully community-driven and community-supported?

There is also a passing comparison to The Fish Radio model.

---

## EMF Notes

### Intent

"I want to take down Educational Media Foundation (EMF)."

### Salem / The Fish Sale Notes

Salem Media Group sold seven "The Fish" branded contemporary Christian music stations to EMF in a deal valued around $80 million. The notes mention the transition closing in early 2025 and the stations moving to noncommercial formats such as K-LOVE or Air1.

Key details captured in the notes:

- total deal value: $80 million for seven stations
- affected markets: Los Angeles, Atlanta, Dallas, Cleveland, Portland, Sacramento, and Colorado Springs
- EMF took operational control on February 1, 2025
- separate Nashville-area Fish stations were also sold in 2024 for $7 million

### EMF Financial Notes

The notes describe EMF as:

- a donor-funded nonprofit
- roughly $168 million in annual expenses
- heavily weighted toward broadcasting and salaries
- holding more than $1.1 billion in assets
- aggressively expanding through station acquisitions
- reporting top executive compensation around the $500,000 range

Additional note from the draft:

> Holy cow their compensation packages are insane

### Reference

https://projects.propublica.org/nonprofits/organizations/942816342

---

## Open Question

What is the ECFA?
