# High fidelity test plan

Campus Connect, Team 12 UX Trio, CS 5340, Fall 2026.

This plan is for our 3 to 5 high fidelity sessions on the live prototype. It builds on our low fidelity plan, with real tasks on the web app, measured time on task, and a check of each change we made from in-class feedback.

## Goals

1. Can commuter and off-campus students find and join a plan that fits their schedule without help? (Task 1, our primary task)
2. Can they turn a one-time meetup into a weekly group, and then find that group again? (Task 2)
3. Can they create their own plan when nothing fits? (Task 3)
4. Did the six changes from in-class testing work? See [What to watch for](#what-to-watch-for-feedback-1-to-6).

## Participants

- 3 to 5 people. Ideally commuters or off-campus Northeastern students, since that is who we design for (Maya and Jordan).
- Not on our team, and not one of the four in-class testers if we can avoid it, so they see the app fresh.
- Record each person in [`participants.md`](participants.md) as P1 to P5. Never write real names in this repo.

## Roles

Three roles, rotated so each of us runs at least one session.

| Role        | What they do                                                                                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Facilitator | Reads the script, gives the tasks, answers only with "What would you try?", and runs the demo panel (start and end each task, trigger the meetup ending in Task 2). |
| Note taker  | Fills in the notes file live: what they did, where they hesitated, what they said. Notes the time at each hesitation so we can find it in the recording.            |
| Observer    | Watches the screen recording and the participant's face. Writes down quotes word for word, and counts errors (a wrong tap that takes them away from the goal).      |

| Session | Facilitator | Note taker | Observer |
| ------- | ----------- | ---------- | -------- |
| P1      | Saravjit    | Dinesh     | Furqan   |
| P2      | Dinesh      | Furqan     | Saravjit |
| P3      | Furqan      | Saravjit   | Dinesh   |
| P4      | Saravjit    | Furqan     | Dinesh   |
| P5      | Dinesh      | Saravjit   | Furqan   |

If only two of us can make a session, the facilitator also takes notes and the recording covers the rest.

## Setup

**Device.** Use a phone if the participant has one, otherwise a laptop (the layout adapts: a sidebar instead of the bottom tabs). Write down which one in `participants.md`.

**Link.** https://campus-connect-ux-trio.vercel.app/?demo=1

Adding `?demo=1` turns on the demo panel and the session log for this tab. Participants never see the panel unless the facilitator opens it.

**Before each participant**

1. Open the demo panel: long press any screen title, or press Shift+D on a laptop.
2. Tap **Reset all app data**, then tap it again to confirm. Everyone starts with the same sample data. A new account starts with nothing joined (the demo log in as Dinesh has Coffee break at ISEC already joined).
3. Type the participant ID (P1 to P5) into **Participant ID**.
4. Close the panel and go to the start screen.
5. Start the screen and audio recording, after they agree to it (see the script).
6. The note taker opens a copy of [`notes/TEMPLATE.md`](notes/TEMPLATE.md) saved as `notes/P1.md` and so on.

**After each participant**

1. In the demo panel, check the task table (time, taps, outcome).
2. Tap **Download** under the session log and save the JSON in the team's shared drive, named `P1-log.json` and so on. Do not commit it.
3. Stop the recording and save it in the shared drive. Never commit recordings to this repo.

## Session outline (about 25 minutes)

| Part                 | Time  |
| -------------------- | ----- |
| Welcome and consent  | 3 min |
| Background questions | 2 min |
| Warm up: sign up     | 2 min |
| Task 1               | 5 min |
| Task 2               | 5 min |
| Task 3               | 5 min |
| Wrap up questions    | 3 min |

Stop a task at 5 minutes, or when the participant gives up. Mark it in the demo panel either way.

## Script

Read this out loud. It is fine to say it in your own words, but keep the meaning.

### Welcome and consent

> Thanks for helping us. We are a team in CS 5340 designing an app that helps commuter and off-campus students meet people on the days they are on campus.
>
> We are testing the app, not you. There are no wrong answers, and if something is confusing, that is exactly what we need to find out.
>
> Please think out loud as you go: say what you are looking for, what you expect to happen, and anything that surprises you.
>
> This is a prototype. Nothing you type leaves this browser, and you do not need a real account.
>
> Is it OK if we record the screen and your voice? We only use it for our class report, we keep it in a private team folder, and we will not use your name. You can stop at any time.

Only start recording after they say yes. If they say no, take notes only.

### Background questions

Ask these and write the answers in `participants.md`.

1. What program are you in, and what year?
2. How do you get to campus, and how long does it take?
3. Which days are you usually on campus?
4. Have you used an app to meet people or find things to do on campus before? Which one?

### Warm up: sign up (not timed)

> Imagine you just downloaded this app. Go ahead and sign up. You can use any made-up name and any email that ends in @northeastern.edu.

After Create account, the app asks "When are you on campus?". If they ask what to pick, say: "Pick what is true for you." For Task 1 to read naturally, Tuesday and Wednesday daytime is what the scenario assumes.

This checks feedback 2 (real inputs). It is not one of the three tasks, so do not start a task in the demo panel. If they get stuck for more than a minute, open the demo panel and use **Skip sign up (log in as Dinesh)**.

### Task 1: Find and join a plan

In the demo panel, start **Task 1** right before you read it.

> You only come to campus on Tuesdays and Wednesdays, during the day. Find something on one of your campus days that you could join, and join it.

**Success:** they reach the **You're in!** screen for a Tuesday or Wednesday daytime plan they had not joined before.

**Best path (2 taps):** a plan card on Home, then **Join this plan**, which opens the You're in screen.

**Watch for:**

- Do they see that the feed is already filtered to their days? Do they open the filter?
- After joining, if they open the same plan again, do they understand they are already going? (feedback 3)
- Do they tap the card right away, or look for a button? (feedback 1)

After they finish, ask the **ease question** (see below), then mark the outcome in the demo panel.

### Task 2: Make it weekly

In the demo panel, start **Task 2**.

> Imagine it is now after that plan. You went, and you really enjoyed it. Set it up so it happens every week. Then show me where you would find your regular groups later.

When they say they would look for a way to repeat it, or after about 20 seconds of looking, open the demo panel, pick the plan they joined in Task 1, and tap **End this meetup now**. That shows the **Make this a weekly group?** prompt, as if the meetup just ended.

**Success:** they tap **Yes, make it weekly**, then find the group on the **Groups** tab.

**Watch for:**

- Do they understand what the prompt is asking?
- After the toast, do they go to Groups without help?
- Do they notice the reminder is on?

Ask the ease question, then mark the outcome.

### Task 3: Create a plan

Skip this task if the session is running long. In the demo panel, start **Task 3**.

> Say nothing fits your schedule this week. Make your own small plan for a time you are on campus.

**Success:** they tap **Post plan** and reach the Plan posted screen.

**Watch for:**

- How long it takes to find **Create a plan** (feedback 5).
- Whether the form errors help them fix a mistake (feedback 2).
- Whether they understand the confirmation (feedback 4).

Ask the ease question, then mark the outcome.

### Ease question (after each task)

> On a scale of 1 to 7, where 1 is very hard and 7 is very easy, how easy was that task?

Write the number in the notes. If it is 4 or lower, ask "What made it hard?"

### Wrap up questions

1. What was the most confusing part?
2. What did you like most?
3. Would you use something like this on your campus days? Why or why not?
4. Is there anything you expected to be able to do but could not?

> Thanks so much. This really helps us.

## How we mark outcomes

Use the buttons in the demo panel. They match these definitions.

| Outcome     | When                                                                                      |
| ----------- | ----------------------------------------------------------------------------------------- |
| Success     | They reached the success screen on their own.                                             |
| Needed help | They reached it, but only after the facilitator gave a hint beyond "What would you try?". |
| Gave up     | They stopped, said they could not do it, or hit the 5 minute limit.                       |

## What we measure

| Measure                | Where it comes from                               |
| ---------------------- | ------------------------------------------------- |
| Outcome for each task  | Demo panel                                        |
| Time on task           | Demo panel (start to end of each task)            |
| Taps                   | Demo panel log. Compare with the best path above. |
| Errors (wrong turns)   | Observer's count                                  |
| Ease rating (1 to 7)   | Ease question after each task                     |
| Hesitations and quotes | Note taker and observer                           |

## What to watch for (feedback 1 to 6)

These are the changes we made after in-class testing. For the design evolution section, we want evidence that each one worked, or a new problem to fix. The note taker ticks these in each notes file.

| #   | In-class problem                                      | What success looks like in this test                                                          | Task       |
| --- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------- |
| 1   | Plans did not stand out from plain text               | They tap a plan card on the first try, without looking for a separate button.                 | 1          |
| 2   | No text entry affordance                              | They sign up and fill the create form without asking where to type, and fix errors alone.     | Warm up, 3 |
| 3   | No already enrolled state                             | If they open a plan they already joined, they say they are already going and move on.         | 1          |
| 4   | Missing feedback after actions                        | After join, make weekly and post, they can say what just happened.                            | 1, 2, 3    |
| 5   | Create a plan was hard to find                        | They find Create a plan within about 15 seconds.                                              | 3          |
| 6   | Add to calendar and Message the group looked the same | On You're in, they can say what each button does, and pick the one they want without pausing. | 1          |

For feedback 6, after Task 1 ask: "What would each of these two buttons do?"

## Analysis

After all sessions, fill in [`analysis.md`](analysis.md):

1. A summary table of outcomes, times, taps and ease ratings for each task.
2. Problems seen in more than one session, rated with the severity scale in that file.
3. What we changed because of it. Add each change as a row in "From high fidelity testing" in [`../design-evolution.md`](../design-evolution.md), with a link to the issue or PR.
