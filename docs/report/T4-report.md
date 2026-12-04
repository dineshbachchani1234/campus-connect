# T4 High Fidelity Prototype Report: Campus Connect

**Alone on a Crowded Campus** · CS 5340 Computer Human Interaction · Fall 2026 · Team 12, UX Trio

Dinesh Bachchani, Saravjit Singh, Furqan Abid

|                    |                                                       |
| ------------------ | ----------------------------------------------------- |
| Live prototype     | https://campus-connect-ux-trio.vercel.app             |
| Source code        | https://github.com/dineshbachchani1234/campus-connect |
| Session recordings | `[TO FILL: shared drive link, viewable by the TAs]`   |

**Where each part of the assignment is**

| Assignment part                               | Section                                                    |
| --------------------------------------------- | ---------------------------------------------------------- |
| Part 1: Review feedback from in-class testing | 3.0 (summary of the issues) and 3.1 to 3.7 (each change)   |
| Part 2: Update tasks                          | 4                                                          |
| Part 3: High fidelity prototype               | 2, with 2.5 on components, variables, logic and edge cases |
| User testing process and protocol             | 5, with the full script in Appendix A                      |
| Findings and changes from testing             | 6 and 3.8                                                  |

> **How to use this draft.** Everything outside the `[TO FILL]` markers is written from what is already built and logged in the repo. The testing sections (5 and 6, and 3.8) wait for our sessions. Before we export to PDF: fill every marker, delete this note, check every link from a logged out browser, and keep it black and white with no em dashes.

---

## 1. Overview

Commuter and off-campus students come to Northeastern for class or work and leave without meeting anyone. Our I2 interviews with six students showed that friendships grow out of routine and repeated contact. Long commutes, scattered schedules and being out of step with a program's social rhythm take that routine away. Good first meetings fade because no one suggests a next step, reaching out feels risky, and existing friend apps feel like dating apps, feel empty, or ask for too much.

Campus Connect answers this with small, low commitment plans built around a real activity (a study group, lunch, the gym). It only shows plans on the days and hours you are on campus, only verified Northeastern students can see them, and after a plan meets the app offers to make it weekly, so one good meetup can become a routine.

We design for two personas from T2:

- **Maya Chen (she/her), the schedule-bound commuter.** Her commute decides everything, and evening events are out. Her barrier is time.
- **Jordan Ellis (they/them), on campus but out of sync.** Jordan is on campus all day, but their cohort scattered after co-op. Their barrier is energy and having no one to go with.

Five design principles from our affinity diagram and task analysis guided every screen:

1. **Schedule aware.** Show plans on the student's campus days, in the daytime.
2. **Show who is going before you commit.** Verified peers, a shared class.
3. **Meet around a real activity,** not a cold one to one introduction.
4. **Small and recurring over one-off.** Always offer a next step.
5. **Low stigma and safe.** Verified students only, no home address, no dating app patterns.

## 2. The prototype

### 2.1 What we built and why it is a web app

With the professor's approval, we built the high fidelity prototype as a working web app instead of a Figma file. Every screen from our T3 paper prototype is a real screen with its own link, every button does something, and the app remembers what you did between visits (plans you joined, groups you made, messages you sent). We chose this so that testers use something that behaves like a real app, and so that we could make and ship each small design change ourselves, often within minutes of seeing a problem.

There is no server. The app keeps its data in the browser, which the professor confirmed is fine for this prototype. It also means the link never has to "wake up" before a test session.

### 2.2 Tasks it supports

**Task 1 (primary): find and join a plan that fits your schedule.** Home is already filtered to your campus days and daytime hours. Open a plan to see who is going, whether they share your class and why they are meeting, then join it. The You're in screen lets you add it to your calendar or message the group.

**Task 2: turn a one-time meetup into a weekly group.** After a plan meets, the app asks "Make this a weekly plan?". Say yes, and it becomes a group in My Groups, with the next session and a reminder.

