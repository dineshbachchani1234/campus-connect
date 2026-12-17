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

Our high fidelity testing had two parts. First, we ran three moderated sessions on the live prototype with simulated participants, as the assignment allowed, each playing a student who is on campus only on Tuesdays and Wednesdays. Second, on December 8, the three members of Team 13 tested the app while we facilitated. They signed up, set their campus days, browsed and joined a plan, created a plan and explored weekly groups. In both rounds everyone finished every task, and the schedule aware feed was the part people liked most. In our sessions, finding and joining a plan averaged 6 out of 7 for ease, and two of three took the best path of two taps.

The problems clustered in three places. First, the app guessed about people. It showed campus days and a shared class nobody had entered, and P2 said, "I didn't know what it thought it knew about me." Second, people could not see what was theirs. Team 13 had to hunt for their own name in the attendee list and could not tell which plans they had created. Third, the app did not feel at home on a laptop. It opened in a narrow phone column, went back to the phone layout after joining, and some buttons looked misaligned. Smaller issues pointed the same way: placeholders looked like typed answers, required fields were not marked, Create Plan only offered profile days while Home showed every day, and people wanted weekends and several days at once.

## Heuristic Feedback

Team 13's session and our class demo with the professor raised overlapping issues, which we grouped by Nielsen's heuristics. Under consistency and standards, the app showed a phone layout on laptops, both before and after joining a plan. Required fields had no asterisk, a select field looked like a text field, and dropdowns used the browser's default style. Day rules also differed: Home shows every day, but Create Plan hid other days behind a "Show other days" link that testers found misleading. Under visibility of system status, nobody could tell which plans they had created, their own name was buried in join order, and Save changes did not stand out. Under match between system and the real world, onboarding had no weekend days, people expected "Dinesh (You)" instead of "You", the fixed activity list left no room for other kinds of plans, and the morning and afternoon ranges were unclear. Under error prevention, dark placeholders looked like values someone had already typed. Under recognition rather than recall, people wanted a calendar view of the week on Home and the newest plans on top. Under flexibility and efficiency of use, they wanted to pick several days, or all days, in one go. The two groups disagreed on location: one tester asked for a dropdown of campus spots, while the professor said location should not be a dropdown. Finally, a plan made on one account did not appear on another, because the prototype has no backend.

## Planned Prototype Changes

From our own sessions, we planned to stop guessing: a "When are you on campus?" step after sign up, new accounts with nothing joined, Make it weekly on a joined plan, and start times picked from a list. From Team 13 and the class demo, we planned a responsive layout, with a two panel sign in and setup and two columns for plan details, You're in and Profile on laptops. We planned Saturday and Sunday wherever days are picked, lighter "e.g." placeholders, red asterisks on required fields and a styled time picker. For Create Plan, we planned to show all seven days with campus days marked, as a tester suggested, plus multi-day selection with Select all and a way to post plans outside our five categories. To settle the location disagreement, we planned a free text field with popular campus spots to tap. For ownership, we planned "Dinesh (You)" at the top of who's going and a badge on plans you host. We also planned a stronger Save changes button and a week view on Home.

## Implemented Design Changes & Justification

We built every planned change between December 6 and 16. The setup step, empty new accounts, Make it weekly on the plan page and the time list shipped first, since each problem appeared in two or three of our sessions. Because both groups saw the phone layout as broken on a laptop, sign in, sign up and setup now show a brand panel beside the form, plan details, You're in and Profile use two columns, and content starts next to the sidebar instead of floating in a narrow column. Saturday and Sunday appear everywhere. Placeholders are lighter and start with "e.g.", and required fields show a red asterisk, which removes two causes of form confusion testers named. Create Plan lists all seven days with a dot on your campus days, so Home and Create follow one rule, and you can pick several days or Select all to post one plan per day. Location is a free text field with popular spots above it, which gives the speed of a list without forcing a dropdown. An Other activity covers plans outside the five categories. You appear as "Dinesh (You)" at the top of who's going, and your plans show a Your plan badge and a teal edge. Save changes is a full primary button, and Home has a List and Week switch. We did not build a My plans filter, newest first sorting or shared data across accounts, because the badge covers the first and the rest need a backend.

## Conclusion & Prototype Link

Campus Connect started from six interviews about students who are on campus but cut off from its social life, and each round of testing pushed it toward the same lesson: ask people instead of guessing, and make what is theirs easy to see. The prototype now works on both phones and laptops and covers finding a plan, joining it, making it weekly and creating your own. If we started again, we would test with real commuter students at every stage, build shared data earlier so testers see a busy feed, and test weekly groups after a real meetup instead of a simulated one.

**Live prototype:** https://campus-connect-ux-trio.vercel.app

**Source code:** https://github.com/dineshbachchani1234/campus-connect

---

## Appendix: Feedback to change

| Finding                                                       | Change                                                                    | Where to see it                         |
| ------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------- |
| App assumed campus days and classes (P1, P2, P3)              | "When are you on campus?" step; no classes by default                     | `/setup` right after sign up            |
| No way to make a plan weekly yourself (P1, P2, P3)            | Make it weekly on a joined plan's page                                    | Plan details for a joined plan          |
| Typed start time lost AM or PM (P2, P3)                       | Pick the time from a list, now grouped Morning, Afternoon, Evening        | `/create`, Start time                   |
| Fixed activity list (Team 13)                                 | Other activity                                                            | `/create`, Activity                     |
| (1) Onboarding used a phone layout on a laptop                | Two panel layout: brand panel and form card                               | `/login`, `/signup`, `/setup` on laptop |
| (2) No Sunday in onboarding                                   | Sat and Sun everywhere days are picked                                    | `/setup`, `/create`, `/profile`         |
| (3) Placeholders too dark                                     | Lighter placeholders written as "e.g." examples                           | Every form                              |
| (4) Joined page used a phone layout on a laptop               | Two columns for Plan details, You're in, Profile                          | `/plans/<plan>/joined` on laptop        |
| (5) "You" instead of "Dinesh (You)"                           | "Dinesh (You)" label                                                      | Plan details, Who's going               |
| (6) My name not at the top of who's going                     | You are listed first, avatar filled teal                                  | Plan details, Who's going               |
| (7) Native browser dropdowns                                  | Custom styled time picker                                                 | `/create`                               |
| (8) Save changes did not stand out                            | Full primary button with a check icon and an unsaved changes hint         | `/profile`                              |
| (9) Could not select all days                                 | Select all and My campus days shortcuts                                   | `/create`, Day                          |
| (10) No asterisk on required fields                           | Red asterisk with aria-required                                           | Every form                              |
| (11) Location was a dropdown                                  | Free text place field with popular campus spot chips                      | `/create`, Place                        |
| (12) No marker on plans I created                             | Your plan badge, teal left edge, "You're hosting" on details              | `/home`, Plan details                   |
| (13) Wanted a calendar view on Home                           | List and Week switch (seven columns on wide screens, day strip on phones) | `/home`                                 |
| Create Plan hid other days behind "Show other days" (Team 13) | All seven days shown, campus days marked with a dot                       | `/create`, Days                         |
| (14) Wanted multi-day selection                               | One plan per selected day, button reads "Post N plans"                    | `/create`                               |
| App not responsive across screen sizes                        | Content left aligned next to the sidebar, tighter margins                 | Every screen on laptop                  |
| In-class idea: coffee or pizza for a first meetup             | Not built: needs a sponsor and rules against misuse                       | Future work                             |
| Real calendar sync, notifications, shared data                | Not built: needs real accounts and a server                               | Future work                             |
