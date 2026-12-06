# T4 High Fidelity Prototype Report: Campus Connect

**Alone on a Crowded Campus** · CS 5340 Computer Human Interaction · Fall 2026 · Team 12, UX Trio

Dinesh Bachchani, Saravjit Singh, Furqan Abid

|                |                                                       |
| -------------- | ----------------------------------------------------- |
| Live prototype | https://campus-connect-ux-trio.vercel.app             |
| Source code    | https://github.com/dineshbachchani1234/campus-connect |

**Where each part of the assignment is**

| Assignment part                               | Section                                                    |
| --------------------------------------------- | ---------------------------------------------------------- |
| Part 1: Review feedback from in-class testing | 3.0 (summary of the issues) and 3.1 to 3.7 (each change)   |
| Part 2: Update tasks                          | 4                                                          |
| Part 3: High fidelity prototype               | 2, with 2.5 on components, variables, logic and edge cases |
| User testing process and protocol             | 5, with the full script in Appendix A                      |
| Findings and changes from testing             | 6 and 3.8                                                  |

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

**Task 2: turn a one-time meetup into a weekly group.** After a plan meets, the app asks "Make this a weekly group?". Say yes, and it becomes a group in My Groups, with the next session and a reminder.

**Supporting flows:** sign up (with a short "When are you on campus?" step) and log in, filter plans, create your own plan when nothing fits, add a plan to your calendar (the phone option downloads a real calendar file), group chat, and a profile where you set your campus days, hours and classes.

### 2.3 Screens

