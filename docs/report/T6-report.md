# Campus Connect

**T6 Final Report** · CS 5340 Computer Human Interaction · Fall 2026

**Project title:** Campus Connect (Alone on a Crowded Campus)<br>
**Project access link:** https://campus-connect-ux-trio.vercel.app<br>
**Source code:** https://github.com/dineshbachchani1234/campus-connect<br>
**Team number:** Team 12, UX Trio<br>
**Team members:** Dinesh Bachchani, Furqan Abid, Saravjit Singh

Campus Connect is a web app for Northeastern students who are on campus only on certain days. It shows small plans (study, food, coffee, fitness, games and more) on the days you are there, with other verified students who are there the same days, and it helps you turn a good meetup into a weekly group.

---

## High-Fidelity Testing Insights

We tested the high fidelity web app in two ways. First, we ran three test sessions (P1 to P3) on the live prototype. These used simulated participants, as the assignment allowed, each a student on campus only on Tuesdays and Wednesdays. Second, we demoed the app in class, where the professor and other groups used it on their own laptops. All three participants finished every task. Finding and joining a plan was the easiest task, with an average ease of 6 out of 7, and two of the three took the best path of two taps. Everyone liked the schedule aware feed most, and nobody joined a plan outside their days. Making a plan weekly and creating a plan both averaged 5, and the reasons were telling. Almost every problem came from the app guessing about the person. It showed campus days and a shared class nobody had entered, and a brand new account was already going to a plan. P2 summed it up: "I didn't know what it thought it knew about me." A second pattern was that people wanted to act on their own instead of waiting for the app. Every participant looked for a way to repeat a plan before our prompt appeared. Typed input caused most of the remaining errors. The class demo showed what the sessions could not: on a laptop the app still felt like a phone, and small cues about what is yours mattered more than we expected.

## Heuristic Feedback

At our in-class demo, the professor and other groups gave us fourteen points, plus a general comment that the app was not responsive across screen sizes. Most of the feedback fell under consistency and standards. On a laptop, onboarding and the screen after joining a plan both used a phone layout, which did not match what people expect on a laptop. Required fields had no asterisk, a convention people look for. Under aesthetic and minimalist design, the Create Plan dropdowns used plain browser styling that clashed with the app, and the phone layout left most of a laptop screen empty. Under visibility of system status, the Save changes button did not stand out, so people could miss unsaved edits. Plans you created looked the same as everyone else's, and after joining, your own name sat at the bottom of who's going instead of the top. Under match between system and real world, onboarding had no weekend days even though some students come in on Sunday, the list said "You" where people expected "Dinesh (You)", and Location was a dropdown, not how people describe a meeting spot. Under error prevention, placeholders were so dark they looked like real answers instead of examples. Under recognition rather than recall, people wanted a calendar view on Home to see their week at a glance. Under flexibility and efficiency of use, people wanted to pick several days at once when creating a plan, including a quick way to select all days.

## Planned Prototype Changes

From the test sessions, we planned to stop the app from guessing. A new step after sign up would ask for campus days, times and classes, new accounts would start with nothing joined, and Who can join would start at Anyone at NU. Because people looked for a repeat option themselves, a joined plan would offer Make it weekly on its own page. Because typed times lost AM or PM, start time would be picked from a list. From the demo, we planned a two panel layout for sign in, sign up and setup on laptops, and two columns for plan details, You're in and Profile, to fix the phone layout complaints. We planned Saturday and Sunday wherever days are picked, lighter example placeholders, and an asterisk on required fields. For Create Plan, we planned a styled time picker, a free text place field, and multi-day selection with Select all. To show what is yours, we planned "Dinesh (You)" listed first and a marker on plans you host. We also planned a stronger Save changes button and a week view on Home.

## Implemented Design Changes & Justification

