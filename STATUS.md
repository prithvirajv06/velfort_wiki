# What is done

For the business team: check here what can be tried and what is still to come. Each line is one requirement from the [specification](./SPEC.md), with the same ID. **Updated:** 31 December 2026.

| Status | Meaning |
| --- | --- |
| Not started | Nothing to check yet |
| Partly built | Some of it works. The note says what is missing |
| Waiting for review | Built and tested by the developers. The business has not checked it yet |
| Accepted | The business has checked it and agrees |

Nothing is accepted yet, and no school uses the product yet.

## Ready to check

These stories can be followed from start to end. The guides say which buttons to press.

| Story | How to follow it |
| --- | --- |
| [A school joins](./USER_JOURNEYS.md#_1-a-school-joins) | [Platform portal guide](./guides/PLATFORM_PORTAL.md), then "Set up a new school" in the [school portal guide](./guides/SCHOOL_PORTAL.md) |
| [Classes and children are added](./USER_JOURNEYS.md#_2-the-admin-sets-up-classes-and-bulk-imports-students) | [School portal guide](./guides/SCHOOL_PORTAL.md). Adding teachers from a file and ready-made subject lists are missing |
| [A guardian activates an account](./USER_JOURNEYS.md#_3-a-guardian-activates-an-account) | [Joining](./guides/JOINING.md), then the [parent app guide](./guides/PARENT_APP.md) |
| [A guardian loses access](./USER_JOURNEYS.md#_11-a-guardian-loses-access) | "Add guardians" in the [school portal guide](./guides/SCHOOL_PORTAL.md) |
| [Access with groups and policies, in a school](./USER_JOURNEYS.md#_16-managing-access-with-groups-and-policies) | "Groups, policies and the root user" in the [school portal guide](./guides/SCHOOL_PORTAL.md) |

Use made-up people only, never a real child, parent or member of staff.

## School setup and colours

| ID | What it means | Status | Note |
| --- | --- | --- | --- |
| TEN-1 | One school never sees another school's data | Waiting for review | |
| TEN-2 | Each school has its own settings | Partly built | The settings can be saved. Attendance, alert and quiet hours have no effect until those features exist |
| TEN-3 | Velfort support sees school data only for a limited time and with a reason | Not started | |
| TEN-4 | Activating a school records who approved it and when | Waiting for review | |
| BRD-1 | A school chooses its colour and logo | Waiting for review | |
| BRD-2 | Text stays readable in any chosen colour | Waiting for review | |
| BRD-3 | The school sees a preview before saving | Waiting for review | |

## Who may do what

| ID | What it means | Status | Note |
| --- | --- | --- | --- |
| IAM-1 | Access comes from a person's role and groups. Everything else is refused | Waiting for review | |
| IAM-2 | A policy is a named list of permissions | Waiting for review | |
| IAM-3 | A group gives its policies to several staff members | Waiting for review | |
| IAM-4 | A policy never opens another school, class or child | Waiting for review | |
| IAM-5 | Only the root user manages groups and policies | Waiting for review | |
| IAM-6 | Each school has exactly one root user, who can be replaced | Partly built | Handing over to another admin works. Replacement by Velfort is missing |
| IAM-7 | People with wide access need a passkey | Waiting for review | |
| IAM-8 | The page says how many people a change affects | Waiting for review | |
| IAM-9 | The root user sees why someone has access | Waiting for review | |
| IAM-10 | Velfort manages groups for its own staff | Not started | |

## Invitations

| ID | What it means | Status | Note |
| --- | --- | --- | --- |
| INV-1 | Invitations go by email, or by QR code without an address | Waiting for review | Tried with a test mailbox only, not with real email |
| INV-2 | The email holds no personal details | Waiting for review | |
| INV-3 | The person confirms the mobile number, and a code where needed | Waiting for review | |
| INV-4 | The school shows a QR code on its screen or sends it. Nothing is printed | Waiting for review | |
| INV-5 | Only the newest link works, once and for a limited time | Waiting for review | |
| INV-6 | The school sees the state of each invitation | Waiting for review | |
| INV-7 | Many invitations wait in a queue | Waiting for review | |

## Children and guardians

| ID | What it means | Status | Note |
| --- | --- | --- | --- |
| STU-1 | A child's record does not need a login | Waiting for review | |
| STU-2 | A child can have several guardians, and a guardian several children | Partly built | "Limited access" can be recorded. What it hides is still to be decided |
| STU-3 | Ending a guardian's access works at once | Waiting for review | |
| STU-4 | A child's class belongs to a school year, and history is kept | Partly built | Moving to another class works. Promotion to the next year comes with STU-8 |
| STU-5 | Medical details are stored separately | Not started | Release 1 stores no medical details |
| STU-6 | Import from a file shows what is wrong before anything is added | Waiting for review | |
| STU-7 | A child leaves the school on a date | Not started | |
| STU-8 | Moving everyone to the next school year | Not started | |
| STU-9 | Guardians change their contact details, and the school approves a new main number | Waiting for review | |
| STU-10 | Nothing is recorded about a child without consent | Waiting for review | |
| STU-11 | One account for all children, with a switch between them | Waiting for review | |

## The school day

| ID | What it means | Status | Note |
| --- | --- | --- | --- |
| ATT-1 | Present, absent, late, approved leave, not recorded | Not started | |
| ATT-2 | Only the class's teachers and allowed admins record attendance | Not started | |
| ATT-3 | Attendance locks, and corrections need approval | Not started | |
| ATT-4 | Parents never get a misleading alert | Not started | |
| ATT-5 | A class is saved completely or not at all | Not started | |
| LEV-1 | Guardians request leave, and the school decides | Not started | |
| DIA-1 | One diary for each class and day | Not started | |
| DIA-2 | Teachers write for the class, with templates | Not started | |
| DIA-3 | Draft, preview, publish, correct | Not started | |
| HWK-1 | Homework with a due date and attachments | Not started | |
| CAL-1 | Events, holidays and exams | Not started | |
| CAL-2 | Personal calendars never receive a child's details | Not started | |
| CAL-3 | Closing a branch or class at short notice | Not started | |

## Announcements and messages

| ID | What it means | Status | Note |
| --- | --- | --- | --- |
| ANN-1 | Choose who gets an announcement, and see how many | Not started | |
| ANN-2 | Categories, schedule, attachments | Not started | |
| ANN-3 | Record who received it, and follow up urgent ones | Not started | |
| ANN-4 | See who has read it, and remind the others | Not started | |
| NOT-1 | A notification is never lost | Not started | |
| NOT-2 | A notification never arrives twice | Not started | |
| NOT-3 | The text on a locked phone names no child | Not started | |
| NOT-4 | Teachers see whether their posts were delivered | Not started | |
| NOT-5 | Quiet hours | Not started | |
| MSG-1 | Parents write to teachers and the office | Not started | |
| MSG-2 | Message hours, reporting and blocking | Not started | |
| MSG-3 | Changed and deleted messages are recorded | Not started | |
| MTG-1 | Parents request a meeting | Not started | |

## Reports and development notes

| ID | What it means | Status | Note |
| --- | --- | --- | --- |
| REP-1 | The principal sees the day in one place | Not started | |
| DEV-1 | Notes describe a child and never rank | Not started | |
| DEV-2 | A teacher approves any text written with AI | Not started | Not part of release 1 |
| DEV-3 | Basic notes and achievements | Not started | |
| DEV-4 | A note is a draft until the teacher publishes it | Not started | |

## Subscription

| ID | What it means | Status | Note |
| --- | --- | --- | --- |
| BIL-1 | Plans and subscription states | Not started | |
| BIL-2 | A suspended school can still read, and nothing is deleted | Partly built | Suspending works. Export is missing |
| BIL-3 | School subscriptions stay apart from parent fees | Not started | |

## Public website

| ID | What it means | Status | Note |
| --- | --- | --- | --- |
| WEB-1 | One page explains the product | Waiting for review | The wording needs approval. The page is not online yet |
| WEB-2 | Visitors can try a sample school day | Waiting for review | |
| WEB-3 | Short, plain wording | Waiting for review | |
| WEB-4 | "Sign in" leads to the right portal | Waiting for review | |
| WEB-5 | No invented customers or numbers | Waiting for review | |
| WEB-6 | No cookies or tracking | Waiting for review | |
| WEB-7 | Screenshots of the real product | Not started | |
