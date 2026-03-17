The Feature: Church Network Layer

Allow churches to connect to other churches inside churchOS.

Examples:

Shared Events

Churches nearby can publish:
conferences
worship nights
youth events
mission trips

Other churches can subscribe or promote them instantly.

Shared Sermon Library

Pastors can optionally share sermons.

Other churches can:
watch
reuse sermon outlines
run sermon series together

Think GitHub for sermons.

Volunteer Sharing

Small churches often lack volunteers.

Nearby churches could share:
worship teams
childcare workers
event volunteers
Shared Mission Projects

Churches can collaborate on:
disaster relief
food banks
missions

And coordinate inside the platform.

Church Discovery

A person moving cities could open churchOS and see:
nearby churches
events
livestreams
sermon styles
theology tags

-----

Sermon → Instant Media Engine

Pastors spend hours every week turning a sermon into:
YouTube upload
podcast
clips
social posts
email summary
small group discussion guide
Most churches don’t have staff for this.

The Feature

Pastor uploads one sermon video or audio.

churchOS automatically generates:

1. Sermon summary
short summary
key points
scripture references

2. Social clips
5–10 short clips
vertical format
captions added

3. Discussion guide
small group questions
reflection prompts

4. Devotional
3–5 day devotional from the sermon

5. Blog post
sermon turned into website article

6. Podcast
audio cleaned + published

Why pastors love this

Pastors already spend:

8–20 hours preparing sermons weekly.

This turns one sermon into an entire content pipeline.

It massively amplifies their work.

What it replaces

Churches currently juggle:
YouTube editing
social media volunteers
podcast editing
blog writing
email writing

churchOS automates it.

Why this spreads fast

Pastors talk to other pastors about sermons constantly.

If someone says:

“I upload my sermon and it creates all my media automatically”

That spreads very quickly.

Real secret

You could launch churchOS with only this feature and still get traction.

Everything else (ChMS, apps, events, giving) can follow later.

--

Plugin architecture from day one.

If churchOS is not modular, it will eventually become a giant monolith like most church software.

That kills ecosystems.

The Decision

Build churchOS so that almost everything is a module/plugin, not core code.

Core should be very small.

Example core responsibilities:
auth
database
permissions
plugin loader
API
UI framework

Everything else = modules.

Example Modules (or features)

These should be installable/uninstallable:
giving
sermons
events
messaging
prayer wall
needs wall
volunteer scheduling
kids check-in
accounting
small groups
Bible reading plans
livestream
AI sermon tools
facility booking

Church installs only what they need.

Why this matters

Church needs vary wildly:

A 50-person church needs:

sermons

events

prayer

giving

A 5,000-person church needs:

CRM

volunteer management

facility scheduling

check-in systems

finance

Plugins let the platform adapt.

Developer ecosystem

If plugins exist, you can create:

ChurchOS Marketplace

Developers build modules:
free
paid
ministry-specific

Examples:

Catholic liturgy planner
youth ministry tools
missions management
counseling scheduling

You suddenly get hundreds of contributors.

This is why WordPress won

WordPress core is small.

The power is:

plugins

themes

ChurchOS could follow the same model.

The mistake to avoid

Most church platforms did this:

core platform
+ 50 hardcoded features

Then they became:

slow

bloated

impossible to customize

Exactly what Rock RMS became.

The winning architecture

Think:

churchOS core
    ↓
plugin system
    ↓
feature marketplace

That’s what allows the platform to grow without you building everything.

--

The Trap: “Cathedral Before Community”

Developers think:

“We need a complete church operating system before anyone can adopt it.”

So they build:
CRM
giving
events
groups
messaging
apps
livestream
accounting
volunteer scheduling
check-in
facility management

Result:

3–5 years of development
before a single church uses it.

By then:

the team burns out
requirements drift
churches never adopt

This killed many church tech projects.

The Winning Pattern

Start with one extremely painful problem.

Then grow outward.

Example progression:

Phase 1

Solve one killer problem

Example:

sermon → media pipeline
or
simple church website + sermons

Phase 2

Add one operational feature

Example:
events
volunteer signup
small groups

Phase 3

Add member management

Phase 4

Add giving

Phase 5

Add mobile app

Why this works

Churches adopt tools incrementally.
They don't replace their entire system at once.
They start with: “We'll try this for sermons.”
Then later: “Maybe we can move events here too.”

The Real Secret

The first feature should be something that:
Solves a weekly pain
Creates visible value
Requires almost no migration

