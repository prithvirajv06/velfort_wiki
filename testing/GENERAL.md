# Suite 5: landing page and general checks

Read the [test plan](./TEST_PLAN.md) first. You can do this suite at any time.

## Landing page

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| GEN-01 | High | Under **Try a school day**, mark Kavin **Absent** as the teacher and press **Send attendance**. Then open the parent's view | The parent sees it only after sending | WEB-2 |
| GEN-02 | High | Go on as the hints say: send the notice from the school office and read it as the parent | The office sees **Read by 1 of 4 parents** | WEB-2 |
| GEN-03 | High | Open **Sign in** and use both links | They lead to the school portal and the platform portal. **Parents and teachers use the mobile app.** is shown | WEB-4 |
| GEN-04 | High | Compare every feature with [What is done](../STATUS.md) | What does not work yet is marked **Coming soon** | WEB-5 |
| GEN-05 | Medium | Read the whole page as a school owner | Short and clear, with no technical words, and no invented customers or numbers | WEB-1, WEB-3, WEB-5 |
| GEN-06 | Medium | Open the browser's list of cookies for this page | It is empty | WEB-6 |

## Every page of the portals

Check at least **Overview**, **Students**, a child's page, **Staff**, **Classes** and the import.

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| GEN-07 | High | Use the page with the keyboard only: Tab, Enter, Space and the arrow keys | You reach everything, and always see where you are | WEB-1 |
| GEN-08 | Medium | Make the window as narrow as a phone, 360 pixels | Nothing is cut off or on top of something else | WEB-1 |
| GEN-09 | Medium | Switch the computer to dark mode | All text is readable | BRD-2 |
| GEN-10 | Medium | Enlarge the page to 200% | Everything can still be read and used | WEB-1 |
| GEN-11 | High | Stop the network and open a page | A message says what happened, and **Try again** works afterwards | WEB-1 |
| GEN-12 | High | Open the same person's details in two windows. Save a change in the first, then in the second | **Someone else changed this in the meantime. Open the page again to see their change.** The first change is not lost | IAM-8 |
| GEN-13 | High | Press a save button twice quickly, for example when adding a child | Only one is added | STU-1 |

## The guides

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| GEN-14 | High | Give someone who does not know the product only the [school portal guide](../guides/SCHOOL_PORTAL.md). They set up a class of five made-up children | They finish without help. Write down each place where they stop or ask | STU-6, INV-1 |
| GEN-15 | Medium | Follow each guide word for word | Every button and page is where the guide says | WEB-3 |
