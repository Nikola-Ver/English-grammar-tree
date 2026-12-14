<div align="center">

# 🌳 English Grammar Tree

### An interactive, beautifully crafted companion for mastering English grammar — from A1 all the way to C2.

[![Live](https://img.shields.io/badge/🚀_Live-english--tree--garmmar.web.app-4f46e5?style=for-the-badge)](https://english-tree-garmmar.web.app)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Firebase](https://img.shields.io/badge/Firebase-ffca28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com)
[![PWA](https://img.shields.io/badge/PWA-ready-5a0fc8?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)

![Your grammar tree: every rule you learn grows leaves, blossom and apples](screenshots/grammar-tree.jpg)

<sub><em>Your progress is a tree. It starts bare; every rule you learn puts leaves, blossom and finally an apple on its own twigs.</em></sub>

</div>

---

## ✨ Why English Grammar Tree?

Grammar textbooks are long. Apps are noisy. **English Grammar Tree** is a single, fast, focused tool that lays out the entire English grammar landscape as a tree you can climb at your own pace — with progress saved, notes, deep links, and your own personal library in the cloud.

> **Russian-first UI, multilingual core.** Originally designed for Russian-speaking learners, now localized into 🇬🇧 English, 🇷🇺 Russian, 🇩🇪 German, 🇪🇸 Spanish, 🇫🇷 French, and 🇨🇳 Chinese.

---

## 🌟 Highlights

<table>
<tr>
<td width="50%">

### 🌳 Grow your grammar tree
Daily 5-minute sessions with spaced repetition, 47 rule-linked games, streaks, badges and level exams. Your progress grows on an oak. As you practise, every rule you learn puts leaves, blossom and finally an apple on its own twigs.

</td>
<td width="50%">

### 🏆 Compete with friends
Weekly and all-time leaderboards, friend codes and invite links, streak and XP races — with a public card you control.

</td>
</tr>
<tr>
<td width="50%">

### 📚 Complete grammar map
All CEFR levels — **A1 · A2 · B1 · B2 · C1 · C2** — with 143+ rules, examples, exceptions, common mistakes, and curated video/article links.

</td>
<td width="50%">

### 🕰 All 13 tenses, one clear tree
A decision tree guides you from "what are you trying to say?" to the right tense, backed by a visual timeline and side-by-side **tense comparisons**.

</td>
</tr>
<tr>
<td>

### 📖 Murphy companion
An unofficial study companion for learners working through the *Grammar in Use* books — an original explanation, progress, and notes for every unit.

</td>
<td>

### 🔗 Shareable deep links
Share a rule, a tense, or even a **selected sentence** — the recipient opens the link, the app scrolls, expands, and highlights *exactly* the passage you meant.

</td>
</tr>
<tr>
<td>

### ☁️ Account sync
Sign in with Google, GitHub, or email. Progress, notes, and pinned items sync across devices through Firestore — with a smart merge dialog on first sign-in.

</td>
<td>

### 🌗 Themes & motion
A polished **light/dark theme** (no flash on load), particle animations on rule completion, and smooth CSS transitions throughout.

</td>
</tr>
</table>

---

## 🧩 Features in detail

### 🌳 Today — practise every day and watch your tree grow

The **Today** tab (the default) turns the reference into a daily habit. A greeting card shows your 🔥 streak, the daily XP ring and your level, nudges you with what matters most right now (a streak at risk, leaves to water, XP left to the goal) and puts **one big button** in front of you: the daily session. Everything else sits behind a sticky switcher — **Tree · Corrections · Games · Leaderboard · Progress · Badges**.

![Today tab: streak, daily goal, the session button and the tree](screenshots/today.jpg)

#### 🌳 The progress tree

Each learner starts with a budding oak. Correct answers grow the foliage. Blossom and fruit show which rules you can recall over time.

| First buds | Full foliage |
|---|---|
| ![The budding oak in daylight](public/tree/oak-day.jpg) | ![The same oak in summer](public/tree/canopy-day.jpg) |

**How to read it**

| On the tree | Means |
|---|---|
| 🌰 A bud on a bare twig | You haven't started this rule |
| 🌱 A small cluster of leaves | Your first correct answers |
| 🍃 A full green spray | You're learning the rule |
| 🌸 Blossom | You know it — it counts as "in bloom" |
| 🍎 An apple | Long-term memory: mastered |
| 🍂 Yellow tips | It's due for review |
| 🟡 A yellow spray with a dashed amber ring | A **shaky** rule that needs practice |

**How it is organised**

- Each CEFR level has a branch. All 143 rules have their own twigs and a selectable area of the crown.
- Rules follow the branch in curriculum order, so a topic fills in one sub-branch at a time and you can see where you are in a level.
- Tap a level ring to zoom into its branch. The app highlights a shaky or due rule first. Use the rule picker to explore the branch, then select **Whole tree** to zoom out.
- Point at the crown to see a rule's area and name; tap it to open the rule or practise it. Every rule is also reachable by keyboard and screen reader.
- The meadow follows your clock by default. Choose sunrise, daylight, sunset or moonlight to keep a favourite scene. The [foliage](scripts/oak-artwork.md) grows along the branches in each light. Falling leaves and fireflies pause off-screen and respect *reduce motion*.
- **Level exams** (20 mixed questions, 80% to pass) earn a 👑 on the level’s progress ring and a downloadable certificate.

<sub><em>Tap a rule's area to see its stage, your accuracy, and buttons to practise it or open the rule.</em></sub>

The scene follows the time on your device, cross-fading over an hour at each change:

![The oak at sunset](public/tree/oak-sunset.jpg)

Four fixed views share the same root flare, trunk and branches. The canvas adds two layers of foliage around traced twigs. The bark remains visible between clusters as the crown fills in. See the [artwork and generation prompts](scripts/oak-artwork.md).

**🎯 Learning loop**
- **Daily session** — 12 short exercises (~5 min): due reviews first, your recent mistakes, then a few items from the next new rule. Spaced repetition (Leitner boxes: 1 → 3 → 7 → 14 → 30 → 60 → 120 days) decides what comes back and when.
- **Earned mastery** — ticking a rule's ✓ starts a 5-question test-out; rules are marked done automatically once they reach 🌸.
- **Mistake deck** — every wrong answer comes back until you get it right on 3 different days.
- **Placement test** — a 5-minute adaptive test that finds your level and can mark lower levels as known.
- **Streaks with freezes, a daily XP goal, levels** and **20 badges**.

#### 🎮 Games — 47 ways to practise the same rules

![Games: recommendations on top, then the games with filters by group](screenshots/games.png)

Every game is tied to grammar rules, so playing is never separate from learning: each answer moves the same spaced-repetition schedule as the daily session, earns XP towards your daily goal, and grows the same tree.

- **Recommended for you** — the daily challenge plus games at your level that you haven't tried yet.
- **Groups** — *Core* (work with every rule), *Tenses & verbs*, *Words & phrases*, *Sentence structures* and *Advanced (C1–C2)*.
- **Modes** — relaxed rounds, 60-second sprints, and survival with three lives.
- **Each card shows** the levels it covers, its mode and your best score.

A round is deliberately small: one clear task at a time, instant feedback, and an explanation when you get it wrong.

**Four games aim at the two things Russian has no equivalent for — articles and tenses:**

- 🚀 **Article blitz** — a phrase and four keys that never move (*a · an · the · ∅*), 60 seconds on the clock. A wrong pick shows its one-line reason, and the results list everything worth another look.
- 🔧 **Article repair** — a message written with no articles at all, the way a Russian speaker tends to write it. Tap a word to put an article in front of it, and leave alone the nouns that take none.
- ⚔️ **Tense duel** — one sentence, two forms, always on the same sides: Past Simple vs Present Perfect, *I live here since…*, *will* after *when / if*, and more. Tap, swipe or use the arrow keys.
- 🎬 **Story time** — short stories where every verb needs its tense chosen from the context, with a note for each gap you get wrong.

![A round of Error hunter: tap the word that is wrong](screenshots/game-round.png)

The full list: error hunter, right-or-wrong sprint, gap fill, sentence builder, dictation, survival, Murphy drill, tense detective (walk the decision tree), timeline match, marker sort, same scene/two tenses, verb forge, verb memory, article rush, preposition sort, adjective stack, number dictation, question maker, consequence match, transformer (passive), gossip chain (reported speech), verb patterns, modal detective, regret machine (wish), sentence welder (relative clauses), formalizer (inversion), spotlight (cleft), connector bridge, register slider, comma tap and more. **Challenge links** let a friend replay your exact round; the **daily challenge** gives everyone the same 15 questions.

**🏆 Leaderboard & friends** (signed-in users)
- Boards: **Friends** (sort by this week's XP, all-time XP or streak), **This week** (everyone, resets every Monday) and **All time**.
- Each row shows rank 🥇🥈🥉, avatar, name, level, live streak, mastered rules and the latest badges.
- **Add friends** by their 8-character friend code, by searching names, or with an **invite link** (`…/#friend=CODE`); accept or decline incoming requests, cancel your own, remove friends.
- **Your public card** — choose the name shown (defaults to your first name, never your email) and who sees you: **Everyone** or **Friends only**.

**🇷🇺 Built for Russian speakers**
- **Translate into English** — see a Russian sentence, type the English. Grading ignores case, punctuation, contractions and harmless synonym swaps, but not articles, auxiliaries, prepositions or word order. Mistakes are shown word by word and named as a *trap*: «В русском нет артикля…», «после when — настоящее время…». (In other UI languages the same game uses the rule examples' translations.)
- **Your traps** — every exercise is tagged with the Russian interference it tests (articles, missing *to be*, Present Perfect vs Past Simple, *will* after *when/if*, questions without *do*, prepositions, uncountables, «бы» and conditionals, reported speech, -ing vs *to*, modals, false friends, word partners, phrasal verbs, politeness). Progress shows the traps that catch you most, with one-tap sessions; daily sessions also slip in two items from your weakest trap.
- **«Почему по-русски иначе»** — on expanded rule cards: why Russian makes this rule hard, typical word-for-word mistakes (✗ *I live here since 2010* → ✓ *I have lived here since 2010*) with audio, and a button to train that trap.
- **Word traps** — false friends (*magazine ≠ магазин*), word partners (*make* vs *do*, *take a photo*), phrasal verbs and verb + preposition (*depend on*, *wait for*).
- **«Как не звучать грубо»** — turn direct Russian-style requests into natural, polite English.

**✍️ Personal corrections** — go to **Today → Corrections**. Choose a review from your history, compare the edited words, listen to the full rewrite and practise. Each question offers immediate feedback. Retry just the ones you missed. The sample works without signing in and earns no XP.

**🤖 MCP connector** — connect Codex, Claude or another MCP client to the app with the [local connector](mcp/README.md).

- Check your progress and recurring errors without uploading anything. Enable automatic examples for immediate reviews. The manual queue stays separate until you ask to sync.
- Link a correction to a grammar rule, add an explanation and supply a new exercise. Use an illustrative example to keep your original wording out of the review. Style suggestions are optional and never count as mistakes.
- Flag a rule for practice or mark a demonstrated rule as known. Exercises answered in chat count towards progress after sync.

**📊 Progress** — XP per day, a 16-week activity heatmap, mastery by level (Grammar and Murphy companion), your weakest rules, and practice settings (daily goal, sound, placement, reset).

![Progress: XP per day, activity heatmap and mastery by level](screenshots/practice-progress.png)

Exercises come from the existing rule content (≈1,100 common-mistake pairs and ≈300 example sentences are turned into exercises automatically) plus ≈970 hand-written drills in `app/practice/content/`.

#### 💾 How practice is saved

- The browser stores practice results separately for each account. Guest work joins the account when you sign in. A legacy practice cache containing coaching history without an owner stays separate. Sign in online to recover your synced results.
- **Corrections** load from `users/{uid}/practice/claude` after sign-in. The app listens for new reviews, keeps their text in memory and clears the list on sign-out. Friends and leaderboard viewers cannot read the log.
- **In the cloud** (when signed in), at `users/{uid}/practice/state` — tuned to keep Firestore usage tiny:
  - **Reads:** one document read at sign-in, plus one when you come back to the tab after 3+ minutes (to pick up another device). No realtime listener, so your own writes never come back as reads.
  - **Writes:** only the fields that changed since the last sync (single items, days, streak…) via a merge write, debounced to one write per burst of activity (≤ every 20 s while you play), flushed at the end of each session and when the tab is hidden. A full overwrite happens only on first upload or after a reset.
  - **Merge:** per-item last-write-wins, so two devices can practise offline and sync later; a reset on one device wins over older data everywhere.
- **Public profile** (`profiles/{uid}`) is rewritten only when a shown number changes, at most every 30 s (immediately at the end of a session). Leaderboards are cached for a minute. Friend requests update live.

### 📐 Grammar rules — organized, expandable, searchable

![Grammar rules page](screenshots/main-page-dark.png)

<sub><em>☀️ Light theme · 🌙 Dark theme — switch any time, stays in sync across devices.</em></sub>

![Opened rule card](screenshots/rules.png)

Each rule card contains everything you need in one place:

- 🧠 **Plain-language explanation** with rich HTML formatting
- ✍️ **Examples with translations** to your interface language
- ⚠️ **Exceptions** and real-world edge cases
- 🚫 **Common mistakes** Russian speakers make
- 🔗 **Reference links** — YouTube, Russian articles, English sources
- ✅ **Done / Undone** toggle with celebratory particle burst
- 📌 **Pin** important passages and leave yourself a message
- 📝 **Personal notes** attached to any selection of text

<table>
<tr>
<td width="50%">

![Personal notes on a selection](screenshots/rule-notes.png)

**📝 Notes** — highlight any sentence inside a rule and jot down your own reminder. Notes live on the selection itself, follow you across devices, and never clutter the main explanation.

</td>
<td width="50%">

![Pinned passage with a message](screenshots/pinned-rules.png)

**📌 Pinned passages** — lock down the sentence that always trips you up and attach a short note. The pin sticks to the exact range, survives reloads, and is shareable.

</td>
</tr>
</table>

### 🕓 Tenses — explore, compare, understand

![Tenses timeline + decision tree](screenshots/tense-tree.png)

- **Timeline visualization** — see at a glance how all 13 tenses line up across past, present, and future — from Present Simple to Future Perfect Continuous
- **Interactive decision tree** — a few guided questions and you land on the right tense, with formula, examples, and pitfalls
- **Formulas, markers, examples, common mistakes** — always one tap away

![Result card for Future Perfect Continuous: formula, time markers, examples and common mistakes](screenshots/tense-future-perfect-continuous.png)

<sub><em>Every tense — including Future Perfect Continuous — ends in a card with its formula, time markers, examples and the mistakes learners make most.</em></sub>

And when two tenses feel confusingly similar, compare them side-by-side:

![Side-by-side tense comparison](screenshots/tense-comparison.png)

**Tense comparison** *(new!)* — pick any two tenses and the app lines up their formulas, markers, and contrasting example sentences in the same sentence context. Perfect for Present Simple vs. Present Continuous, or Past Simple vs. Present Perfect.

### 📖 Murphy companion

![Murphy companion tab](screenshots/murphy-tab.png)

A dedicated **Murphy companion** tab for learners who study with the *Grammar in Use* books (Elementary, Intermediate, and Advanced) — **360+ units** in total, numbered so you can find the topic in your own copy. The explanations, examples, and common-mistake lists are written independently for this app; the books' text and exercises are not included. Each unit carries its own description, independent progress, and supports the same notes, pinning, deep linking, and AI quiz prompts as the main grammar tree.

### 🔗 Deep links — share any rule, tense, or text passage

Every grammar rule and every tense has a **share button** (⛓). But you can go further — **select any text** inside a rule and share *that specific passage*.

<table>
<tr>
<td width="50%">

![Selecting text to share](screenshots/deep-link-copy.png)

**1.** Select any text inside an expanded rule.
**2.** A floating **"⛓ Share selection"** button appears.
**3.** Click — the URL with the exact text range is copied.

</td>
<td width="50%">

![Opening a deep link with highlighted text](screenshots/deep-link-open.png)

**4.** Recipient opens the link.
**5.** App navigates, scrolls, expands the rule.
**6.** The passage glows bright green until first interaction.

</td>
</tr>
</table>

Deep links work across all three tabs — **Grammar**, **Murphy**, and **Tenses**.

### 📊 Progress tracking

- Mark rules as **done / not done** — persisted locally and, if signed in, to the cloud
- Dashboard shows overall progress %, completed rules, and finished CEFR levels
- Separate progress tracks for **Grammar** and **Murphy**
- Reset progress at any time

### 🔍 Full-text search

![Search expanding matched rules](screenshots/search.png)

- Matches across rule titles, notes, explanations, examples, and exceptions
- Matching categories and levels **auto-expand** as you type so you see context, not just hits
- Mobile-friendly search bar that collapses gracefully on small screens

### 🤖 AI-assisted practice

- Generate a **ChatGPT / Claude-ready prompt** for any single rule, or for all rules you've completed
- One-click copy to clipboard — paste anywhere and get an instant custom quiz
- Prompts are localized to your UI language

### 🔐 Sign in & sync

<table>
<tr>
<td width="55%">

- Sign in with **Google**, **GitHub**, or **email + password**
- First-time sign-in with existing local progress? A clean **merge dialog** lets you decide what to keep
- Real-time sync to Firestore — progress, notes, pinned items, and theme
- Sign out any time without losing your local history
- Continue fully offline without an account — sync is optional

</td>
<td width="45%">

![Sign in screen](screenshots/auth-signin.png)

</td>
</tr>
</table>

### 🌍 Languages

<table>
<tr>
<td width="55%">

Full UI localization with i18next, covering 6 languages:

| 🇬🇧 English | 🇷🇺 Русский | 🇩🇪 Deutsch | 🇪🇸 Español | 🇫🇷 Français | 🇨🇳 中文 |
|:-:|:-:|:-:|:-:|:-:|:-:|

Translation bundles are **lazy-loaded** per language — no wasted bytes. The picker in the header switches UI, example translations, and AI quiz prompt language simultaneously.

</td>
<td width="45%">

![Language picker dropdown](screenshots/language-picker.png)

</td>
</tr>
</table>

### ⚡ Performance & offline

- **PWA** — install to home screen, works offline
- **Lazy-loaded routes** — each tab arrives only when opened
- **No flash** theming — theme class applied before first paint
- Biome-linted, tree-shaken, Vite-optimized

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| 🎨 UI | React 18 + TypeScript |
| ⚡ Build | Vite 6 |
| 🌐 i18n | i18next + react-i18next (6 locales, lazy loaded) |
| 🔥 Backend | Firebase Auth + Firestore |
| 📱 PWA | vite-plugin-pwa |
| 🧹 Lint / Format | Biome |
| 🪝 Git hooks | Husky + lint-staged |
| 🚀 Hosting | Firebase Hosting |

---

## 📂 Project structure

```
english-grammar-tree/
├── app/
│   ├── components/
│   │   ├── Practice/       # Today tab, tree, game runner, exercise renderers
│   │   ├── Social/         # Leaderboard, friends, public card
│   │   ├── Grammar/        # Grammar rules tab
│   │   ├── Murphy/         # Murphy companion tab
│   │   ├── Tenses/         # Tree, timeline, comparison, result
│   │   ├── Auth/           # Sign-in / sign-up screens
│   │   ├── Account/        # Account management page
│   │   ├── MergeDialog/    # Local ↔ cloud progress merge UI
│   │   └── Header/         # Search, tabs, theme toggle, language picker
│   ├── context/            # Auth + sync context providers
│   ├── data/               # Grammar, tenses, tree & timeline data
│   ├── hooks/              # useProgress, useNotes, useTheme
│   ├── practice/           # Practice engine: item index, SRS, sessions, games, sync, drill content
│   ├── social/             # Public profiles, friends, leaderboards (Firestore)
│   ├── i18n/               # Locales, AI prompt templates, rule translations
│   ├── services/           # Firestore service, sync registry
│   └── utils/              # Deep links, selection, clipboard, particles
├── mcp/                    # Local MCP connector (MCP server) — see mcp/README.md
├── public/                 # PWA assets and the tree artwork (public/tree)
├── scripts/                # Build / maintenance scripts and tests
└── screenshots/
```

---

## 🚀 Getting started

**Prerequisites:** Node.js 18+

```bash
# Install
npm install

# Develop
npm run dev

# Build
npm run build

# Deploy to Firebase (hosting + Firestore rules and indexes)
npm run deploy

# Build the local MCP connector (mcp/dist/index.js)
npm run build:mcp
```

The leaderboard and friends need the Firestore **security rules** (`firestore.rules`) and **composite indexes** (`firestore.indexes.json`) from this repo. Deploy them on their own with:

```bash
firebase deploy --only firestore:rules,firestore:indexes
```

Data model: `profiles/{uid}` (public card), `friendCodes/{CODE}` (code → uid), `friendships/{uidA_uidB}` (`pending` / `accepted`), plus private `users/{uid}/…` (progress, notes, practice state).

Other scripts:

```bash
npm run lint      # Biome lint check
npm run format    # Auto-format
npm run check     # Format + lint fix
npm run preview   # Preview production build
npm test          # Unit tests (SRS, sync diffing, social helpers, translation grading, traps, MCP connector, tree layout) + content validator + translation check
```

---

## 🧾 Data format

Grammar rules are typed and easy to extend:

```typescript
{
  id: 'a1_01',
  text: 'am / is / are — формы глагола to be',
  note: 'Short summary',
  exp: '<p>Full HTML explanation</p>',
  ex: [['I am a student.', 'Я студент.'], /* ... */],
  exc: 'Special cases and exceptions',
  mistakes: ['Common mistake description', /* ... */],
  links: [{ label: 'Video', url: '...', type: 'yt' | 'ru' | 'en' }],
  markers: { tags: ['...'], note: '...' }
}
```

---

## ⚖️ Disclaimer

English Grammar Tree is an independent, unofficial study aid. *Essential Grammar in Use* and *English Grammar in Use* by Raymond Murphy and *Advanced Grammar in Use* by Martin Hewings are published by Cambridge University Press. This project is not affiliated with, sponsored by, or endorsed by the authors or the publisher, and the book titles are used only to say which books the companion tab goes with.

The explanations, examples, and common-mistake lists are written independently for this app and are not meant to reproduce any text, exercises, or artwork from those books. Unit numbers are a reference for learners who own the books, and links to external lessons lead to third-party sites that this project does not control.

If you are a rights holder and something here concerns you, please [open an issue](https://github.com/Nikola-Ver/English-grammar-tree/issues) and it will be addressed.

## 🔒 Privacy

The app works without an account, and then everything stays in your browser. Signing in with Google is optional and turns on sync and the leaderboard. What is stored, who can see it, and how to delete it is described in the [privacy notice](https://english-tree-garmmar.web.app/privacy.html).

## 📜 License

[MIT](LICENSE) — learn, fork, share. The license covers this project's own code and content only.

<div align="center">

---

Made with ❤️ for English learners everywhere.
**[Try it live →](https://english-tree-garmmar.web.app)**

</div>