Example:

Uploading sermons does not require migrating member data.
Huge advantage.
Another Open Source Trap

The second killer:
no clear product leadership

Open-source projects often become:
endless debates
design committees
slow decisions

The successful model is: BDFL (Benevolent Dictator for Life)

Example:

Linux → Linus
Python → Guido
WordPress → Matt

You set the direction.

Community contributes.

My honest take

Your instincts so far are very aligned with successful platform patterns:
open + hosted hybrid
plugin ecosystem
transparency
community contributions
ministry focus

Those are strong signals.

--

The Mistake

Startups assume the buyer is:
the pastor

So they build tools around:
sermons
theology
ministry ideas

But the pastor often does not run the systems.

The Real Operator

In most churches the day-to-day tech is run by:
executive pastor
operations director
church administrator
communications director

volunteer IT person

These people handle:
websites
giving tools
databases
apps
livestream
email systems
event calendars

They care about workflow, not theology.

What operators want

Operators want:
fewer tools
less manual work
simple dashboards
automation
easy volunteer coordination

Example pain:

“Why do I have to update events in 4 places?”

Example church stack today

Many churches run:
Planning Center
Mailchimp
Squarespace
YouTube
Subsplash
Stripe

Google Docs

Excel

That's 8–10 systems.

Operators hate this.

The Winning Message

Not:  “Better church software”

But: “Run your entire church from one system.”

or

“Replace 8 tools with one.”

Why this matters

Pastors care about:
people
preaching
discipleship

Operators care about:
systems
efficiency
coordination

If the operator loves the tool, the church adopts it.

The pattern that wins

Pastor sees vision → approves
Operator tests tool → decides
Church adopts

Quick reality check

If churchOS solves:
website
sermons
events
messaging

You already eliminate 4 tools for many churches.

That's huge.

--

Most U.S. churches are small, with a median of 60–65 regular attendees, yet roughly 70% of churchgoers attend the largest 10% of congregations, which have over 250+ attendees. About 59% of churches are "small" (under 100 people), while large churches (1,000+) are rare but hold significant attendance. 
Church Size Breakdown (Weekly Attendance)
Small (1–100 attendees): Represents ~59% of all churches, with a median of 60 worshippers, yet they only account for ~14% of total attendees.
Medium-Small (100–499): Represents ~35% of churches, holding roughly 25 million worshippers total.
Medium (500–999): ~4% of churches, representing 8 million worshippers.
Large (1,000–1,999): ~2% of churches, representing 9 million worshippers.
Megachurches (2,000+): While low in percentage, these represent a growing share of overall worshippers, with over 1,300 churches in this category.

--

Southern Baptist Convention: ~47,198 congregations (2022).
National Baptist Convention, USA, Inc.: ~31,000 congregations (2013).
United Methodist Church: ~30,051 congregations (2020).
Non-denominational: ~44,319 congregations (2020).
Evangelical Churches: Over 1,800 churches have a weekly attendance of 2,000 or more.

--

https://en.wikipedia.org/wiki/List_of_megachurches_in_the_United_States

--

ok so we need to develop a roadmap and flowchart of sorts

so that it reflects our findings.
small core - typescript/express/vite whatever
features added by the church admin as desired
pastor sermon -> content publish pipeline
later incorporate operations-level features
later incorporate the church network layer
make awesome documentation early - features documented clearly so we can translate to any modern programming language easily if the need arises
    - better frameworks are released in some future years
    - better databases available
    - so we're not locked down by db or language except the English language for description
make a community (or discord server) early
make the code public early
talk to developers in the church
talk to bloggers
talk to pastors
talk to content creators
LATER: think also of encryption
    - early Christians used IXOYE (the fish) as a symbol, drawing half of the fish in the dirt
    - - where the other half of the fish was drawn by the other participant of the conversation to identify themselves as Christian

--

ChurchOS — Foundational Roadmap
Phase 0 — Vision & Specification

Goal: Prevent tech lock-in and keep the project portable for decades.

Actions

Write clear English specifications for every system component.

Document:

data models

feature behavior

API contracts

workflows

Treat documentation as the primary artifact, not the code.

Principles

English spec > code

portable architecture

modular features

language/database agnostic

Outputs

architecture.md

feature-specs/

workflows/

contributor guide

This makes the project resilient if:

TypeScript dies

better databases appear

a Rust or Go rewrite becomes desirable

Phase 1 — Small Core Platform

Goal: Build the minimal church operating system kernel.

Core stack (initial)