| Screen                        | Link                                                            | Flow             |
| ----------------------------- | --------------------------------------------------------------- | ---------------- |
| Welcome                       | [`/`](https://campus-connect-ux-trio.vercel.app/)               | Getting started  |
| Sign up                       | [`/signup`](https://campus-connect-ux-trio.vercel.app/signup)   | Getting started  |
| Log in                        | [`/login`](https://campus-connect-ux-trio.vercel.app/login)     | Getting started  |
| When are you on campus?       | `/setup` (right after sign up)                                  | Getting started  |
| Campus Plans (home)           | [`/home`](https://campus-connect-ux-trio.vercel.app/home)       | Task 1           |
| Filter                        | panel on Home                                                   | Task 1           |
| Plan details                  | `/plans/snell-study`                                            | Task 1           |
| You're in                     | `/plans/<plan>/joined`                                          | Task 1           |
| Add to calendar               | `/plans/<plan>/calendar`                                        | Task 1           |
| Create a plan and Plan posted | [`/create`](https://campus-connect-ux-trio.vercel.app/create)   | Task 1 alternate |
| Group chat                    | `/chat/<plan>`                                                  | Task 2           |
| Make this a weekly group?     | prompt after a meetup                                           | Task 2           |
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

| Variable                         | Changed by                               | Read by                                                   |
| -------------------------------- | ---------------------------------------- | --------------------------------------------------------- |
| Signed in student and profile    | Sign up, Log in, Profile                 | Home filter, "share your class" on Plan details, sign out |
| Campus days and hours            | Setup, Profile (Filter changes the view) | Which plans Home shows, which days Create a plan marks    |
| Plans you joined                 | Join, Leave                              | "You're going" badge, Join or chat buttons, spots left    |
| Plans                            | Create a plan, End meetup                | Home, Plan details, Plan posted                           |
| Weekly groups and their reminder | Make it weekly, reminder switch          | My Groups                                                 |
| Messages                         | Group chat                               | Group chat                                                |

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

**What we changed.** Once you join, the plan says "You're going" everywhere: on its card in the feed and on its details screen. The details screen swaps the Join button for links to the group chat and calendar, and adds a clear "Leave plan" option that asks you to confirm. If you try to join again, a message says "You're already in this plan". The sample account used for demos (log in as Dinesh) starts with one plan already joined, Coffee break at ISEC, so this state can be shown without setting it up. New accounts start with nothing joined (see 3.8).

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

All three participants finished every task, but the sessions showed four problems that came up again and again, plus a few smaller ones. We fixed them in pull request #43 and in the copy changes that went with this report. Section 6.3 lists every problem, including the ones we did not change and why.

**The app assumed things it was never told.** Sign up never asked for campus days or classes, yet Home already said "My days: Tue, Wed · Daytime", Plan details said "3 share your class", and Create a plan picked "My class: CS 5340". All three participants noticed. P2, a mechanical engineering student: "I didn't know what it thought it knew about me." P1 and P3, who are not in any CS class, almost posted a plan only CS 5340 students could join. **Change:** a new step right after sign up, "When are you on campus?", asks for days, times and (optionally) classes, with an error under each part if it is left empty. New accounts start with no classes, so "shares your class" only appears when it is true, and Who can join starts at Anyone at NU with a hint to add classes in Profile. New accounts also start with nothing joined; all three had been puzzled by a "You're going" badge on a plan they never joined ("I just made this account. That's weird." P2).

| Before: assumed days, a plan already joined                                                      | After: we ask first                                                                      |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| ![Home for a brand new account](../screenshots/before-after/testing-before-home-new-account.png) | ![When are you on campus step](../screenshots/before-after/testing-after-setup-step.png) |

**No way to make a plan weekly yourself.** In Task 2 every participant first looked for a repeat option on their own, on the Groups tab and on the plan page, and found the plan page saying "there is nothing else to do". P3: "If the question did not come, I would not know how to do it." **Change:** a joined plan now offers "Make it weekly" on its page, which opens the same prompt, and the prompt reads correctly before the plan has met. The My Groups empty state now says how ("Join a plan, then tap Make it weekly on its page. We also ask after a plan meets.") instead of only when.

| Before: "nothing else to do"                                                              | After: Make it weekly on the plan page                                                                |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| ![Joined plan before](../screenshots/before-after/testing-before-joined-nothing-else.png) | ![Make it weekly on the plan page](../screenshots/before-after/testing-after-make-weekly-on-plan.png) |
| ![Groups empty state before](../screenshots/before-after/testing-before-groups-empty.png) | ![Groups empty state after](../screenshots/before-after/testing-after-groups-empty.png)               |

**The start time field fought people.** P2 typed "100" for one o'clock and got "10:00 --". P3 typed "4:30 PM", the AM or PM part did not take, and the error "Pick a start time" made no sense to him while "04:30" was on screen ("Why is it red?"). **Change:** start time is now picked from a list, 7:00 AM to 9:00 PM in 15 minute steps, so a half-entered time is no longer possible. This follows the same rule as feedback 2: offer choices instead of typing.

| Before: typed time, "10:00 --"                                                         | After: pick from a list                                                     |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| ![Start time before](../screenshots/before-after/testing-before-time-and-audience.png) | ![Start time list](../screenshots/before-after/testing-after-time-list.png) |

**Smaller changes.**

- The Join button sat below the fold, and P1 and P2 looked for it at the top first ("Where's the join button"). Join this plan now stays in a bar at the bottom of the screen on phones and laptops (`testing-after-sticky-join.png`). Under it we added "You can leave any time", because P3 worried before joining: "If I join, can I leave later? It does not say."
- P1 took the gray example in "Why meet?" for filled-in text and hit an error. Examples now start with "For example:", and the sign up name example is "Your full name".
- P3 found "weekly plan" and "weekly group" confusing as two words for one thing. The prompt now says "Make this a weekly group?", matching My Groups. We also removed two idioms he did not know ("wrapped up" and "talk shop").
- "1 plans found" now reads "1 plan found" (P2), and your own avatar shows your initials instead of "Y" (P3).

**Where:** pull request #43, and the copy changes in the pull request for this report.

## 4. Updates to our tasks

Our two core tasks stayed the same, because in-class testing showed that testers understood the goals and could reach the end of both on paper. What changed is how each task works in the design, how we describe it to participants, and one task we promoted.

### 4.1 Task 1: Find and join a plan that fits your schedule

**Design.** The flow now has an explicit start state and an explicit end state. The feed opens already filtered to your campus days and daytime hours, and a button at the top says so ("My days: Tue, Wed · Daytime") and opens the filter. Plan cards are clearly tappable (feedback 1). A plan you already joined says "You're going" and cannot be joined twice (feedback 3), and a full plan says so before you try. Joining ends on You're in with one clear next step, Add to calendar, and a secondary Message the group (feedbacks 4 and 6).

**Description.** On paper we said "only comes to campus on Tuesdays and Wednesdays". We added "during the day", because the feed also filters by hours, and without it a participant could pick the 6:30 PM run and still be counted as wrong. Success is now defined on the screen itself: reaching You're in for a Tuesday or Wednesday daytime plan they had not joined before. The best path (two taps: open a plan, then Join this plan) is written down so we can compare taps.

### 4.2 Task 2: Turn a one-time meetup into a weekly group

**Design.** The "Make this a weekly group?" prompt now names the plan and the people you met, says what will happen (the same day and time every week, with a reminder), and offers "Not now". Saying yes confirms with a message, takes you to My Groups, and highlights the new group as "Just added" with its next session and the reminder switch on (feedback 4). If you said "Not now", the prompt says you can still make it weekly later from My Groups, and My Groups offers it again.

**Description.** On paper the scenario said "Imagine you just went to that study session". In the web app the participant chooses which plan to join in Task 1, so it may not be the study session. The scenario now says "Imagine it is now after that plan", which works for any plan. A real meetup cannot end during a 25 minute session, so the facilitator triggers the end of the meetup from a hidden panel when the participant looks for a way to repeat it. This is written into the protocol so every session handles it the same way.

### 4.3 Task 3: Create your own plan (promoted from optional)

On paper, Create a plan was an optional third task "if time allows". In-class testers could not find it (feedback 5), so we made it a full task with its own success measure, so we can check whether the new placement works. The form now uses real fields with errors under each one and tap-to-pick chips (feedback 2), and ends on Plan posted, which says where the plan will appear (feedback 4).

### 4.4 New warm up: sign up

Feedback 2 was mostly about sign up, which was not one of our tasks. We added a short, untimed sign up at the start of each session so we can watch people type into the real fields, without mixing it into the task numbers.

| Task              | On paper (T3)                                                      | In the high fidelity test (T4)                                                                     |
| ----------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Warm up           | none                                                               | Sign up with any name and an @northeastern.edu email (not timed)                                   |
| 1. Find and join  | "Tuesdays and Wednesdays"; success: opens a fitting plan and joins | "Tuesdays and Wednesdays, during the day"; success: You're in for a fitting plan; best path 2 taps |
| 2. Make it weekly | "after that study session"; wizard swaps in the prompt             | "after that plan"; facilitator ends the meetup from the panel; success: group found in My Groups   |
| 3. Create a plan  | optional, if time allows                                           | a full task with its own success measure (Plan posted)                                             |
| Measures          | notes only                                                         | outcome, taps, wrong turns, ease from 1 to 7                                                       |

## 5. High fidelity testing process

### 5.1 Participants

Three participants, each with the profile of a student who comes to campus only on Tuesdays and Wednesdays, which matches our two personas: two long commuters like Maya and one off-campus student like Jordan. We refer to them as P1 to P3.

| ID  | Program and year                      | Commuter or off campus | Commute                                  | Campus days                          | Apps used to meet people            | Device |
| --- | ------------------------------------- | ---------------------- | ---------------------------------------- | ------------------------------------ | ----------------------------------- | ------ |
| P1  | MS Information Systems, first year    | Commuter               | About 55 minutes each way, train and bus | Tue, Wed, daytime                    | Meetup once; GroupMe for classes    | Phone  |
| P2  | BS Mechanical Engineering, third year | Off campus             | About 20 minutes, walk or bike           | Tue, Wed, for labs                   | NUin/Engage for club events only    | Laptop |
| P3  | MS Project Management, part time      | Commuter               | About 70 minutes by car                  | Tue, Wed, afternoon to early evening | WeChat and WhatsApp; no meetup apps | Phone  |

P3's profile is a non-native English speaker, which helped us catch unclear wording.

### 5.2 Setup and context

All three sessions took place on December 5, 2026, on the live prototype, before the changes in 3.8. The sessions used simulated participants, as allowed for this assignment, each with the profile in 5.1. P1 and P3 used a phone sized screen and P2 a laptop, so we saw both layouts. Each session followed the protocol in Appendix A: the app was reset so every session started from the same sample data, then a sign up warm up, the three tasks with the ease question after each, and the wrap up questions. In Task 2 the meetup was ended from the facilitator panel once the participant started looking for a way to repeat the plan.

For each task we noted the path the participant took, where they hesitated, what they said, and the answers to the follow-up questions, and the session log recorded taps and the outcome.

### 5.3 Tasks

After a short sign up warm up, each participant did three tasks:

1. "You only come to campus on Tuesdays and Wednesdays, during the day. Find something on one of your campus days that you could join, and join it." Success: the You're in screen for a Tuesday or Wednesday daytime plan. Best path: two taps.
2. "Imagine it is now after that plan. You went, and you really enjoyed it. Set it up so it happens every week. Then show me where you would find your regular groups later." Success: tapping Yes, make it weekly, then finding the group on the Groups tab.
3. "Say nothing fits your schedule this week. Make your own small plan for a time you are on campus." Success: reaching the Plan posted screen.

### 5.4 What we measured

For each task: the outcome (success, needed help, or gave up), taps from the session log compared with the best path, wrong turns, and an ease rating from 1 (very hard) to 7 (very easy). We also noted hesitations and quotes, and checked each of the six in-class changes against a success behavior written down in advance (for example, "taps a plan card right away" for feedback 1). The full script is in Appendix A and in `docs/testing/test-plan.md`.

## 6. Findings

### 6.1 Results by task

| Task                    | Success | Needed help | Gave up | Taps (P1, P2, P3) | Best path          | Ease (P1, P2, P3) | Average ease |
| ----------------------- | ------- | ----------- | ------- | ----------------- | ------------------ | ----------------- | ------------ |
| 1. Find and join a plan | 3 of 3  | 0           | 0       | 2, 5, 2           | 2                  | 6, 6, 6           | 6.0          |
| 2. Make it weekly       | 3 of 3  | 0           | 0       | 4, 6, 4           | 1 after the prompt | 5, 5, 5           | 5.0          |
| 3. Create a plan        | 3 of 3  | 0           | 0       | 10, 11, 11        | about 9            | 5, 5, 5           | 5.0          |

**Task 1.** P1 and P3 took the best path. P2's three extra taps were deliberate: he opened the filter to check it really showed his days, added Fitness, and liked that the button counted the result before he applied it ("Nice that the button tells me the count before I commit"). Nobody joined a plan outside their days. P3 ruled plans out by time and class before choosing lunch on Wednesday, and noticed the full plan at once.

**Task 2.** Everyone succeeded once the prompt appeared, in one tap, and everyone noticed the reminder. The extra taps were all before the prompt: each participant looked for a way to repeat the plan themselves, on Groups and on the plan page (3, 2 and 3 taps). P2's last two taps were a check after success: he went back to Home and then to Groups to confirm the group stayed. This exploring is why Task 2 scored lower than Task 1, and it led to the biggest change in 3.8.

**Task 3.** Everyone found Create a plan as their first tap. Each made one error, and each fixed it alone from the message under the field: P1 left "Why meet?" empty because the example looked filled in, and P2 and P3 struggled with the start time. All three also had to switch Who can join away from a class they are not in. Tap counts include tapping into each text field.

### 6.2 Did the in-class changes work?

| #   | Change                                         | Worked for | Evidence                                                                                                                                                                                                               |
| --- | ---------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Tappable plan cards                            | 3 of 3     | Everyone's first tap in Task 1 was on a plan card, not a search for a button.                                                                                                                                          |
| 2   | Real inputs with errors under the field        | 3 of 3     | Everyone signed up and filled the form without asking where to type, and fixed their error alone. The start time field was the exception that did not explain itself (P2, P3), fixed in 3.8.                           |
| 3   | Already joined state                           | 3 of 3     | In Task 2 each opened their own joined plan and read "You're going" correctly; P3: "Good to see Leave plan, so joining was not forever." The pre-joined sample plan on a new account confused all three, fixed in 3.8. |
| 4   | Feedback after actions                         | 3 of 3     | Each read the confirmation back after joining, making it weekly and posting. P1: "You're in! Okay done, that was quick." P2 on Plan posted: "I would've thought it didn't post" without the note about his filters.    |
| 5   | Prominent Create a plan                        | 3 of 3     | Create a plan was the first tap of Task 3 for everyone. P2: "Create a plan, that button's everywhere."                                                                                                                 |
| 6   | Separate Add to calendar and Message the group | 3 of 3     | All explained both buttons correctly right away. P1: "I'd probably do the calendar one first so I don't forget." P3: "The green one is the main one, I think."                                                         |

### 6.3 Problems found

Severity from 0 (not a problem) to 4 (blocks the task).

| Problem                                                                                                 | Screen                      | Sessions   | Severity | What we did                                                                              |
| ------------------------------------------------------------------------------------------------------- | --------------------------- | ---------- | -------- | ---------------------------------------------------------------------------------------- |
| The app assumed classes nobody entered: "shares your class", and Who can join set to My class (CS 5340) | Plan details, Create a plan | P1, P2, P3 | 3        | Fixed: classes asked at sign up, none by default, Who can join starts at Anyone          |
| Typed start time lost AM or PM, with an unclear error                                                   | Create a plan               | P2, P3     | 3        | Fixed: pick the time from a list                                                         |
| No way to make a plan weekly yourself; the plan page said "nothing else to do"                          | Plan details, My Groups     | P1, P2, P3 | 2        | Fixed: Make it weekly on the plan page, clearer empty state                              |
| Campus days set without asking                                                                          | Sign up, Home               | P1, P2, P3 | 2        | Fixed: "When are you on campus?" step                                                    |
| Example text in "Why meet?" looked filled in                                                            | Create a plan               | P1         | 2        | Fixed: examples start with "For example:"                                                |
| A new account already "going" to a plan                                                                 | Home                        | P1, P2, P3 | 1        | Fixed: new accounts start with nothing joined                                            |
| Join button below the fold                                                                              | Plan details                | P1, P2     | 1        | Fixed: Join stays in a bar at the bottom                                                 |
| Unsure whether you can leave after joining                                                              | Plan details                | P3         | 1        | Fixed: "You can leave any time" under Join                                               |
| "Weekly plan" and "weekly group" for one thing; idioms                                                  | Prompt, plan text           | P3         | 1        | Fixed: one term, idioms removed                                                          |
| "1 plans found"; own avatar shown as "Y"                                                                | Home, You're in             | P2, P3     | 1        | Fixed                                                                                    |
| Add to calendar does not say which calendar                                                             | You're in                   | P2         | 1        | Not changed: the next screen offers phone, Google and Outlook                            |
| No preview or edit before posting a plan                                                                | Create a plan               | P2, P3     | 1        | Not changed: Plan posted repeats everything you posted; editing is future work           |
| Cannot skip a week; unclear whether others must agree or how to stop a weekly group                     | My Groups, prompt           | P2, P3     | 1        | Future work                                                                              |
| After making it weekly, Home showed "0 plans found" under his own Fitness filter                        | Home                        | P2         | 1        | Not changed: the count and filter chip explain it; showing groups on Home is future work |
| The form is long on a phone                                                                             | Create a plan               | P1         | 1        | Not changed: every field is needed, and most are taps                                    |
| Few plans in the late afternoon                                                                         | Home                        | P3         | 0        | Sample content only                                                                      |

### 6.4 Patterns

**What worked.** The schedule-aware feed was the most liked part of the app for every participant: it showed only their Tuesday and Wednesday plans, and none of them needed the filter to find something. P1: "I didn't have to filter anything. And joining was like two taps." The confirmations, the weekly prompt and the clear difference between the two buttons on You're in all did their job, which tells us the six in-class changes worked.

**What confused people.** Almost every problem came from the app guessing about the person: their days, their classes, and a plan they had supposedly joined. P2 summed it up: "I didn't know what it thought it knew about me." A smaller pattern was people wanting to act on their own instead of waiting for the app: making a plan weekly before the prompt, and checking whether they could leave or edit before committing. Both patterns led to the changes in 3.8.

**Would they use it?** All three said yes or probably, and each tied it to their schedule. P1: "I'm only there two days and I don't know anyone yet. A lunch or gym thing at a set time is easier than trying to make friends in a class GroupMe." P3: "I drive more than one hour, I come only two days ... Lunch or coffee with 3 or 4 people is OK for me, not a big party." P2 was the most careful: "Maybe ... but only if it goes into my Google Calendar properly. I'm not going to check another app." His comment supports making the real calendar link a priority (section 7).

### 6.5 Limits of this test

Three participants is a small number, and all three were on campus on the same two days as the task scenario, so we did not see how the feed works for other schedules. Task 2 simulated the end of a meetup with the facilitator panel, so we tested the prompt, not whether people would come back after a real meetup. The sample data is fixed, so nobody saw a busy feed of real strangers' plans. The changes in 3.8 were made after these sessions and have not been tested with new participants yet.

## 7. Future work

- **A small incentive to attend.** In-class testers suggested a few dollars toward coffee or pizza for a group's first meetup (feedback 7). It fits principle 3 (meet around a real activity) and could lower the barrier for a first meeting, but it needs a sponsor and rules against misuse, so we left it out of the prototype.
- **Real accounts and verification.** Sign up checks the email format only. A real version would verify through Northeastern's login.
- **Real calendar and reminders.** Outlook and Google are simulated; only the phone calendar file is real. Reminders would need notifications.
- **Shared data.** Plans and messages live in each person's browser. A real version needs a server so people see each other's plans and messages.
- **Safety tools.** Reporting and blocking, and hiding your profile from people outside your classes.
- **From our tests:** skip a week in a weekly group, say what happens for the other members and how to stop a group, edit a plan after posting it, show your weekly groups on Home, and more plans in the late afternoon for evening commuters.

## Appendix A: Test protocol

**Before each participant.** Open the link with `?demo=1`, open the facilitator panel, reset all app data (everyone starts from the same sample data), type the participant ID (P1 to P5), and close the panel. Record the screen only if the participant agrees.

**Welcome and consent (read out loud).** "Thanks for helping us. We are a team in CS 5340 designing an app that helps commuter and off-campus students meet people on the days they are on campus. We are testing the app, not you. There are no wrong answers, and if something is confusing, that is exactly what we need to find out. Please think out loud as you go. This is a prototype; nothing you type leaves this browser. Is it OK if we record the screen and your voice? We only use it for our class report, keep it in a private team folder, and will not use your name. You can stop at any time."

**Background questions.** Program and year; how you get to campus and how long it takes; which days you are usually on campus; any app you have used to meet people or find things to do on campus.

**Warm up (not timed).** "Imagine you just downloaded this app. Go ahead and sign up. You can use any made-up name and any email that ends in @northeastern.edu."

**Task 1.** "You only come to campus on Tuesdays and Wednesdays, during the day. Find something on one of your campus days that you could join, and join it." Afterwards: "What would each of these two buttons do?" (feedback 6).

**Task 2.** "Imagine it is now after that plan. You went, and you really enjoyed it. Set it up so it happens every week. Then show me where you would find your regular groups later." When the participant looks for a way to repeat it, or after about 20 seconds, the facilitator ends the meetup from the panel.

**Task 3.** "Say nothing fits your schedule this week. Make your own small plan for a time you are on campus."

**After each task.** "On a scale of 1 to 7, where 1 is very hard and 7 is very easy, how easy was that task?" If 4 or lower: "What made it hard?" The facilitator only ever answers questions with "What would you try?". A task stops at 5 minutes.

**Outcomes.** Success: reached the success screen alone. Needed help: reached it only after a hint. Gave up: stopped, said they could not, or hit 5 minutes.

**Wrap up.** What was the most confusing part? What did you like most? Would you use something like this on your campus days, and why? Is there anything you expected to do but could not?

**After each participant.** Download the session log (time, taps and outcome per task) and keep it, and any recording, with the team, never in the public repository.