**Supporting flows:** sign up and log in, filter plans, create your own plan when nothing fits, add a plan to your calendar (the phone option downloads a real calendar file), group chat, and a profile where you set your campus days, hours and classes.

### 2.3 Screens

| Screen                        | Link                                                            | Flow             |
| ----------------------------- | --------------------------------------------------------------- | ---------------- |
| Welcome                       | [`/`](https://campus-connect-ux-trio.vercel.app/)               | Getting started  |
| Sign up                       | [`/signup`](https://campus-connect-ux-trio.vercel.app/signup)   | Getting started  |
| Log in                        | [`/login`](https://campus-connect-ux-trio.vercel.app/login)     | Getting started  |
| Campus Plans (home)           | [`/home`](https://campus-connect-ux-trio.vercel.app/home)       | Task 1           |
| Filter                        | panel on Home                                                   | Task 1           |
| Plan details                  | `/plans/snell-study`                                            | Task 1           |
| You're in                     | `/plans/<plan>/joined`                                          | Task 1           |
| Add to calendar               | `/plans/<plan>/calendar`                                        | Task 1           |
| Create a plan and Plan posted | [`/create`](https://campus-connect-ux-trio.vercel.app/create)   | Task 1 alternate |
| Group chat                    | `/chat/<plan>`                                                  | Task 2           |
| Make this a weekly plan?      | prompt after a meetup                                           | Task 2           |
| My Groups                     | [`/groups`](https://campus-connect-ux-trio.vercel.app/groups)   | Task 2           |
| Profile                       | [`/profile`](https://campus-connect-ux-trio.vercel.app/profile) | Supporting       |

Screens after sign in need an account. Any name, any email ending in @northeastern.edu, and a password of 8 or more characters will do.

### 2.4 Built for testing

Two things exist only to make our sessions fair and measurable. Participants never see them.

- **A facilitator panel** (open the link with `?demo=1`, then long press any screen title or press Shift+D). It resets the app so every participant starts from the same sample data, starts and ends each task, and has an "End this meetup now" button. Task 2 needs a meetup to have just ended, and we cannot make a participant wait an hour, so the facilitator triggers the prompt at the right moment.
- **A session log** that records time on task, taps and the outcome of each task, and downloads as a file after each session. This gives us real numbers for section 6 instead of estimates.

### 2.5 How the prototype meets the prototype requirements

The assignment asks for a prototype that responds to every critical input, uses branching, variables and conditionals, builds reusable parts as components, and covers error states and edge cases. In a web app each of these is a real part of the code, and each can be changed one detail at a time.

**Reusable components.** Every repeated part of the interface is built once and reused, the same way a Figma component is. A change to the component changes every screen that uses it.

| Component                                 | Used on                                                               |
| ----------------------------------------- | --------------------------------------------------------------------- |
| Plan card                                 | Home, in every day group                                              |
| Group card                                | My Groups                                                             |
| Form field (label, hint, error under it)  | Sign up, Log in, Create a plan, Profile                               |
| Password field with show and hide         | Sign up, Log in                                                       |
| Screen header with back button            | Every screen after sign in                                            |
| Empty, error and loading states           | Home, My Groups, Group chat, Plan details                             |
| Avatar stack and Verified badge           | Plan card, Plan details, Group card                                   |
| Bottom tabs (phone) and sidebar (laptop)  | Every screen after sign in, from one shared list of sections          |
| Buttons, chips, dialogs, panels, switches | Every screen, with default, hover, focus, disabled and loading states |

**Variables.** The app keeps a small set of values that every screen reads and changes, like variables in a Figma prototype. They are saved in the browser, so they survive a refresh.

| Variable                         | Changed by                      | Read by                                                   |
| -------------------------------- | ------------------------------- | --------------------------------------------------------- |
| Signed in student and profile    | Sign up, Log in, Profile        | Home filter, "share your class" on Plan details, sign out |
| Campus days and hours            | Profile, Filter                 | Which plans Home shows, which days Create a plan marks    |
| Plans you joined                 | Join, Leave                     | "You're going" badge, Join or chat buttons, spots left    |
| Plans                            | Create a plan, End meetup       | Home, Plan details, Plan posted                           |
| Weekly groups and their reminder | Make it weekly, reminder switch | My Groups                                                 |
| Messages                         | Group chat                      | Group chat                                                |

**Conditionals and branching.** What a screen shows depends on those variables, and the same tap can lead to different places:

- **Join a plan:** if you have not joined and there is a spot, you join and go to You're in. If you already joined, the button is replaced by chat and calendar links, and a repeated join says "You're already in this plan". If the plan is full, the button is disabled and offers "Create your own plan".
- **Home:** shows only plans on your campus days and hours. If no plan matches, an empty state offers to change the filter or create a plan. If loading fails, an error state offers Try again.
- **Filter:** the apply button counts matching plans live ("Show 4 plans") and is disabled when nothing matches.
- **Sign up, Log in, Create a plan:** each field checks its value and shows how to fix it right under the field. The form only moves on when every field is valid.
- **After a meetup:** "Yes, make it weekly" creates the group and goes to My Groups; "Not now" closes the prompt. If the group already exists, it is not made twice.
- **Plan posted:** if your filters would hide the new plan from Home, the screen says so.
- **Leave plan** asks you to confirm first. **Removing a class** on Profile offers Undo.

**Error states and edge cases** the prototype shows: invalid email or short password, empty required fields, a plan you already joined, a full plan, no plans matching the filter, a failed data load with Try again, an empty group chat, a link to a page that does not exist, and a meetup that has already been made weekly.

| Full plan on Home                                                                      | Full plan details                                                                        |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| ![Full badge on a plan card](../screenshots/before-after/edge-case-full-plan-card.png) | ![This plan is full button](../screenshots/before-after/edge-case-full-plan-details.png) |

**Changing the design one detail at a time.** Colors, corner radius and spacing live in one tokens file, so a single value changes the whole app. Each design change in this report went through its own pull request with a preview link, and the source code is public, so anyone with the link can read or reuse every part.

## 3. Design evolution based on feedback

We tested the paper prototype in class with four testers from four other teams. They ran into six problems and suggested one idea. For each, this section shows what happened on paper, what we changed, and why. Every change links to the pull request where it was made, so the history of each decision is public. Screenshots are in `docs/screenshots/before-after/`, and the running log is `docs/design-evolution.md`.

Beyond the six items, we also reviewed every screen against Apple's Human Interface Guidelines for accessibility, layout and writing (section 3.7), and made the layout adapt to any screen size.

### 3.0 Summary of the in-class feedback

We went through the tester feedback sheets, our observation notes from each session and the debrief conversations, and grouped what we saw into the issues below. We rated each one by how much it got in the way of finishing a task, from 0 (not a problem) to 4 (stops the task). All six are about interaction, not looks: missing information, missing states, and actions that were hard to find or tell apart.

| #   | Issue                                                 | Where                                            | Effect on the tasks                                                              | Severity | Section |
| --- | ----------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------- | -------- | ------- |
| 1   | Plans looked like plain text, not things to tap       | Home                                             | Testers hesitated at the first step of Task 1                                    | 3        | 3.1     |
| 2   | No way to see where to type                           | Sign up, Log in, Create a plan                   | Testers did not know how to enter their details, which blocks sign up and Task 3 | 3        | 3.2     |
| 3   | No "already joined" state                             | Plan details                                     | A tester could join the same plan twice, so Task 1 could end in a wrong state    | 3        | 3.3     |
| 4   | Actions gave no feedback                              | Join, Post plan, Add to calendar, Make it weekly | Testers were unsure whether Task 1, 2 or 3 had worked                            | 3        | 3.4     |
| 5   | Create a plan was hard to find                        | Home                                             | Testers did not find the start of Task 3                                         | 3        | 3.5     |
| 6   | Add to calendar and Message the group looked the same | You're in                                        | Testers paused at the end of Task 1, unsure which to pick                        | 2        | 3.6     |
| 7   | Idea: a small incentive (coffee or pizza) to attend   | Whole app                                        | Not a usability problem, a suggestion to make a first meetup more likely         | n/a      | 7       |

### 3.1 Plans did not stand out (feedback 1)

**What happened.** On paper, each plan was a hand-drawn box of text that looked the same as the title and the filter bar above it. Testers could not tell what they could tap.

**What we changed.** Each plan is now a card with a border, a soft shadow, a slight lift when you point at it, a clear focus ring for keyboard users and a chevron that says "this opens". The whole card is one large tap target, so you cannot miss it. Day headings ("Tuesday · 2 plans") are deliberately quiet gray text, so the cards are the only thing on the screen that looks tappable. Plans you have joined show a green "You're going" badge with a check icon, so the state is never shown by color alone. On a laptop, the cards sit in a two column grid.

**Why.** Principle 2, show who is going before you commit: each card shows the activity, time, place and the faces of who is going, so people can decide from the feed. Apple's guidelines ask that interactive elements look interactive and that tap targets be at least 44 by 44 points.

| Before (paper, T3 sheet 2)                                                            | After                                                                                    |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| ![Paper home feed](../screenshots/before-after/feedback-1-before-home-feed-paper.png) | ![Home feed with plan cards](../screenshots/before-after/feedback-1-after-home-feed.png) |

Also: `feedback-1-after-card-hover.png`, `feedback-1-after-card-focus.png`, `feedback-1-after-home-feed-desktop.png`.

**Where:** issue #12, pull requests #22, #26, #36.

### 3.2 No way to type (feedback 2)

**What happened.** Paper cannot show a text field you can type in, so testers did not know where to enter their name, email or plan details.

**What we changed.** Sign up, Log in, Create a plan, Profile and the group chat all use real text fields. Each one has a visible label above it, a hint that shows the expected format ("Use your Northeastern email", "8 or more characters"), a clear focus ring, and an error message right under the field that says how to fix it ("Give your plan a short name, like Study group"). Passwords have a show or hide button. Create a plan uses tap-to-pick chips for activity and day instead of typing where possible, and marks your campus days.

**Why.** Apple's guidelines on entering data: offer choices instead of typing when you can, validate as people go, and explain errors in plain words. Principle 5: the Northeastern email check is how we keep the app to verified students.

| Before (paper, T3 sheet 1)                                                       | After                                                                                                   |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| ![Paper sign up](../screenshots/before-after/feedback-2-before-signup-paper.png) | ![Sign up with an error under the field](../screenshots/before-after/feedback-2-after-signup-error.png) |

Also: `feedback-2-after-signup-valid.png`, `feedback-2-after-login.png`, `feedback-2-after-create-plan-errors.png`, `feedback-2-after-create-plan-chips.png`, `feedback-2-after-group-chat.png`.

**Where:** issues #5, #6, #7, pull requests #19, #29, #30.

### 3.3 No "already joined" state (feedback 3)

**What happened.** On paper, a plan you had already joined still showed "Join this plan", so a tester could join the same plan twice.

**What we changed.** Once you join, the plan says "You're going" everywhere: on its card in the feed and on its details screen. The details screen swaps the Join button for links to the group chat and calendar, and adds a clear "Leave plan" option that asks you to confirm. If you try to join again, a message says "You're already in this plan". The sample data starts with one plan already joined (Coffee break at ISEC), so testers meet this state in Task 1 without us setting it up.

**Why.** Apple's guidelines on feedback: show the current state of things, and prevent errors instead of reporting them afterwards. Principle 4: the joined state leads straight to the next step (chat, calendar).

| Before (paper, T3 sheet 2)                                                                               | After                                                                                                      |
| -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| ![Paper plan details, always Join](../screenshots/before-after/feedback-3-before-plan-details-paper.png) | ![Plan details when you have joined](../screenshots/before-after/feedback-3-after-plan-details-joined.png) |

**Where:** issue #2, pull request #16.

### 3.4 Actions gave no feedback (feedback 4)

**What happened.** On paper, joining, posting a plan or adding to calendar had no visible result, and testers were unsure whether anything had happened.

**What we changed.** Every action now answers. Big moments get their own screen: You're in after joining, Plan posted after creating a plan, and the weekly group highlighted as "Just added" in My Groups. Smaller actions get a short message at the top of the screen: "Added to your calendar" (with the plan, time and reminder), "Weekly group created. Reminder is on", "Saved. Your feed now shows plans on Tue, Wed", and removing a class offers Undo. The filter panel counts matching plans live on its button ("Show 4 plans"), so you see the effect before you apply it. Each action keeps its name through the flow: the "Add to calendar" button leads to "Added to your calendar", and "Make it weekly" leads to "Weekly group created".

**Why.** Apple's guidelines on feedback and writing: confirm what happened in the interface itself, and keep an action's name consistent from button to confirmation.

| Before (paper, T3 sheet 3): "Done", no confirmation                                               | After: the result is confirmed                                                                            |
| ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| ![Paper Add to calendar](../screenshots/before-after/feedback-4-before-add-to-calendar-paper.png) | ![Added to your calendar message](../screenshots/before-after/feedback-4-after-add-to-calendar-toast.png) |

| Prompt after a meetup                                                                           | Result                                                                                                 |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| ![Make this weekly prompt](../screenshots/before-after/feedback-4-after-make-weekly-prompt.png) | ![My Groups with the new group](../screenshots/before-after/feedback-4-after-my-groups-just-added.png) |

Also: `feedback-4-after-plan-posted.png`, `feedback-4-after-filter-live-count.png`, `feedback-4-after-my-groups-reminder-toast.png`.

**Where:** issues #4, #7, #8, #9, #13, pull requests #18, #23, #27, #28, #30, #35.

### 3.5 Create a plan was hard to find (feedback 5)

**What happened.** On paper, "+ Create Plan" sat at the bottom of the feed under the list, next to Filter. Testers did not find it.

**What we changed.** A full width "Create a plan" button is now the first thing under the header on Home. Once you scroll past it, a floating Create button appears. It is offered again in the empty state when no plans match, at the bottom of the feed ("Nothing fits? Create your own plan"), at the top of My Groups, and on a laptop it stays in the sidebar on every screen. We did not add a forced tutorial; the button is simply where people look first. A plan you post appears in the feed right away, and if your filters would hide it, the Plan posted screen says so.

**Why.** Principle 4: when nothing fits, the next step is to start something small yourself. Apple's guidelines: put the most likely action where people look first, and let them skip instead of forcing a walkthrough.

| Before (paper, bottom of sheet 2)                                                     | After                                                                                       |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| ![Paper home feed](../screenshots/before-after/feedback-1-before-home-feed-paper.png) | ![Floating Create button](../screenshots/before-after/feedback-5-after-floating-create.png) |

Also: `feedback-5-after-empty-state-create.png`, `feedback-5-after-my-groups-create.png`, `feedback-5-after-own-plan-in-feed.png`.

**Where:** issues #7, #9, #12, pull requests #22, #28, #30, #36.

### 3.6 Add to calendar and Message the group were too close (feedback 6)

**What happened.** On the paper You're in screen, the two buttons were the same size and style and sat right next to each other, and testers were not sure which one they wanted.

**What we changed.** Add to calendar is now the one strong (filled) button and Message the group is an outline button. Each has its own icon and a short line underneath saying what it does, and there is clear space between them. Plan details uses the same order and emphasis, so the pair looks the same everywhere it appears.

**Why.** Apple's guidelines on buttons: give one action the prominent style, and keep the same action looking the same across screens.

| Before (paper, T3 sheet 2)                                                                    | After                                                                                  |
| --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| ![Paper You're in](../screenshots/before-after/feedback-6-before-join-confirmation-paper.png) | ![You're in after](../screenshots/before-after/feedback-6-after-join-confirmation.png) |

**Where:** issue #3, pull requests #17, #32.

### 3.7 Changes beyond the in-class feedback

**Accessibility review.** We reviewed every screen against Apple's accessibility, color and layout guidelines and fixed what fell short:

- Every control is at least 44 pixels tall. Small icon buttons get an invisible 44 pixel tap area.
- Text meets the WCAG AA contrast ratio of 4.5:1 or more. We computed the ratios from our color values on white: teal buttons and links 6.6:1, green "verified" and "You're going" 6.2:1, gray secondary text 6.0:1, and text on light teal chips 10.5:1. The teal hover state darkens instead of fading, so it never drops below the minimum.
- Nothing relies on color alone: every status has an icon or a word.
- Every control can be reached with the keyboard and shows a focus ring, and icon-only buttons have a spoken label.

Pull request #26.

**A layout that fits any screen.** At first, the app showed a phone-sized column in the middle of a laptop screen. On a laptop that left most of the screen empty and the cards small. The layout now adapts: phones keep the bottom tab bar; tablets and laptops get a sidebar with the same three sections in the same order, Home and My Groups show cards in a grid, and forms stay at a comfortable reading width. Pull request #36.

![Home on a laptop](../screenshots/before-after/feedback-1-after-home-feed-desktop.png)

**Copy.** Buttons say what they do ("Join this plan", "Post plan", "Add to calendar" instead of "Done"), errors say how to fix the problem, and the tone stays low pressure. Pull request #35.

### 3.8 Changes from our high fidelity tests

`[TO FILL after sessions. For each problem we fixed: what the participant did (P number, quote), what we changed, before and after screenshots, and the pull request. Copy from "From high fidelity testing" in docs/design-evolution.md. If we did not change something, say why.]`

## 4. Updates to our tasks

Our two core tasks stayed the same, because in-class testing showed that testers understood the goals and could reach the end of both on paper. What changed is how each task works in the design, how we describe it to participants, and one task we promoted.

### 4.1 Task 1: Find and join a plan that fits your schedule

**Design.** The flow now has an explicit start state and an explicit end state. The feed opens already filtered to your campus days and daytime hours, and a button at the top says so ("My days: Tue, Wed · Daytime") and opens the filter. Plan cards are clearly tappable (feedback 1). A plan you already joined says "You're going" and cannot be joined twice (feedback 3), and a full plan says so before you try. Joining ends on You're in with one clear next step, Add to calendar, and a secondary Message the group (feedbacks 4 and 6).

**Description.** On paper we said "only comes to campus on Tuesdays and Wednesdays". We added "during the day", because the feed also filters by hours, and without it a participant could pick the 6:30 PM run and still be counted as wrong. Success is now defined on the screen itself: reaching You're in for a Tuesday or Wednesday daytime plan they had not joined before. The best path (three taps) is written down so we can compare taps.

### 4.2 Task 2: Turn a one-time meetup into a weekly group

**Design.** The "Make this a weekly plan?" prompt now names the plan and the people you met, says what will happen (the same day and time every week, with a reminder), and offers "Not now". Saying yes confirms with a message, takes you to My Groups, and highlights the new group as "Just added" with its next session and the reminder switch on (feedback 4). If you said "Not now", the prompt says you can still make it weekly later from My Groups, and My Groups offers it again.

**Description.** On paper the scenario said "Imagine you just went to that study session". In the web app the participant chooses which plan to join in Task 1, so it may not be the study session. The scenario now says "Imagine it is now after that plan", which works for any plan. A real meetup cannot end during a 25 minute session, so the facilitator triggers the end of the meetup from a hidden panel when the participant looks for a way to repeat it. This is written into the protocol so every session handles it the same way.

### 4.3 Task 3: Create your own plan (promoted from optional)

On paper, Create a plan was an optional third task "if time allows". In-class testers could not find it (feedback 5), so we made it a full task with its own success measure, so we can check whether the new placement works. The form now uses real fields with errors under each one and tap-to-pick chips (feedback 2), and ends on Plan posted, which says where the plan will appear (feedback 4).

### 4.4 New warm up: sign up

Feedback 2 was mostly about sign up, which was not one of our tasks. We added a short, untimed sign up at the start of each session so we can watch people type into the real fields, without mixing it into the task numbers.

| Task              | On paper (T3)                                                      | In the high fidelity test (T4)                                                                     |
| ----------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Warm up           | none                                                               | Sign up with any name and an @northeastern.edu email (not timed)                                   |
| 1. Find and join  | "Tuesdays and Wednesdays"; success: opens a fitting plan and joins | "Tuesdays and Wednesdays, during the day"; success: You're in for a fitting plan; best path 3 taps |
| 2. Make it weekly | "after that study session"; wizard swaps in the prompt             | "after that plan"; facilitator ends the meetup from the panel; success: group found in My Groups   |
| 3. Create a plan  | optional, if time allows                                           | a full task with its own success measure (Plan posted)                                             |
| Measures          | notes only                                                         | outcome, time on task, taps, wrong turns, ease from 1 to 7                                         |

## 5. High fidelity testing process

### 5.1 Participants

`[TO FILL from docs/testing/participants.md: how many (3 to 5), how we recruited them, and a short table of program and year, commuter or off campus, commute, campus days, similar apps used, device. No names.]`

| ID  | Program and year | Commuter or off campus | Commute | Campus days | Device |
| --- | ---------------- | ---------------------- | ------- | ----------- | ------ |
| P1  |                  |                        |         |             |        |
| P2  |                  |                        |         |             |        |
| P3  |                  |                        |         |             |        |

### 5.2 Setup and context

Each session took about 25 minutes, on the participant's phone where possible and otherwise on a laptop, using the live link. `[TO FILL: dates, where (for example Snell Library, in person or over Zoom).]` Before each participant, the facilitator reset the app so everyone started from the same sample data, including one plan already joined.

Three roles rotated so each of us facilitated at least once: a facilitator who read the script and ran the demo panel, a note taker, and an observer who wrote down quotes and counted wrong turns. We recorded the screen and voice only after the participant agreed, and the recordings are in our team drive, not in the public repository.

### 5.3 Tasks

After a short sign up warm up, each participant did three tasks:

1. "You only come to campus on Tuesdays and Wednesdays, during the day. Find something on one of your campus days that you could join, and join it." Success: the You're in screen for a Tuesday or Wednesday daytime plan. Best path: three taps.
2. "Imagine it is now after that plan. You went, and you really enjoyed it. Set it up so it happens every week. Then show me where you would find your regular groups later." Success: tapping Yes, make it weekly, then finding the group on the Groups tab.
3. "Say nothing fits your schedule this week. Make your own small plan for a time you are on campus." Success: reaching the Plan posted screen.

### 5.4 What we measured

For each task: the outcome (success, needed help, or gave up), time on task and taps from the session log, wrong turns counted by the observer, and an ease rating from 1 (very hard) to 7 (very easy). We also noted hesitations and quotes, and checked each of the six in-class changes against a success behavior written down in advance (for example, "taps a plan card right away" for feedback 1). The full script is in Appendix A and in `docs/testing/test-plan.md`.

## 6. Findings

### 6.1 Results by task

`[TO FILL from docs/testing/analysis.md.]`

| Task                    | Success | Needed help | Gave up | Average time | Average taps (best) | Average ease (1 to 7) |
| ----------------------- | ------- | ----------- | ------- | ------------ | ------------------- | --------------------- |
| 1. Find and join a plan |         |             |         |              | (3)                 |                       |
| 2. Make it weekly       |         |             |         |              |                     |                       |
| 3. Create a plan        |         |             |         |              |                     |                       |

### 6.2 Did the in-class changes work?

`[TO FILL: for each of feedback 1 to 6, how many participants showed the success behavior, with one piece of evidence (session and quote).]`

| #   | Change                                         | Worked for | Evidence |
| --- | ---------------------------------------------- | ---------- | -------- |
| 1   | Tappable plan cards                            | _ of _     |          |
| 2   | Real inputs with errors under the field        | _ of _     |          |
| 3   | Already joined state                           | _ of _     |          |
| 4   | Feedback after actions                         | _ of _     |          |
| 5   | Prominent Create a plan                        | _ of _     |          |
| 6   | Separate Add to calendar and Message the group | _ of _     |          |

### 6.3 Problems found

`[TO FILL: each problem once, the screen, which sessions it appeared in, a severity from 0 (not a problem) to 4 (blocker), and what we did about it.]`

### 6.4 Patterns

`[TO FILL: two or three short paragraphs. What worked well, what confused people, anything that surprised us, and what participants said about whether they would use it on their campus days.]`

### 6.5 Limits of this test

`[TO FILL and adjust.]` A small number of participants; classmates rather than a random sample of commuters; Task 2 simulated the end of a meetup with the facilitator panel; the sample data is fixed, so no participant saw a feed with real strangers' plans; and some sessions ran on a laptop rather than a phone.

## 7. Future work

- **A small incentive to attend.** In-class testers suggested a few dollars toward coffee or pizza for a group's first meetup (feedback 7). It fits principle 3 (meet around a real activity) and could lower the barrier for a first meeting, but it needs a sponsor and rules against misuse, so we left it out of the prototype.
- **Real accounts and verification.** Sign up checks the email format only. A real version would verify through Northeastern's login.
- **Real calendar and reminders.** Outlook and Google are simulated; only the phone calendar file is real. Reminders would need notifications.
- **Shared data.** Plans and messages live in each person's browser. A real version needs a server so people see each other's plans and messages.
- **Safety tools.** Reporting and blocking, and hiding your profile from people outside your classes.
- `[TO FILL: anything from testing we did not have time to fix.]`

## Appendix A: Test protocol

**Before each participant.** Open the link with `?demo=1`, open the facilitator panel, reset all app data (everyone starts from the same sample data, with Coffee break at ISEC already joined), type the participant ID (P1 to P5), and close the panel. Start recording only after consent.

**Welcome and consent (read out loud).** "Thanks for helping us. We are a team in CS 5340 designing an app that helps commuter and off-campus students meet people on the days they are on campus. We are testing the app, not you. There are no wrong answers, and if something is confusing, that is exactly what we need to find out. Please think out loud as you go. This is a prototype; nothing you type leaves this browser. Is it OK if we record the screen and your voice? We only use it for our class report, keep it in a private team folder, and will not use your name. You can stop at any time."

**Background questions.** Program and year; how you get to campus and how long it takes; which days you are usually on campus; any app you have used to meet people or find things to do on campus.

**Warm up (not timed).** "Imagine you just downloaded this app. Go ahead and sign up. You can use any made-up name and any email that ends in @northeastern.edu."

**Task 1.** "You only come to campus on Tuesdays and Wednesdays, during the day. Find something on one of your campus days that you could join, and join it." Afterwards: "What would each of these two buttons do?" (feedback 6).

**Task 2.** "Imagine it is now after that plan. You went, and you really enjoyed it. Set it up so it happens every week. Then show me where you would find your regular groups later." When the participant looks for a way to repeat it, or after about 20 seconds, the facilitator ends the meetup from the panel.

**Task 3.** "Say nothing fits your schedule this week. Make your own small plan for a time you are on campus."

**After each task.** "On a scale of 1 to 7, where 1 is very hard and 7 is very easy, how easy was that task?" If 4 or lower: "What made it hard?" The facilitator only ever answers questions with "What would you try?". A task stops at 5 minutes.

**Outcomes.** Success: reached the success screen alone. Needed help: reached it only after a hint. Gave up: stopped, said they could not, or hit 5 minutes.

**Wrap up.** What was the most confusing part? What did you like most? Would you use something like this on your campus days, and why? Is there anything you expected to do but could not?

**After each participant.** Download the session log (time, taps and outcome per task) and save it and the recording to the team drive, never to the public repository.