TypeScript

Express or Fastify

Vite frontend

SQLite/Postgres

minimal REST API

Core features only

authentication

roles

content publishing

plugin/module system

simple admin UI

The key rule:

Core must stay tiny.

Everything else becomes modules.

Phase 2 — Sermon → Content Pipeline

This is the first real feature because it solves a universal church need.

Pipeline:

Pastor Sermon
↓
Audio/Video Upload
↓
Transcript Generation
↓
Content Extraction
↓
Auto-generated outputs

Outputs

blog article

devotional

study guide

social clips

podcast feed

newsletter content

This turns one sermon into 10 pieces of ministry content.

This alone could replace tools like:

sermon hosting platforms

blog CMS

podcast CMS

Phase 3 — Admin Feature Modules

Church admins enable modules as needed.

Example modules

member directory

prayer requests

event management

volunteer scheduling

giving tracking

small group management

Key principle:

feature modules should not bloat the core.

Modules install like:

churchos module install events
churchos module install giving
churchos module install prayer
Phase 4 — Church Operations Layer

Now the platform starts becoming a church operating system.

Operational tools:

facility scheduling

ministry dashboards

attendance tracking

pastoral care CRM

budgeting tools

outreach management

This phase moves beyond media/content.

Phase 5 — Church Network Layer

Now the real long-term vision emerges.

Churches connect into a federated network.

Capabilities

shared sermon libraries

cross-church events

mission coordination

ministry collaboration

shared content discovery

Think:

ActivityPub for churches

but without the chaos of social media.

Phase 6 — Encryption & Identity

Your IXOYE idea actually fits a deeper concept:

Christian identity verification without central authority.

Early Christians used symbols like the fish because:

they needed trust signals

they needed secure identification

Modern equivalent could be:

cryptographic identity keys

decentralized trust verification

church-signed credentials

Example uses

verify pastors

verify church leadership

private church networks

secure pastoral communication

This layer should come later, not early.

Parallel Track — Community Building

This should start immediately.

Steps

open source repo

public roadmap

discord server

contributor guide

talk to church developers

talk to pastors

talk to christian bloggers

talk to christian content creators

You’re not just building software.

You’re building a movement around church infrastructure.

Development Philosophy

Avoid the mistakes of church SaaS.

Typical church SaaS problems

expensive

closed source

vendor lock-in

bloated features

slow innovation

ChurchOS principles

open

modular

simple

portable

community-driven

High Level System Flow

Here is the conceptual architecture.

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
The Real Strategic Advantage

The opportunity here is not software.

The opportunity is:

open infrastructure for churches

Right now the ecosystem is fragmented across:

sermon platforms

giving platforms

church management systems

social media

website CMS

email platforms

ChurchOS could become:

the Linux of church infrastructure.

--

Other strategic areas to think about

1. Data ownership

Churches must own/export all data

Simple backup + migration tools

No vendor lock-in

2. Offline-first capability

Some churches have bad internet

Local-first sync model

Works during outages

3. Multi-language support

Churches globally

Built-in i18n from day one

4. Self-host vs managed

Self-host baseline

Optional hosted service later

5. Simple install

docker compose up

5–10 minute setup

6. Plugin marketplace

community modules

free + paid

7. Sermon intelligence

transcript search

verse detection

topic tagging

8. Bible integration

verse lookup

scripture linking

sermon cross references

9. API-first design

everything accessible via API

easy integrations

10. Import tools

migrate from existing systems

CSV / API imports

11. Mobile-first usage

pastors often mobile

quick sermon publishing

12. Identity layer later

pastor verification

church verification

trust graph

13. Federation

churches optionally connect

share resources

missions coordination

14. Security

strong permission model

audit logs

15. Documentation excellence

diagrams

architecture specs

language-agnostic design

--

5 MVP features

1. Sermon → Content pipeline

upload sermon

auto transcript

generate blog / devotional / notes

2. Content publishing

simple church website pages

sermon library

podcast feed

3. Member directory (light)

basic people records

roles (pastor, staff, volunteer)

4. Events

services

ministries

calendar

5. Modular system

enable/disable features

plugin architecture

--

yes overdevelopment too early is a risk... don't do that

--

leadership issues can arise. the Bible has a framework for that
add a Care / Integrity / Investigation layer later.

That becomes a serious feature set, not just a side tool:

Incident reporting

anonymous or named reports

harassment, abuse, financial misconduct, leadership concerns

attachments, timeline, witnesses

Case management

