# Suite 2: children and guardians

Read the [test plan](./TEST_PLAN.md) first, and finish [suite 1](./SETUP.md). The [school portal guide](../guides/SCHOOL_PORTAL.md) explains the pages.

Start: you are signed in as admin of school A, with class 5 and section A in this year.

## Children

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| CHD-01 | High | Open **Students** and add a child in class 5, section A | The child is in the list as **Waiting for consent** | STU-1, STU-10 |
| CHD-02 | High | Add another child with the same admission number | **Another child already has this admission number.** | STU-6 |
| CHD-03 | Medium | Add a child with a date of birth in the future | It is refused | STU-1 |
| CHD-04 | Medium | Open the child, use **Put in a class** and choose section B | Section B is marked **now**. Section A stays in the history with its last day | STU-4 |
| CHD-05 | Medium | Search by part of the name, by admission number and by class | Only the right children are found. The name is not in the browser's address bar | STU-1 |

## Guardians

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| CHD-06 | High | Open a child, press **Add a guardian**, enter a new number and link the person, with **May decide for the child** ticked | The guardian is listed at the child | STU-2 |
| CHD-07 | High | Add a second child. Add a guardian with the same mobile number | **The school already knows this person.** After linking, both children have the same guardian | STU-2, STU-11 |
| CHD-08 | High | Add another guardian to the first child and tick **Limited access** | The person cannot also decide for the child | STU-2 |
| CHD-09 | High | Press **End access** for this guardian and choose a reason | The guardian is no longer listed with access. The other guardian stays | STU-3 |
| CHD-10 | Medium | End the access of a child's only guardian | The page says that the child has no guardian now | STU-3 |

## Import from a file

Download the [practice file](https://prithvirajv06.github.io/velfort_wiki/import-test.csv). It has 13 children, some of them wrong on purpose.

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| CHD-11 | High | Press **Import children from a file**, choose this year and the practice file, and press **Check the file** | 4 **Children to add**, 9 **Rows left out**, 2 **New guardians**. "House" is under **Columns that were not read**. Nothing was added yet | STU-6 |
| CHD-12 | High | Read the reasons of the rows left out | Row 6: date of birth. Row 7: class. Rows 8 and 9: admission number twice. Row 10: mobile number. Rows 11 and 12: one number with two names. Row 13: relationship. Row 14: name | STU-6 |
| CHD-13 | High | Press **Import the children** | **Children imported**. T-101 to T-104 are in the list as waiting. T-101 and T-102 share one guardian | STU-6, STU-10 |
| CHD-14 | High | Choose the same file again and check it | The four children are left out: **A child at the school already has this admission number.** | STU-6 |
| CHD-15 | High | Open the empty file from the page in Excel, add three children, save it as XLSX and import it | All three are added. The dates of birth are right | STU-6 |
| CHD-16 | High | Do the same in Google Sheets, once as XLSX and once as CSV, with new admission numbers | As above. Names in Tamil or Hindi letters are shown correctly | STU-6 |
| CHD-17 | Medium | Choose a picture or a PDF as the file | It is refused with a message about the file | STU-6 |

## Invite guardians

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| CHD-18 | High | Open **Students** and press **Invite guardians** | Guardians with **No email address** come first | INV-1 |
| CHD-19 | High | Press **Email everyone who has an address** | Each one gets one email in the test mailbox. No email names a guardian or a child | INV-2, INV-7 |
| CHD-20 | Low | Ask the developer to set the daily limit to 1, then invite two guardians by email | One email goes out. The other waits | INV-7 |
| CHD-21 | High | Invite the guardian of T-101 and T-102, and join with the link | The account works in the app, see [suite 3](./APP.md) | INV-3, STU-11 |

## Consent

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| CHD-22 | High | Before any notice exists, try to record paper consent for a child | It is refused, because a privacy notice is missing | STU-10 |
| CHD-23 | High | Under **Privacy notice**, publish a made-up text | **Notice published**, with version 1 | STU-10 |
| CHD-24 | High | Press **Make active** for a child without consent | **Nobody who may decide for this child has agreed yet.** The child stays waiting | STU-10 |
| CHD-25 | High | Press **Record paper consent**, fill it in and save. Then press **Make active** | **The child is active** | STU-10 |
| CHD-26 | Medium | Enter a date in the future for the paper consent | It is refused | STU-10 |
| CHD-27 | High | Record consent for two more children and press **Make all of them active** | Only children with consent become active | STU-10 |
| CHD-28 | High | Press **Record withdrawal** for a child with only one consent | The child is waiting again at once | STU-10 |
