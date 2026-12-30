# 1. Inception: what are we building, and why?

## Intent
Make 10 minutes of math practice feel like a game for an 8-year-old.

## Requirements
| ID | Requirement | Automated test |
| --- | --- | --- |
| R1 | The child can pick a topic and answer its questions | Yes, except Prime or composite |
| R2 | A round has 10 questions, one at a time | Yes |
| R3 | A wrong answer shows a kind hint and allows one more try | Yes |
| R4 | Blank or non-number answers do not break the page or use up a try | Yes |
| R5 | First Star is earned by the first correct answer | Yes |
| R6 | Hot Streak is earned by 5 correct in a row | Yes |
| R7 | Perfect Round is earned by 10 out of 10 | Yes |
| R8 | Badges are still there after a refresh | Yes |
| R9 | Take a break after 1.5 minutes and lock the app for use | Yes |
| R10 | Add a timer at the right top corner of the page | Yes |

## Not in version 1
Logins, ads, or collecting any personal information.

## Questions the AI asked
| Question | Decision | Decided by | Date |
| --- | --- | --- | --- |
| Does a second-try answer count toward Hot Streak and Perfect Round? | No (the AI's assumption, needs approval) | | |
| Does a streak carry over into the next round? | Yes (the AI's assumption, needs approval) | | |
| How hard is "3 digit multiplication"? | 3-digit × 1-digit (the AI's assumption, needs approval) | | |

## Approval gate
- [AK] I have read the requirements and answered the questions above.

Approved by:AK
Date:12/29/2026