secure intake

status tracking

restricted access

notes, evidence, follow-ups

Third-party investigator mode

outside reviewer access

temporary scoped permissions

audit trail of every action

Chain of accountability

who received the report

when it was escalated

whether required steps happened

whether conflicts of interest exist

Policy + response templates

intake checklist

investigation workflow

interview guide

resolution / restoration steps

Safety guardrails

immutable logs

encryption later

role separation

mandatory escalation rules for severe cases

Top-level framing:
this is not “church drama software” — it is church integrity infrastructure.

I’d add it later under something like:

Phase: Care, Safety, and Accountability

reporting

investigations

reconciliation workflows

third-party oversight

Big caution:
do not put this in early MVP. It raises legal, privacy, and trust stakes fast.

Best early move:
document it now as a future module, but keep core product focused first.

--

Biblical Church Operations to Consider
1. Eldership & Leadership Governance

Biblical basis:

1 Timothy 3

Titus 1

Acts 14:23

Church leadership is plural elders, not a single CEO model.

Possible features:

elder board documentation

leadership decisions log

elder meeting notes

governance records

leadership accountability tracking

Why this matters:
Many churches lose institutional memory of decisions.

2. Church Discipline / Restoration Process

Biblical basis:

Matthew 18:15–17

Galatians 6:1

Biblical flow:

private correction

bring witnesses

bring before church

restoration

Possible system support:

conflict resolution workflow

mediation tracking

reconciliation status

elder review

This prevents chaos and protects both sides.

3. Pastoral Care / Shepherding

Biblical basis:

1 Peter 5:2

Hebrews 13:17

Churches should know:

who is sick

who needs counseling

who needs visitation

who hasn't attended

Possible features:

pastoral care CRM

visitation notes

prayer tracking

care follow-ups

This is very different from a corporate CRM.

4. Deacon Ministry / Practical Needs

Biblical basis:

Acts 6:1–6

Deacons handled:

food distribution

widows

practical needs

Possible features:

needs request system

benevolence fund tracking

volunteer care teams

service scheduling

5. Spiritual Gift Coordination

Biblical basis:

Romans 12

1 Corinthians 12

Church members have gifts.

Possible features:

gift profiles

ministry matching

volunteer discovery

Example:

"Need someone with teaching gift for youth."

6. Discipleship Tracking

Biblical basis:

Matthew 28:19–20

Churches are commanded to make disciples, not just run services.

Possible features:

discipleship groups

mentoring relationships

Bible reading plans

spiritual growth milestones

7. Prayer Infrastructure

Biblical basis:

James 5:16

Possible features:

prayer request board

private prayer groups

answered prayer tracking

Churches underestimate how important this is.

8. Financial Transparency

Biblical basis:

2 Corinthians 8:20–21

Paul emphasized financial integrity.

Possible features:

transparent giving reports

elder oversight logs

audit history

This builds trust.

9. Missions Coordination

Biblical basis:

Acts 13

Possible features:

missionary profiles

missions updates

support tracking

prayer support

10. Baptism / Membership Records

Biblical basis:

Acts 2:41

Possible features:

baptism records

membership covenant tracking

class completion

A Huge One Most Platforms Ignore
11. Testimony Archive

Churches historically preserved testimonies.

Possible features:

salvation testimonies

answered prayer testimonies

church history timeline

This becomes powerful over decades.

Another Big One
12. Church Conflict / Integrity System

(what you mentioned)

Includes:

abuse reporting

leadership misconduct reporting

investigation workflow

third-party access

You already identified this well.

One Strategic Insight

Most church software focuses on:

events

donations

attendance

But biblical church life revolves around:

discipleship

shepherding

service

restoration

prayer

teaching

So the platform should support those.

One Idea I Haven't Seen Anywhere
"Spiritual Health Dashboard"

Not attendance.

But indicators like:

discipleship group participation

prayer activity

volunteer engagement

care visits

Helps elders see actual church health.

Final Thought

Your idea of ChurchOS as open infrastructure is powerful because:

Churches historically ran on shared infrastructure:

letters

councils

shared doctrine

missionary networks

churchOS could become the digital version of that infrastructure.

--

1. Authority Is Distributed, Not Hierarchical

In companies:

CEO → managers → employees.

In churches:

elders

pastors

deacons

ministry leaders

volunteers

Authority is shared and contextual.

Biblical precedent comes from the early church leadership structure described in Acts and the elder qualifications outlined in 1 Timothy.

Example

Youth pastor can:

manage youth volunteers

schedule youth events

But cannot:

edit finances

discipline members

modify elder decisions

So you need multi-layer permissions, not simple roles.

Think:

role
+
ministry
+
context

Example permission model:

User: John
Role: Ministry Leader
Scope: Youth Ministry
Permissions:
  events.manage
  volunteers.manage
  messages.send
2. Churches Change Leadership Often

Pastors move.

Elders rotate.

Volunteers change constantly.

Typical church software assumes stable staff.

Church reality:

huge volunteer turnover

ministry leaders change yearly

pastors sometimes change suddenly

Design implication:

ownership must belong to the church entity, not the individual.

Critical requirements:

leadership transition tools

role transfer

historical records

revoking access safely

Otherwise churches lose data every leadership change.

3. Churches Are Hybrid Public + Private Communities

Church life has two layers.

Public layer

sermons

events

livestream

website

Private layer

counseling

discipline

prayer requests

benevolence

pastoral notes

These must be strictly separated.

Example:

Public Content
  sermons
  blog
  events

Member Content
  prayer requests
  groups
  directory

Leadership Content
  counseling notes
  discipline cases
  elder discussions

Without this separation you create massive privacy problems.

4. Churches Run on Volunteers

This breaks almost every SaaS workflow.

Businesses assume:

trained staff

full-time operators

standardized processes

Church reality:

volunteers log in once a week

people forget passwords

people make mistakes

turnover is high

Design implication:

Everything must be:

extremely simple

forgiving

easy to undo

Example features:

volunteer mode UI

simplified dashboards

step-by-step flows

Bonus (The Big One)
Churches Don't Migrate All At Once

They adopt tools one piece at a time.

Example adoption pattern:

start with sermons
↓
add events
↓
add volunteers
↓
add giving
↓
add CRM

This aligns with the modular plugin architecture idea in your notes.

If you require full migration at the start, adoption dies.

One More Biblical Reality

The church is not just an organization.

It is:

a body

a community

a mission network

Scripture repeatedly describes the church as a body with many parts in 1 Corinthians 12.

So the software should reflect collaboration and interdependence, not rigid corporate structure.

My Honest Take

Your architecture direction is surprisingly correct for this space:

small core

plugin ecosystem

open infrastructure

church network layer

Those align very well with how churches actually operate.

--

1. The Epistle Network (Information System)

Letters circulated between churches.

Examples:

Romans

1 Corinthians

Colossians

Paul explicitly instructs churches to share letters with other churches.

Example instruction:

“After this letter has been read to you, see that it is also read in the church of the Laodiceans.”
— Colossians 4:16

Operationally this meant:

Church A
   ↓
Letter sent
   ↓
Church B
   ↓
Copied and circulated
   ↓
Church C

That is basically a distributed information network.

ChurchOS idea

Shared knowledge between churches:

sermon libraries

theological resources

ministry guides

leadership training

Not social media — curated church-to-church exchange.

Your church network layer already points this direction.

2. Traveling Leaders (Accountability System)

Early churches had recognized traveling leaders.

Examples:

Paul

Barnabas

Timothy

Titus

They served as:

teachers

investigators

conflict mediators

doctrinal guards

Example situation:

Paul confronts church leadership problems in Corinth.

Operationally this functioned like:

Local church issue
     ↓
Regional leader sent
     ↓
Investigation
     ↓
Correction / teaching
ChurchOS idea

Your earlier thought about third-party investigations fits perfectly here.

Potential features:

certified investigators

conflict mediation

outside church review

doctrinal advisory network

3. The Jerusalem Council (Dispute Resolution System)

In Council of Jerusalem the early church resolved a major doctrinal dispute.

Issue:

Do Gentile believers need to follow Jewish law?

Process:

Local dispute
↓
delegates sent
↓
leaders gather
↓
decision issued
↓
letters sent to churches

That is basically a federated governance model.

ChurchOS idea

Optional dispute resolution structure:

inter-church councils

theological review

conflict mediation panels

Not mandatory — opt-in networks.

4. Resource Sharing (Mutual Aid Network)

Churches supported each other financially.

Example:

Paul organizing relief for Jerusalem.

Referenced in:

2 Corinthians 8–9

Acts 11

Operationally:

Church A abundance
↓
relief fund
↓
Church B need
ChurchOS idea

Shared relief coordination:

disaster response

missions funding

church planting support

5. Trusted Identity Signals

Early Christians used symbols and letters of recommendation.

Examples:

fish symbol (IXOYE)

letters confirming leadership

Referenced in:

2 Corinthians 3:1

This was a trust verification system.

ChurchOS idea

Later identity layer:

verified pastors

verified churches

trusted ministry networks

Exactly like your cryptographic identity concept.

What This Reveals

The early church already had:

Function    Early Church    ChurchOS Equivalent
Information sharing circulating epistles    sermon libraries
Conflict mediation  traveling leaders   third-party investigators
Doctrinal governance    councils    church networks
Resource sharing    relief collections  missions coordination
Trust verification  letters of recommendation   identity layer

So ChurchOS isn’t inventing something new.

It’s digitizing how the church historically functioned.

The Strategic Insight

Most church software builds tools for individual churches.

But historically the church functioned as a network of churches.

That’s why your network layer idea is unusually powerful.

Very few church platforms think at that level.

--

According to Acts 2:44-45 and 4:32-35, the early church in Jerusalem practiced radical communal sharing, where believers held everything in common, considered nothing solely their own, and sold property to fund the needs of others. This voluntary sharing was motivated by love and unity, ensuring no one in their community was in need. 

Key Aspects of Early Church Sharing:
One Heart and Soul: Believers were deeply united in spirit, which drove their shared life.
Voluntary Asset Liquidation: People sold lands or houses and brought the proceeds to the apostles, notes 14th Avenue Church of Christ and YouTube.
Distribution Based on Need: Proceeds were distributed by the apostles to any who were in need, YouTube.
A "Common" Mentality: They did not claim private ownership of possessions, viewing them as resources for the community, Bible Hub and Facebook.
Daily Life: They met daily, ate together, and shared in fellowship and prayer. 

The platform needs to become funded by the church itself.
Share costs where small churches can't afford the platform, although small.

Having an income is considered OK, but can we lift each other up? Can we support each other? Can we move this to totally community-driven and supported?
Like The Fish Radio?

--

I want to take down Educational Media Foundation (EMF)

Salem Media Group sold a portfolio of seven "The Fish" branded contemporary Christian music stations to the Educational Media Foundation (EMF) in a deal valued at $80 million. The transaction, which closes the "Fish" format era, was announced in late 2024 and completed in early 2025 to help Salem repay long-term debt. 
Key Details of the Sale:
Total Deal Value: $80 million for seven stations.
Key Markets Affected: Los Angeles (KFSH-FM), Atlanta (WFSH-FM), Dallas (KLTY-FM), Cleveland (WFHM-FM), Portland (KFIS-FM), Sacramento (KKFS-FM), and Colorado Springs (KBIQ-FM).
Transition Date: EMF took over operational control on February 1, 2025.
New Formats: The stations were converted to noncommercial formats, with some moving to K-Love and others to Air1.
Additional Divestitures: Separate from the main $80M deal, Salem sold its Nashville-area "Fish" stations to EMF for $7 million in 2024. 
Background on the Sale:
The sale was part of a broader financial restructuring for Salem Media Group, which saw its share price drop significantly and sought to reduce its debt load. The sale allowed Salem to focus on its talk and conservative media programming, while transferring the Christian music format to the non-profit operator

---

The Educational Media Foundation (EMF), parent of K-LOVE and Air1, operates with over $168 million in annual expenses, heavily driven by broadcasting costs ($98.8 million) and salaries ($66.2 million). As a donor-funded non-profit with over $1.1 billion in assets, it aggressively expands by purchasing stations, such as a recent $80 million acquisition from Salem Media. 
Financial Highlights & Costs
Operating Expenses: Total expenses are approximately $168 million, with a major portion directed toward broadcasting and employee compensation.
Station Acquisitions: EMF consistently acquires radio stations, including a notable $80 million deal for Salem Media Group's remaining Contemporary Christian stations in late 2024. Other recent, smaller acquisitions include stations for $200,000 in California and $16,000 in New Mexico.
Revenue Source: EMF is primarily funded by listener donations (approx. 97.6% of revenue), raised through biannual "Share-a-Thons".
Asset Value: The organization holds over $1.1 billion in total assets.
Executive Compensation: Reports indicate top executive salaries can reach around $500,000 annually. 
EMF is a 501(c)(3) nonprofit organization, meaning it is tax-exempt and held for charitable purposes.

--

https://projects.propublica.org/nonprofits/organizations/942816342

Holy cow their compensation packages are insane

--

what is the ecfa?
https://www.ecfa.org/MemberProfile.aspx?ID=9101