After the test sessions, we added the "When are you on campus?" step, started new accounts with nothing joined, put Make it weekly on the plan page, and replaced typed times with a list, since each problem appeared in two or three sessions. After the demo, sign in, sign up and setup show a brand panel beside the form on laptops, because the phone layout there broke consistency. Plan details, You're in and Profile use two columns on laptops. Saturday and Sunday appear everywhere days are picked. Placeholders are lighter and start with "e.g.", so nobody mistakes them for answers. Required fields show a red asterisk; we skipped a note explaining it, since the asterisk is a known convention. Create Plan has a styled time picker grouped into Morning, Afternoon and Evening, a free text place field with tappable campus spots, and an Other activity. Picking several days, or Select all, posts one plan per day. To make ownership visible, you appear as "Dinesh (You)" at the top of who's going, and plans you host show a Your plan badge and a teal edge. Save changes is now a full primary button with an unsaved changes hint, and Home has a List and Week switch for people who wanted a calendar view. We did not build real calendar sync, notifications, the coffee or pizza incentive, or a backend, because each needs real accounts, a server or a sponsor.

## Conclusion & Prototype Link

Campus Connect started from six interviews about students who are on campus but cut off from its social life, and each round of testing pushed it toward the same lesson: ask people instead of guessing, and make what is theirs easy to see. The prototype now works on both phones and laptops and covers finding a plan, joining it, making it weekly and creating your own.

**Live prototype:** https://campus-connect-ux-trio.vercel.app

**Source code:** https://github.com/dineshbachchani1234/campus-connect

---

## Appendix: Feedback to change

| Finding                                            | Change                                                                    | Where to see it                         |
| -------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------- |
| App assumed campus days and classes (P1, P2, P3)   | "When are you on campus?" step; no classes by default                     | `/setup` right after sign up            |
| No way to make a plan weekly yourself (P1, P2, P3) | Make it weekly on a joined plan's page                                    | Plan details for a joined plan          |
| Typed start time lost AM or PM (P2, P3)            | Pick the time from a list, now grouped Morning, Afternoon, Evening        | `/create`, Start time                   |
| (1) Onboarding used a phone layout on a laptop     | Two panel layout: brand panel and form card                               | `/login`, `/signup`, `/setup` on laptop |
| (2) No Sunday in onboarding                        | Sat and Sun everywhere days are picked                                    | `/setup`, `/create`, `/profile`         |
| (3) Placeholders too dark                          | Lighter placeholders written as "e.g." examples                           | Every form                              |
| (4) Joined page used a phone layout on a laptop    | Two columns for Plan details, You're in, Profile                          | `/plans/<plan>/joined` on laptop        |
| (5) "You" instead of "Dinesh (You)"                | "Dinesh (You)" label                                                      | Plan details, Who's going               |
| (6) My name not at the top of who's going          | You are listed first, avatar filled teal                                  | Plan details, Who's going               |
| (7) Native browser dropdowns                       | Custom styled time picker                                                 | `/create`                               |
| (8) Save changes did not stand out                 | Full primary button with a check icon and an unsaved changes hint         | `/profile`                              |
| (9) Could not select all days                      | Select all and My campus days shortcuts                                   | `/create`, Day                          |
| (10) No asterisk on required fields                | Red asterisk with aria-required                                           | Every form                              |
| (11) Location was a dropdown                       | Free text place field with popular campus spot chips                      | `/create`, Place                        |
| (12) No marker on plans I created                  | Your plan badge, teal left edge, "You're hosting" on details              | `/home`, Plan details                   |
| (13) Wanted a calendar view on Home                | List and Week switch (seven columns on wide screens, day strip on phones) | `/home`                                 |
| (14) Wanted multi-day selection                    | One plan per selected day, button reads "Post N plans"                    | `/create`                               |
| App not responsive across screen sizes             | Content left aligned next to the sidebar, tighter margins                 | Every screen on laptop                  |
| In-class idea: coffee or pizza for a first meetup  | Not built: needs a sponsor and rules against misuse                       | Future work                             |
| Real calendar sync, notifications, shared data     | Not built: needs real accounts and a server                               | Future work                             |
