# Product specification

**Product:** Velfort Campus Bridge. **Status:** draft for the owner's approval. **Date:** 28 December 2026.

## 1. Purpose

Schools buy a subscription. The product connects three outcomes:

1. **School operations:** classes, people, attendance, calendar and academic activity.
2. **Parent partnership:** parents see what happened, reply, and support learning at home.
3. **Child development:** a constructive record of observations, goals and achievements, year by year.

It must save teachers time. No workflow may require a long daily report for every child.

## 2. Roles

| Role | May do | Limits |
| --- | --- | --- |
| Platform owner | Create, activate and suspend schools; plans, billing, support; groups and policies for Velfort staff | No routine access to child content |
| School admin (the school owner is the first) | Set up the school, people, classes, access, calendar, reports | Own school; cannot grant more than they hold |
| School root user: one school admin in each school | Everything a school admin may do, plus the school's groups and policies | Own school; cannot join a group or use reserved permissions |
| Principal | Review completion, trends, concerns, approvals | Authorised scope |
| Teacher | Attendance, diary, homework, observations, messages | Assigned classes only |
| Parent or guardian | View updates, acknowledge, request leave, message | Children linked by the school, while the link is active |
| Student | Timetable, homework, resources | Optional; after release 1 |
| Support operator | Help with a ticket | Time-limited, justified and audited |

A person can hold several roles and belong to several groups. Each is scoped to a school and, where needed, a branch or class.

## 3. Release 1 scope

**School setup:** school profile, branches, academic years, terms, classes, sections, subjects; CSV and XLSX import with preview; invitations; roles.

**Parent app:** sign-in and recovery, child profiles with a switcher, home, diary, attendance, leave request, homework, announcements, calendar, messages, meeting requests, development notes and achievements, notification preferences.

**Teacher app:** assigned classes, bulk attendance, diary with templates, homework, class announcements, individual observations and achievements, messages, meeting requests, notification delivery status, and draft, preview, publish and correct.

**School portal:** people, classes, enrolments, attendance completion, announcements, calendar, users, groups and policies, basic reports, audit history.

**Platform portal:** schools, plans, capacity, subscription status, usage, basic billing records, support tickets, staff groups and policies, audit.

**Public website:** one landing page that explains the product and links to both portals.

**Not in release 1:** live GPS, AI assessments, any diagnosis, fee or ERP integration, library, career guidance, student chat, public profiles or feeds, advertising or behavioural profiling.

**Release 2:** assessments, marks, report cards, syllabus progress, development goals, portfolio, timetable, appointment booking, consent forms, event registration and RSVP, half-day leave, and photos of children.

**Release 3:** parent fee payment, self-service subscriptions, transport, translation, AI drafting with human approval, external integrations.

## 4. Requirements

IDs are stable. Use them in tests and pull requests.

### Tenant and school
- **TEN-1** A tenant is one school organisation with one or more branches. Its data is never visible to another tenant.
- **TEN-2** Settings include timezone, date format, attendance rules, absence-alert delay, quiet hours, notification rules and branding.
- **BRD-1** A school admin can pick any brand colour and upload a logo. They apply to that school's portal, parents and teachers. Sign-in screens and the platform portal stay in Velfort colours.
- **BRD-2** The system derives button text, tints and dark-mode shades from the chosen colour so text keeps 4.5:1 contrast. Attendance and error colours never change.
- **BRD-3** The admin sees a preview before saving and can return to the Velfort default. Changes are audited. In the parent app, the colour follows the selected child's school.
- **TEN-3** Support access is time-limited, has a recorded reason and is audited.
- **TEN-4** School activation records who approved it and when, after the privacy and consent review.

### Identity and access management
- **IAM-1** A person's access is the total of their fixed roles and their groups' policies. Anything not granted is denied. Fixed roles cannot be edited.
- **IAM-2** A policy is a named list of permissions from the fixed catalogue. It only allows. It cannot hold a reserved permission, or be given for a scope that one of its permissions does not support.
- **IAM-3** A group is a named set of staff with one or more policies. Each is given for the whole school, chosen branches or the members' assigned classes. Policies are never given directly to a person, and a guardian without a staff record cannot join.
- **IAM-4** A policy never bypasses the school, assigned-class or linked-child check, or the rule that nobody approves their own request.
- **IAM-5** Only the root user manages a school's groups and policies, and cannot delegate this. The root user cannot join a group. Nobody can change their own access.
- **IAM-6** Each active school has exactly one root user, who is also a school admin. They cannot be suspended or removed, only replaced: by a transfer that another school admin accepts, or by the platform owner after an identity check outside the product.
- **IAM-7** A passkey is required for the root user and for anyone whose group gives school-wide or branch-wide access.
- **IAM-8** A change shows how many people it affects before saving, applies on their next request and is audited. A policy or group in use cannot be deleted.
- **IAM-9** The root user can see each person's permissions, their scope, and the role or group that gives them.
- **IAM-10** The platform owner manages groups and policies for Velfort staff, with platform permissions only. They can withdraw a permission from custom policies in all schools, but cannot open or edit a school's groups and policies.

