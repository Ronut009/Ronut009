<!--
  ⚠️  DO NOT EDIT README.md DIRECTLY — it is generated.
  Edit this file (README.template.md) instead, then either push
  (the workflow rebuilds it) or run locally:  bun scripts/build-readme.ts
-->

<!-- wrapped in an anchor on purpose: GitHub auto-links any bare image to its
     blob page, so clicking the banner would jump to the raw SVG file. -->
<p align="center">
  <a href="https://github.com/Ronut009">
    <img src="assets/header.svg" alt="Ronut009 — terminal banner" width="100%" />
  </a>
</p>

## Hi, I'm Ronit 👋

`Ronut009` · India

I build things end to end and ship them where people can actually use them. Right now that
means a 2D action platformer that runs in the browser on both PC and phone, a middleware that
turns alert storms into one useful message, and a full-stack management app for a housing
society.

I like the parts most people skip — offline caching, save slots, idempotent delivery, retry
and backoff. PulseGraph's whole pitch is one line: fire 500 correlated alerts in 10 seconds,
get **one** Slack message with full context, not 500 pings.

- 🎮 Shipping **Rakti: The Last Guardian** — playable on PC and mobile
- 🔭 Currently building **PulseGraph** and the **Housing Society Management System**
- 🌱 Learning my way around Next.js, Supabase, and async Python
- 💬 Ask me about canvas game engines, FastAPI, SSE, or the transactional outbox pattern
- 📫 **ronitjaiswal0907@gmail.com**

---

## 🚀 What I'm building

<table>
<tr><td width="33%" valign="top">

### ⚔️ Rakti: The Last Guardian
**Live — plays in the browser**

2D action platformer in plain JavaScript and canvas. One build runs on PC (keyboard, mouse,
gamepad) and phones (touch controls), with four levels, a boss, an endless mode, save slots,
and offline play as an installable app.

[`→ source`](https://github.com/Ronut009/TEAMKOLBAR) · `JavaScript` `Canvas` `PWA`

</td><td width="33%" valign="top">

### 📡 PulseGraph
**Hackathon build — VH26**

Adaptive alert-fatigue middleware. Collapses duplicate alerts, predicts a quiet deadline,
correlates incidents through a co-occurrence graph, and streams it all to a live dashboard.

[`→ source`](https://github.com/Ronut009/VH26-PIXEL-PERFECT) · `FastAPI` `SQLite` `Next.js`

</td><td width="33%" valign="top">

### 🏢 Housing Society Manager
**In active development**

Management system for a housing society — residents, records, and online payments, with a
Flask backend on Supabase and a Vercel deploy.

[`→ source`](https://github.com/Ronut009/housingscc) · `Flask` `Supabase` `Razorpay`

</td></tr>
<tr><td valign="top">

### 🧪 PulseGraph demo app
**Test fixture**

A deliberately broken sample repo — six planted bugs, one of them surfacing as three
different alerts across three services — built to test whether PulseGraph can find the
real culprit on its own.

[`→ source`](https://github.com/Ronut009/PulseGraphdemoapp) · `Python`

</td><td valign="top">

### 🔁 Outbox delivery
**Inside PulseGraph**

Decides what to send inside the write transaction, sends it later with retry and backoff —
so a flaky Slack or PagerDuty call never loses an alert or sends it twice.

`asyncio` `Slack API` `PagerDuty`

</td><td valign="top">

### 🧾 Hash-chained audit log
**Inside PulseGraph**

Every raw event lands in a hash-chained ledger, with a verifier script — so the incident
history can be checked for tampering, not just trusted.

`Python` `SQLite WAL`

</td></tr>
</table>

---

## 🧰 Skills

<table>
<tr>
<th align="left">I build with</th>
<th align="left">I'm learning</th>
<th align="left">I've shipped with</th>
</tr>
<tr valign="top">
<td>

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

</td>
<td>

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

</td>
<td>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)

</td>
</tr>
</table>

**Open every day:**
![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white)
![Claude Code](https://img.shields.io/badge/Claude_Code-D97757?style=flat-square&logo=anthropic&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)
![Chrome DevTools](https://img.shields.io/badge/DevTools-4285F4?style=flat-square&logo=googlechrome&logoColor=white)

---

## 📊 My GitHub, live

📁 &nbsp;**4** public repos  
👥 &nbsp;**4** followers · **6** following  
🗓️ &nbsp;On GitHub since **September 2025**

### Everything that's public

| Repo | What it is | Built with | Last pushed |
|---|---|---|---|
| **[TEAMKOLBAR](https://github.com/Ronut009/TEAMKOLBAR)** | Rakti: The Last Guardian — 2D action platformer for PC and mobile | `JavaScript` `HTML` `CSS` | — |
| **[housingscc](https://github.com/Ronut009/housingscc)** | Housing society management system — Flask + Supabase | `Python` `HTML` `CSS` `JavaScript` | — |
| **[VH26-PIXEL-PERFECT](https://github.com/Ronut009/VH26-PIXEL-PERFECT)** | PulseGraph — adaptive alert-fatigue middleware | `Python` `TypeScript` | — |
| **[PulseGraphdemoapp](https://github.com/Ronut009/PulseGraphdemoapp)** | Intentionally broken sample repo for testing PulseGraph | `Python` | — |

<sub>☝️ This table builds itself from the GitHub API every day — stars and dates are always current.</sub>

---

## 🐍 Watch the snake eat my commits

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Ronut009/Ronut009/output/github-contribution-grid-snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Ronut009/Ronut009/output/github-contribution-grid-snake.svg" />
  <img alt="contribution snake animation" src="https://raw.githubusercontent.com/Ronut009/Ronut009/output/github-contribution-grid-snake.svg" />
</picture>

---

## 🎧 Outside the editor

When I'm not shipping, I'm play-testing my own levels on a phone to see if the touch controls
still feel right, drawing sprites and cutscene frames, or turning up at a hackathon to see
what can be built in a weekend.

![Gaming](https://img.shields.io/badge/Gaming-5865F2?style=flat-square&logo=steam&logoColor=white)
![Pixel Art](https://img.shields.io/badge/Game_Art-F24E1E?style=flat-square&logo=aseprite&logoColor=white)
![Hackathons](https://img.shields.io/badge/Hackathons-FF4088?style=flat-square&logo=devpost&logoColor=white)

---

<sub>🤖 This README rebuilds itself daily from the GitHub API — last updated **first build**</sub>
<img align="right" src="https://komarev.com/ghpvc/?username=Ronut009&style=flat-square&color=8E2DE2&label=Profile+views" />
