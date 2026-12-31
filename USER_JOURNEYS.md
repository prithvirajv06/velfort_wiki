# User journeys

**Language scope:** English only (`en`; Unicode-safe inputs for names and addresses in any Indian script; no language switcher in Release 1).  

Each journey lists the normal path, what happens when it goes wrong.

---

## 1. A school joins

1. The school owner sends the school's details (legal name, trust/group name if multi-branch, state, city, board affiliation, approximate student strength, GSTIN if applicable, and primary contact) to the Velfort Campus Bridge team, outside the product.
2. The platform owner creates the school and its plan. Its status is pending.
3. The privacy, DPA, and consent review is completed. The platform owner activates the school, and the approval is recorded.
4. The platform owner invites the school owner as the first school admin and root user. The link goes by email; the code is given by phone or in person.
5. The admin accepts, sets a strong password, registers a passkey and saves the recovery codes. The passkey is required for school admins, principals, platform staff, and members of groups with school-wide or branch-wide access.
6. The admin configures the timezone (`Asia/Kolkata`), state/region, academic-year cycle (e.g., April–March or June–May), attendance cutoff, absence-alert grace window (default 5 minutes), messaging/quiet hours, logo, and colour.
7. A launch readiness checklist shows remaining setup steps before going live.

**When it goes wrong**
- Review not finished: activation is refused, with the missing step named.
- Invitation expired: the platform owner issues a new one; the old one stops working.
- Multi-branch trust: branches are created before bulk import so staff and students stay cleanly scoped.

## 2. The admin sets up classes and bulk imports students

1. Creates the academic year, branch, class, section, and subjects (with starter templates for CBSE, ICSE/ISC, State Board, IB/IGCSE, and preschools).
2. Adds teachers (individually or by CSV), assigns class teacher vs. subject teacher permissions per section, and invites them.
3. Uploads the validated student and guardian CSV/Excel file (supporting Unicode names) and sees a dry-run preview of valid rows, warnings (e.g., shared sibling mobile numbers), and invalid rows.
4. Fixes rejected rows or confirms the valid rows atomically.
5. Imported children start in `pending consent` status and stay inactive. Nothing can be recorded or posted about them. A linked guardian sees only the consent request.
6. Admin records verified offline/paper consent (with date and reference) **or** sends guardians their invitations by email. The list shows who has no email address, and the admin can open a QR code for each of them on the screen, or send it digitally.
7. Runs a 2-week pilot with 1–2 sections (or a PTM help-desk day), tracks guardian activation %, and publishes the cutover notice replacing duplicate WhatsApp class-group broadcasts.

**When it goes wrong**
- Duplicate admission number, invalid date, or invalid mobile number (10-digit Indian numbers and numbers with a country code are accepted): the row is rejected with the reason, and no child is half-created.
- Siblings share a guardian mobile number: the preview suggests linking them under one guardian profile instead of creating duplicate logins.
- Consent missing: the child stays in `pending consent`; teachers see only a pending count, not restricted records.

## 3. A guardian activates an account

1. Gets an email with the school's name and a link. Without an email address, or on request, scans a QR code from the school's screen after an identity check, or receives it digitally from the school (never in a group chat). A QR code works for 15 minutes.
2. Opens the mobile-first link and enters the mobile number the school holds. If the QR code was sent digitally, also enters the code the school gives by phone or in person.
3. Sets a password and reads the plain-English privacy notice.
4. Gives or declines each consent (core school communication consent, and any optional ones the school uses). Declining an optional one does not block the rest.
5. Sees a profile for each child the school linked, and no others. Brothers and sisters in the same school appear under this one account.