### Invitations
- **INV-1** Invitations go by email when the school holds an address. Without one, the screen offers a QR code.
- **INV-2** The email holds the school's name, the link and generic text. It never holds a person's or child's name, class, mobile number or code, and it has no open or click tracking.
- **INV-3** The person enters the full mobile number the school holds. School admins, principals and platform staff also enter a code given separately, and so does everyone whose QR code was sent digitally. Wrong tries are limited and lock the invitation. The reply never says which part was wrong.
- **INV-4** Whoever may invite can open a QR code at any time, for one person at a time. The person scans it from the school's screen after an identity check, or the school sends it digitally with its link. When a code is needed, it is given by phone or in person, never in the same message. Nothing is printed.
- **INV-5** Only the newest link works. A resend or a new QR code ends the earlier one, and the screen says so first. A link is single-use and lasts 72 hours from sending by email, or 15 minutes for a QR code. Someone who enters the right details in time gets 15 minutes to finish. Opening it does not use it up, because mail scanners open links.
- **INV-6** The inviter sees the state: waiting, sent, failed, activated, expired or locked. "Sent" means the provider accepted it. Resends are limited. Changing the person's email, mobile number or role ends the open invitation.
- **INV-7** Bulk invitations wait in a queue and respect the provider's daily limit.

### Students and guardians
- **STU-1** A student record is separate from any student login.
- **STU-2** Students and guardians are many-to-many. Each link holds relationship, authority, status, contact preference and access scope, including custody restrictions.
- **STU-3** Revoking a link ends access on the next request, even in an open session. Nothing may delay it. If no guardian remains, the admin is warned afterwards.
- **STU-4** Enrolment belongs to an academic year and date range. Promotion adds a record and keeps history.
- **STU-5** Medical and safeguarding data has its own storage and permission, and is left out of ordinary exports. Release 1 stores no such data.
- **STU-6** Imports show invalid rows with the reason, reject duplicate admission numbers in a school, and never link across tenants. They suggest one guardian for siblings who share a number, and accept numbers with a country code.
- **STU-7** A withdrawal has an effective date. Nothing new is recorded after it, and guardians keep read-only access or lose it, as the school decides.
- **STU-8** Year rollover previews promotions and assignments, allows exceptions and keeps past years unchanged.
- **STU-9** Guardians can update an alternate phone, email and address. A change to the main number held by the school needs admin approval. A school can never change the sign-in number of a person's account.
- **STU-10** A child without the required consent stays inactive: nothing is recorded or posted, and a linked guardian sees only the consent request.
- **STU-11** A guardian uses one account for all their linked children, including siblings in the same school. With more than one, the app shows a profile for each (name, class and section, school) to choose from after sign-in and when the app is opened again; with one, it opens directly. The guardian can switch at any time without signing in again. Every screen about a child names that child, and one child's details never appear under another's name. Each child's link, consent and access limits apply separately.

### Attendance
- **ATT-1** States: present, absent, late, approved leave, not recorded. Labels are configurable; the internal states are not.
- **ATT-2** Only teachers assigned to the class, or authorised admins, may record or correct.
- **ATT-3** Records lock after a configured cutoff. After that, a teacher sends a correction request, and a school admin or principal decides it. Nobody approves their own request. A correction keeps old value, new value, person, time and reason.
- **ATT-4** Drafts never notify parents, and corrections never send misleading alerts. Absence alerts wait for a short delay (5 minutes by default) and use the state at that moment.
- **ATT-5** Bulk saves are all-or-nothing. Reports respect enrolment dates and holidays.
- **LEV-1** A guardian can request leave for a linked child. A teacher assigned to the child's class, a school admin or a principal decides. Nobody decides leave for their own child. Leave covers whole days, with a general reason that never asks about health. A guardian can cancel it before it starts.

