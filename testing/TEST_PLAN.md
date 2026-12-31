# Test plan

For the QA tester. It says what to test, how to record it, and when testing is finished. **Updated:** 31 December 2026.

It covers everything that is built so far: the two portals, joining, the parent app and the landing page. Attendance, diary, homework, announcements, messages and the calendar are not built, so there is nothing to test yet. [What is done](../STATUS.md) shows the state of each requirement.

## Test suites

Do them in this order, because later suites use what earlier ones create.

| Suite | What it covers | Cases |
| --- | --- | --- |
| [1. Schools, sign-in and staff](./SETUP.md) | A school joins, people join, passwords and passkeys, school setup | SET |
| [2. Children and guardians](./CHILDREN.md) | Children, guardians, import, invitations, consent | CHD |
| [3. Parent app](./APP.md) | Consent, several children, contact details, lost access | APP |
| [4. Who may see and do what](./ACCESS.md) | Roles, groups, two schools kept apart, history | ACC |
| [5. Landing page and general checks](./GENERAL.md) | Landing page, keyboard, small screens, wording | GEN |

**Short check:** after a new version, do only the cases marked High. After a larger change, do everything.

## How to test

1. Ask the developer for the version, the address of each portal, the address of the test mailbox and the test app for your phone.
2. Download the [result sheet](https://prithvirajv06.github.io/velfort_wiki/test-cases.csv) and open it in Excel or Google Sheets. It lists every case. Keep one copy for each round.
3. Do each case and compare what you see with "You should see". In the suites, words in bold are exactly what the screen says.
4. Write the result: Passed, Failed, Blocked (something else must be fixed first) or Not run. Add your name, the date and the version.
5. For each failed case, write a bug report and put its number in the sheet.

## Rules for test data

- **Never use a real child, parent, member of staff or school.** Put "Test" in every name.
- Use made-up mobile numbers, for example 98765 and then five digits that you count up. Nothing is ever sent to a phone number.
- Use email addresses that end in `@example.test`. They cannot belong to anyone, and the test mailbox shows what was sent.
- Never write test passwords or codes in a bug report.

You need these people. Suites 1 and 2 create them.

| Person | Needed for |
| --- | --- |
| Platform owner | Suites 1 and 4. The developer creates the first one with you |
| School admin of school A, who is its root user | All suites |
| Second school admin of school A | Handing over the root user |
| Principal and teacher of school A | Suites 1 and 4 |
| School admin of school B | Keeping two schools apart |
| Guardian with two children, and a second guardian of one of them | Suites 2 and 3 |

Use a separate browser profile for each person who is signed in at the same time. On one computer, use "Copy link" instead of scanning a QR code, and open the link in the other profile.

## How important a failure is

| Level | Meaning | Example |
| --- | --- | --- |
| Critical | Someone sees or changes what they must not, or data is lost | A guardian sees another family's child |
| Major | A story cannot be finished | An invitation cannot be accepted |
| Minor | It works, but is wrong or confusing | A message does not say what to do |
| Cosmetic | Only the look is wrong | Text is cut off on a small screen |

Tell the developer about a critical failure at once, and stop using that part.

## Bug report

Write these points, without real people's details:

1. Case number, version, and browser or phone
2. What you did, step by step
3. What you expected and what you saw, with a screenshot
4. How important it is, and whether it happens every time

Send it to the developer directly. The issues page of the wiki is public, so never report bugs there.

## When testing is finished

- Every case has a result, and every High case passed.
- No critical or major bug is open. The owner has agreed to each open minor one.
- Fixed bugs were tested again, together with the High cases of their suite.
- Someone who is not a developer has brought one class on board, using only the guides.
- The browsers and phones below were used.

| Where | Use at least |
| --- | --- |
| Portals | Chrome or Edge on Windows, and Safari on a Mac |
| Landing page | The same, and one phone |
| App | One Android phone and one iPhone |

Then sign off in the result sheet: name, date, version, and the numbers of passed and failed cases. The owner decides which requirements become "Accepted".

This plan does not replace the security test by an outside company, load tests or the lawyer's review, which come later.