**When it goes wrong**
- No email arrives: the parent checks the spam folder, then asks the school, which corrects the address, sends again or opens a QR code. The earlier link stops working.
- The email went to a wrong address: the school corrects it, which ends the open invitation. If the account was already activated, the school revokes the link to the child at once.
- The email could not be sent: the admin sees "failed" and can send again or open a QR code.
- Many invitations at once: they wait in a queue and may take more than a day. The 72 hours start when each one is sent.
- Wrong code or mobile number several times: the invitation locks, and the school issues a new one.
- Already has an account through the same or another school: signs in, and the new school/child link is added while keeping each school's data and colour separate.
- A brother or sister joins later: the school links the new child to the same guardian record. The new profile appears in the app without a second account.
- Mother, father, or local guardian (e.g., grandparent/hostel guardian) needs access: each gets a separate invitation and personal login — no shared passwords.
- Shared family smartphone: supports clean account switching without caching another family's school data.
- QR code ran out of time: the school opens a new one, which ends the old one.
- Changed SIM: the school admin updates the number in the school's own record (audited) and sends a new invitation or opens a new QR code, which ends the old one. This never changes the sign-in number of an existing account. Only its owner can do that, after signing in or through recovery.
- No child appears: the screen says to contact the school. It never offers a child search.

## 4. A teacher's day

