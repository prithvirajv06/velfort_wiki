# Suite 1: schools, sign-in and staff

Read the [test plan](./TEST_PLAN.md) first. The [platform portal guide](../guides/PLATFORM_PORTAL.md) and [school portal guide](../guides/SCHOOL_PORTAL.md) explain the pages.

## A school joins

Start: you are signed in to the platform portal as platform owner.

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| SET-01 | High | Open **Schools**, fill in **Add a school** for school A and save | School A is in the list as **Waiting for approval** | TEN-4 |
| SET-02 | High | Open school A and tick only one of the two reviews | You cannot activate the school | TEN-4 |
| SET-03 | High | Tick both reviews and press **Activate school** | **School activated**, and the approval date is shown | TEN-4 |
| SET-04 | Medium | Add another school with the same **Short code** | **Another school already has this code. Choose a different one.** | TEN-1 |
| SET-05 | High | Under **First school admin**, enter a person and send the invitation by email | A separate code is shown once. The page later says that the email was sent | INV-1, INV-3 |
| SET-06 | High | Open the email in the test mailbox | It names the school and holds a link. It holds no name, mobile number or code of the person | INV-2 |
| SET-07 | High | Open the link in another browser profile. Enter the mobile number and the code, choose a password, create a passkey and save the recovery codes | **Your account is ready**. The school page says that the first admin has joined | INV-3, IAM-7 |
| SET-08 | High | Open the same link again and enter the same details | **That did not work. Check the number and the code. If they are right, the link has ended, so ask for a new one.** | INV-5 |

## Invitations

Start: you are signed in to the school portal as admin of school A. Add a new made-up person for each case under **Staff**.

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| SET-09 | High | Invite a teacher with **Show QR code**. Open the link on a phone or in another profile, and enter only the mobile number | No code is asked for. The person can join, and the list shows **Active** | INV-3, INV-4 |
| SET-10 | High | Invite a teacher with **Send QR code**. Open the link and enter the mobile number without the code | It does not work. With the **Separate code** it does | INV-3 |
| SET-11 | High | Press **Invite** and make a QR code, then make a new one. Open the first link | The first link does not work. The second does | INV-5 |
| SET-12 | Medium | Ask the developer to stop the test mailbox, then invite someone by email. The product tries again for about two and a half hours before it gives up | First the list shows **Email waiting to be sent**, at the end **Email could not be sent**. A QR code for the same person still works | INV-6 |
| SET-13 | High | Open an invitation link and enter a wrong mobile number five times. Then enter the right one | It is refused, also with the right number. The list shows **Locked after wrong tries** | INV-3, INV-6 |
| SET-14 | Medium | Make a QR code and wait 16 minutes. Then open the link | It does not work. The list shows **Invitation ran out** | INV-5 |
| SET-15 | Medium | Invite someone by email. Then press **Manage** and change their mobile number | The open invitation has ended, and its link does not work | INV-6 |
| SET-16 | Medium | Invite someone and choose a password with fewer than 12 characters, then a very common one | Both are refused with a clear message | INV-3 |

## Sign-in and passwords

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| SET-17 | High | Sign in to the school portal with password and passkey, then press **Sign out** | You see **Overview**, and after signing out the sign-in page. The Back button shows no school data | IAM-1 |
| SET-18 | High | Enter the right password, and cancel the passkey step | You are not signed in | IAM-7 |
| SET-19 | High | Enter a wrong password for an existing person, and for a number that does not exist | Both times the same message: **That mobile number, email or password is not right. Check them and try again.** | IAM-1 |
| SET-20 | High | Enter wrong passwords until you are stopped | After five tries: **Too many tries. Wait a few minutes and try again.** After waiting, the right password works | IAM-1 |
| SET-21 | High | Press **I lost my passkey** and use a saved recovery code. Then try the same code again later | The code works once, and you create a new passkey. The second time it is refused | IAM-7 |
| SET-22 | High | As admin, press **Manage** beside a teacher and use **Reset password**. As the teacher, press **Forgot your password?** and enter the code | **Your password is changed**. The new password works and the old one does not | IAM-1 |
| SET-23 | Medium | Leave the portal open without using it for 31 minutes, then open a page | You have to sign in again | IAM-1 |
| SET-24 | Medium | Try to remove your only passkey under **Sign-in and security** | **You need at least one passkey. Add another before you remove this one.** | IAM-7 |

## School setup

Start: you are signed in as admin of school A.

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| SET-25 | High | Add an academic year that includes today, and a term inside it | Both are in the list. The year says **This year** | TEN-2 |
| SET-26 | Medium | Add a term that ends after its year, and a year that overlaps the first one | Both are refused with a message about the dates | TEN-2 |
| SET-27 | High | Add one branch, the subjects `Maths, English, Science` and class `5` with sections `A, B` | They all appear. Keep these names, because suite 2 needs class 5, section A | STU-4 |
| SET-28 | Medium | Add a subject that is already there, together with a new one | **One of these names is already on the list. Nothing was added.** | TEN-2 |
| SET-29 | Medium | Under **Settings**, enter only the start of the quiet hours, then both | The first is refused. The second shows **Settings saved** | TEN-2 |
| SET-30 | High | Under **Colour and logo**, choose a very light yellow and a logo, and look at **Preview**. Then save | Text stays readable in light and dark. After saving, the portal shows the colour and logo | BRD-1, BRD-2, BRD-3 |
| SET-31 | Medium | Upload a file that is not a picture as the logo | It is refused, and the old logo stays | BRD-1 |
| SET-32 | Low | Press **Use Velfort's colours and logo** | **Velfort's colours and logo are back** | BRD-3 |
| SET-33 | High | Open class 5, section A, and use **Add a teacher** | The teacher is listed under **Teachers** | IAM-4 |

## Suspend a school

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| SET-34 | High | As platform owner, press **Suspend school** for school A. As its admin, open **Staff** and then try to add a person | The list still opens. Adding is refused: **This school is suspended, so nothing can be changed.** | BIL-2 |
| SET-35 | High | Activate school A again | The admin can add a person, and nothing is missing | BIL-2 |
