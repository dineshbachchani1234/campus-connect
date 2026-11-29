# Design evolution log

This log feeds the "Design evolution based on feedback" section of the T4 report (16 points). Add an entry whenever a change comes from feedback: in-class low fidelity testing, our own high fidelity test sessions, or professor and TA comments.

For each entry, save a before image (photo of the paper screen or a screenshot of the earlier web version) and an after screenshot in `docs/screenshots/before-after/`, named `<number>-before.png` and `<number>-after.png`.

## From in-class low fidelity testing

| #   | Feedback                                        | Paper screen (before)          | Web change (after)                                                             | Issue / PR         | Screenshots                                                                                                                                                                       |
| --- | ----------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------ | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Plans do not stand out from plain text          | Home feed, sheet 2             | Card styling, hover, focus, chevron, whole card tappable, "You're going" badge |                    |                                                                                                                                                                                   |
| 2   | No text entry affordance                        | Sign up, Log in, Create a plan | Real labeled inputs, focus ring, inline errors                                 | #6 / #29           | `feedback-2-before-signup.png`, `feedback-2-after-signup-error.png`, `feedback-2-after-signup-valid.png`, `feedback-2-after-login-error.png`                                      |
| 3   | No already enrolled state                       | Plan details, sheet 2          | "You're already in" state, no second join                                      |                    |                                                                                                                                                                                   |
| 4   | Missing feedback and popups                     | Several                        | Toasts and confirmations on key actions                                        | #8 / #27, #9 / #28 | `feedback-4-after-make-weekly-prompt.png`, `feedback-4-after-make-weekly-toast.png`, `feedback-4-after-my-groups-just-added.png`, `feedback-4-after-my-groups-reminder-toast.png` |
| 5   | Create a plan not discoverable                  | Home feed, sheet 2             | Prominent Create button at top of feed and in empty state                      | #9 / #28           | `feedback-5-after-my-groups-create.png`                                                                                                                                           |
| 6   | Add to calendar and Message the group too close | You're in, sheet 2             | Separated, distinct emphasis, icons and labels                                 |                    |                                                                                                                                                                                   |
| 7   | Small incentive to attend (idea)                | n/a                            | Future work                                                                    |                    |                                                                                                                                                                                   |

## From high fidelity testing

Add rows here after each session (P1 to P5).

| #   | Participant | What happened | Change | Issue / PR |
| --- | ----------- | ------------- | ------ | ---------- |
