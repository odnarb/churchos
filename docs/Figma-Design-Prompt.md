# 🎯 Figma Design Requirement — ChurchOS V1 (Pastoral-Aligned)

---

## Context (Read First)

You will be given a product document (V0).  
This document is the **single source of truth for product scope and philosophy**.

- Use it directly  
- Do NOT rewrite or reinterpret core features  
- Translate it into **clear, usable product design**

Reference:
- ChurchOS V1 core spec  
- Rock RMS analysis (for contrast, not replication)

---

## 🧠 Product Mindset (CRITICAL)

This is **NOT a typical SaaS dashboard**.

Design for:
- pastors
- admins
- volunteers (non-technical)

Guiding principles:
- “people over tasks”
- “no training required”
- “clarity over power”
- “reduce things falling through the cracks”

Avoid:
- clutter
- enterprise complexity
- CRM-style overload

---

## 🎨 Design Goals

Create a **calm, operational + pastoral interface** that helps a church answer:

> “What’s happening this week, and who needs care?”

Design should feel:
- simple
- structured
- relational (people-centered)
- not “corporate software”

---

## 🧱 Required Screens (V1 Scope)

Design **6–8 core screens max**

---

### 1. Dashboard (Home)

Purpose: immediate clarity

Include:
- upcoming events (this week)
- volunteer gaps
- overdue care items
- quick snapshot of activity

Design goal:
→ “I understand the week in 10 seconds”

---

### 2. Calendar / Events View

- weekly + monthly toggle
- click into event detail
- show ownership + staffing needs

Event detail includes:
- owner
- roles needed
- assigned people
- notes
- linked care items

---

### 3. Serving Plans (Volunteers)

Must be:
- extremely simple
- mobile-friendly

Features:
- roles per event
- assigned people
- confirm / decline (1 click)
- highlight missing roles

Design goal:
→ zero training required

---

### 4. People & Families (Lite)

NOT a CRM.

Include:
- simple person profile
- family grouping
- ministry involvement
- notes + care actions

Design goal:
→ relational awareness, not data management

---

### 5. Care & Follow-Up

Core differentiator.

Include:
- list of care actions
- tied to people/events
- owner + due date
- status (open / complete)

Examples:
- follow-up with visitor
- check on sick member

Design goal:
→ make care visible + trackable

---

### 6. Groups (Lite)

- simple group list
- members
- linked events

---

### 7. Internal Communication (Contextual)

NOT Slack.

- comments tied to:
  - events
  - care items
  - assignments

Design goal:
→ communication stays in context

---

## 🧭 Navigation Structure

Keep it extremely simple:

Primary nav:
- Dashboard
- Calendar
- Serving
- People
- Care
- Groups

Avoid deep nesting.

---

## 🎯 UX Requirements

### Simplicity Rules

- Every screen must answer: “What do I do next?”
- Use clear labels (no clever naming)
- Minimize clicks
- Avoid configuration-heavy UI

---

### Volunteer-First Design

Assume:
- low tech literacy
- mobile usage
- limited time

So:
- big buttons
- clear actions
- minimal text

---

### Ownership Clarity

Every object should clearly show:
- who owns it
- what needs action
- what’s incomplete

---

## 🎨 Visual Style

- clean, minimal
- soft colors
- whitespace for clarity
- subtle emphasis

Tone:
- calm
- trustworthy
- human

---

## 🚫 Explicit Anti-Patterns

Do NOT design:
- complex filters everywhere
- heavy CRM tables
- analytics-first dashboards
- multi-step workflows for basic tasks
- feature bloat

---

## 📦 Output Requirements

Produce:

- 6–8 high-fidelity screens
- clickable prototype flow
- mobile-aware layouts (Serving + Dashboard minimum)
- component system (buttons, cards, lists)

---

## 🧩 Interaction Flows

1. Create event → assign volunteers  
2. Volunteer confirms role  
3. Add care item → assign → complete  
4. View dashboard → act on gaps  

---

## 🧠 Final Design Test

Can a volunteer:
- understand it instantly?
- use it without training?

Can a pastor:
- see who needs care?
- know what’s happening this week?

If not → simplify.

---

## 🔥 One-Line Summary

Design a system that:

> feels like a calm weekly planner + care tracker for a church  
—not a complex church database.