1. Opens the mobile app (tuned for entry-level Android phones and patchy campus networks) and sees assigned classes, pending attendance status, and today's events.
2. Marks attendance in under 60 seconds. Everyone starts as `present` (approved leaves from section 7 appear as `approved leave`); the teacher records exceptions (`absent`, `late`) and submits.
3. A short grace window (default 5 minutes) lets the teacher fix an accidental tap before same-morning absence alerts fire to parents.
4. Writes the class diary from a template (or reuses yesterday's), optionally attaches a compressed photo of a worksheet or blackboard (no photos of children in Release 1), previews the audience count, and publishes.
5. Adds homework with a due date and optional compressed blackboard/worksheet photo.
6. Optionally writes a child development note or achievement, keeps it as a draft, and publishes it when ready.
7. Checks aggregate delivery/read status for their own posts and replies to 1-on-1 parent messages without exposing their personal phone number.

**When it goes wrong**
- Weak or lost classroom signal: drafts and pending attendance submissions are saved on the device with a `pending sync` badge and one-tap retry. They are encrypted, removed at sign-out and expire after 24 hours, with a warning before unsent work is lost. An idempotency key ensures a retry never creates a second submission or alert.
- Attendance already locked: the teacher sends a correction request with a reason, and a school admin or principal approves it.
- Someone else saved first: the teacher sees that the record changed and reloads it before overwriting.
- Class assignment ended: the class disappears on the next request.

## 5. A parent's day

1. A generic, privacy-safe push says there is a school update (no child name, grade, absence reason, or message text on the lock screen).
2. The parent signs in (with last-viewed homework and calendar kept encrypted on the phone for up to 24 hours, for slow 3G/4G networks).
3. With more than one child, a **Choose a child** screen shows a profile card for each: name, class and section, and school. There are no photos in Release 1. The parent taps one. With a single child, the app skips this screen.
4. Sees that child's **Today** summary card. The child's name and class stay at the top of every screen about the child, with a 1-tap switcher to the other children.
5. Reads that child's attendance, diary, homework, announcements, and published development notes.
6. Acknowledges an announcement when asked. One sent to both children's classes arrives once and is acknowledged once.
7. Sends a private 1-on-1 message to the class teacher or office within the school's messaging hours (no "Reply All" parent group chaos or exposed phone numbers).

**When it goes wrong**
- Attendance is corrected after an alert: the parent sees the corrected state with a calm clarification notice, never a misleading duplicate alert.
- Outside messaging hours: the screen says when messages can be sent and lets the parent keep a draft.
- Switching child on a slow network: the first child's details leave the screen at once, and a loading state shows until the second child's arrive. One child's details never appear under the other's name.
- A message or request is half written when the parent switches: it stays a draft for the child it was started for, and never moves to the other child.
- A push is opened while the other child is selected: the app checks access, then opens the update under the child it belongs to.
- One child is waiting for consent: that profile shows only the consent request. The other child's profile works as usual.
- The guardian may see less about one child, for example under a custody restriction: the limit applies to that child only.
- Children in two schools: each school's data, announcements, and colour stay separate.
- Notification fatigue: routine homework/diary pushes respect quiet hours.

## 6. Announcements and circulars

1. An admin or principal, or a teacher for their own classes, creates a circular (`general`, `academic`, `examination`, `event`, `holiday`, `fee`, `transport`, `emergency`) with optional PDF/image attachment.
2. Selects the exact audience (whole school, branch, class, section, or specific students) and previews the recipient count.
3. Chooses simple read tracking or explicit acknowledgement (with optional deadline), and publishes now or schedules for later in the school's timezone.
4. Views real-time read/acknowledged vs. unread counts and sends a **Resend to unread only** reminder when needed.

**When it goes wrong**
- Mistake found after publishing: author edits with a visible correction note (`updated` timestamp) or recalls/unpublishes the circular (audit-logged).
- Only `emergency` circulars bypass routine quiet hours (still using generic push text).

## 7. Leave request

1. The guardian starts from the selected child's profile and picks one or more whole days and a generic reason category (`personal`, `family event`, `travel`, `other`). Half-day leave comes later. The form names the child before it is sent. Leave for two children is two requests, because different teachers may decide them.
2. A teacher of that class, a school admin, or a principal approves or declines with an optional brief reply.
3. The guardian is notified. Approved days pre-populate that day's attendance sheet as `approved leave`, preventing false absence alerts.

**When it goes wrong**
- Two people decide at once: the first decision stands, and the second person sees it.
- The teacher is the child's own guardian: someone else must decide.
- The form asks guardians not to include medical reports or diagnoses, because Release 1 does not store medical data.
- Guardian needs to cancel: allowed while `pending` or before the approved start date; the day reverts to normal attendance marking.

## 8. Calendar, regional holidays, and rapid closures

1. The school admin publishes national/state-specific holidays, exam schedules, school events, and scheduled PTM dates scoped to the school, branch, or specific classes.
2. Teachers and parents see upcoming events filtered to their classes/children with optional reminders. RSVP comes with event registration in Release 2.
3. For unplanned pan-India closures (monsoon, cyclone, heatwave, cold wave, AQI/pollution restriction, or local shutdown), the admin marks the affected branch/grades closed and posts a paired `emergency` circular. The calendar shows the day as closed, no attendance is taken, and reports do not count it.

## 9. Meeting request

1. From the selected child's profile, the guardian picks a teacher of that child's class, a topic category, a brief note, and preferred times.
2. The teacher accepts with a time and mode (in-person / phone), suggests another time, or declines with a brief reason.
3. Either side can reschedule or cancel before the meeting with a reason.
4. After the meeting, the teacher marks it `completed` and can add a short follow-up summary / action item visible to the guardian. There is no automated slot booking or live video in Release 1.

**When it goes wrong**
- Teacher reassigned or leaves: pending requests are flagged to the school admin for reassignment or clean cancellation.

## 10. Principal and leadership daily pulse

1. The principal or school owner opens a single-screen summary showing attendance completion by section (submitted vs. pending past cutoff), school-wide attendance totals, emergency circular acknowledgement rates, and overdue leave/meeting requests.
2. Nudges teachers with pending registers or sends a leadership circular.
3. A trust that runs its branches under one school account can filter by branch or see combined counts. Separately registered schools are separate accounts and have no combined view.

## 11. A guardian loses access

1. The admin revokes the link and records the reason.
2. On the next request, even in an open session, the child is gone from the app.
3. No new push is sent for that child. Links to files stop within 5 minutes.
4. Another child of the same guardian stays visible. If the removed child was selected, the app returns to the remaining profiles.

**When it goes wrong**
- An old notification or deep link is opened: the result is "not found", with no hint that the child exists.
- Revoking the link would leave an active minor with zero linked guardians: the link still ends at once. The admin then gets a warning to add another guardian or move the student to `pending consent`.

## 12. Parent contact updates and privacy rights

1. Guardians update permitted contact details (alternate phone, email, address). Changes to the primary mobile number held by the school create an admin verification request before taking effect.
2. Guardians view and withdraw optional consents at any time; withdrawing core consent warns clearly about impact and alerts the school admin.
3. Guardians submit access, correction, deletion, or grievance requests under the DPDP Act 2023 / DPDP Rules 2025 (once commenced), receiving a tracking ID. The school (Data Fiduciary) processes and logs resolution.

**When it goes wrong**
- Deletion request conflicts with statutory school record retention: the system clearly states that the request is forwarded to the school and logged without bypassing lawful retention rules.

## 13. Academic year rollover and student withdrawal

1. At year end (March/April or May/June depending on the school's cycle), the admin creates the next academic year, previews class promotions and teacher assignments, adjusts exceptions (retained/graduated), and executes rollover without losing historical records.
2. For a student leaving on TC/withdrawal, the admin sets `withdrawn` with an effective date; future attendance/diary/homework stops immediately, while historical guardian access follows school policy (time-limited read-only or revoked).

**When it goes wrong**
- Rollover mistake: historical academic-year snapshots stay immutable; fixes are made via audited enrolment edits rather than destructive deletes.

## 14. Support access

1. The admin raises a ticket.
2. The support operator asks for access, giving a reason, the areas needed (always read-only; never messages or development notes), and an end time (max 24 hours).
3. The admin approves or refuses.
4. The operator can view only the approved areas. Every view is logged and visible to the admin.
5. Access ends by itself, or earlier if the admin revokes it.

**When it goes wrong**
- No approval: the operator can answer the ticket but sees no school data.
- There is no emergency bypass. During an incident, the platform owner works without opening school data or asks the school for access.

## 15. A subscription ends

1. Renewal reminders appear ahead of due date, ready for GST-compliant invoicing (intra-state CGST+SGST and inter-state IGST).
2. If payment is delayed, the school enters the `past_due` state, a configurable grace period, with an admin-only banner so classes and parents are not cut off mid-term.
3. If still unpaid (or manually suspended), the platform owner suspends the school: new content stops, while reading and export follow the contract.
4. Nothing is deleted because of a suspension. Permanent exit provides a portable CSV export bundle before any contracted purge.

## 16. Managing access with groups and policies

**In a school**

1. The root user opens users, groups and policies in the school portal.
2. Creates a policy, for example "Front office", and picks permissions from a list written in plain words. Reserved permissions are not offered.
3. Creates a group, adds staff, and gives it the policy for the whole school, chosen branches or assigned classes.
4. Sees how many people the change affects, and saves. It applies on their next request.
5. Opens any person to see what they can do, and which role or group allows it.

**At Velfort**

1. The platform owner does the same for Velfort staff in the platform portal, with platform permissions only.
2. If needed, withdraws a permission from custom policies in all schools. Fixed roles keep working.

**Changing the root user**

1. The root user chooses another school admin and confirms with a passkey.
2. The other person accepts within 72 hours. The former root user stays a school admin.

**When it goes wrong**
- A permission does not support the chosen scope: saving is refused, naming the permission.
- A group member has no passkey: school-wide and branch-wide access waits until they register one.
- A policy or group is still in use: deletion is refused, showing where it is used.
- Someone still has access after leaving a group: the access view shows the other role or group that gives it.
- The root user has left or cannot sign in: the platform owner checks identity outside the product and invites a replacement. The school's admins are told.
- Two changes at once: the second person is told that the record has changed and reloads it.

---

## Pan-India market & scope notes

- **No personal phone exposure & zero group-chat clutter:** Every communication flow stays inside role-based in-app channels.
- **Low-bandwidth & entry-level Android first:** Client-side image compression, short-lived encrypted drafts, idempotent retries, and cached read views are required across teacher and parent journeys.