### Diary and homework
- **DIA-1** One published diary per section and date. Later changes are revisions with history.
- **DIA-2** Teachers work at class level with templates; individual notes are optional.
- **DIA-3** Draft, preview the audience, publish, correct. Publication records author, time and audience.
- **HWK-1** Homework has class, subject, title, instructions, assigned and due dates, attachments and status. Due dates follow the school's timezone. Photos show worksheets or the blackboard, not children.

### Announcements and notifications
- **ANN-1** Target a school, branch, class, section, role or selected people, and show the recipient count before publishing.
- **ANN-2** Categories: general, academic, examination, event, holiday, fee, transport, emergency. Support schedule, expiry, attachments and acknowledgement.
- **ANN-3** Record the actual recipients at publication. Critical alerts escalate when not acknowledged.
- **ANN-4** The author sees read and acknowledged counts and can remind only those who have not read it. A correction is marked as such, and a recall is audited.
- **NOT-1** The change and its outbox event are saved in one transaction. A worker finds recipients, creates in-app records, then sends through FCM.
- **NOT-2** Retries are bounded, never create duplicates and end in a dead-letter state. Invalid device tokens are removed.
- **NOT-3** Push text is generic. Details need sign-in and a fresh access check.
- **NOT-4** A teacher can see the delivery status of notifications for their own posts, within their assigned classes.
- **NOT-5** Routine pushes wait during the school's quiet hours. Only emergency announcements ignore them.

### Messaging
- **MSG-1** Conversations need an authorised student or class relationship. A guardian can also write to the school office, which admins and principals answer. Teachers cannot search for arbitrary parents.
- **MSG-2** Schools set communication hours and retention. Reporting, blocking and escalation are available.
- **MSG-3** Edits and deletions are audited.
- **MTG-1** A guardian can request a meeting with a teacher of their linked child, and the teacher can reply. Either side can reschedule or cancel. The teacher can mark it completed with a short follow-up for the guardian. Release 1 has no slot booking.

### Calendar
- **CAL-1** Events have audience, start, end, timezone, venue, description, attachments and reminders. Holidays, exams, meetings and closures are supported.
- **CAL-2** Adding an event to a personal calendar never exports child data.
- **CAL-3** An admin can close a branch or class at short notice. No attendance is taken for a closed day, and reports do not count it.

### Reports
- **REP-1** A principal or school admin sees attendance completion, totals, emergency acknowledgements and overdue requests, by branch if needed, and can remind teachers whose attendance is missing.

### Development records
- **DEV-1** Observations describe; they never rank or diagnose. Parent comments stay separate from teacher observations.
- **DEV-2** A teacher approves any AI-assisted text before it becomes a record.
- **DEV-3** Release 1 covers basic development notes and achievements. Goals and portfolio come later.
- **DEV-4** A note starts as a draft that only its author sees. Guardians see it after the teacher publishes it.

### Subscription
- **BIL-1** Plans set price, period, capacity, storage and features. States: trial, active, past_due, suspended, cancelled, expired. `past_due` is a grace period with a notice that only admins see.
- **BIL-2** Suspension stops new content but never destroys data. Read-only access and export follow the contract.
- **BIL-3** School subscriptions stay separate from any parent fee collection.

### Public website
- **WEB-1** One public page explains the product to school owners and principals. In order: what it is, try it, features, how a school starts, how data is protected, common questions, contact.
- **WEB-2** The main part is interactive. The visitor switches between parent, teacher and school views and taps through a sample school day, such as a teacher marking attendance and the parent seeing it. All of it is made-up data inside the page.
- **WEB-3** Wording is short and plain: one idea per section, a heading and at most two short sentences, and no technical terms. Details open on tap.
- **WEB-4** A "Sign in" menu leads to the school portal and the platform portal, labelled for schools and for Velfort staff. Parents and teachers are told to use the mobile app. The links give no access; each portal still checks sign-in.
- **WEB-5** No testimonials, client names or logos, usage numbers, ratings or awards until they are real and the owner approves them. A feature that does not work yet is marked "Coming soon".
- **WEB-6** The page sets no cookies, has no advertising or tracking, does not call the API and is not on the API's list of allowed addresses.
- **WEB-7** Screenshots show the real, working product, never a mock-up presented as real. They use made-up data only, with no real child, parent, staff member or school, and are replaced when the screens change.

## 5. Quality requirements

- **Phone storage:** only unsent drafts, attendance waiting to be sent, and recently viewed homework and calendar. Encrypted, removed at sign-out, and gone after 24 hours.
- **Files:** private storage, type and malware checks, size limits, short-lived signed links.
- **Accessibility:** text contrast of at least 4.5:1, keyboard use on web, 48 dp touch targets on mobile.
- **Language:** English only.
