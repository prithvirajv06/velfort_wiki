# Suite 4: who may see and do what

Read the [test plan](./TEST_PLAN.md) first, and finish suites [1](./SETUP.md) and [2](./CHILDREN.md). This suite protects children's data. Every failure here is critical until the developer has looked at it.

Start: schools A and B are active, each with its own admin and at least one child.

## Two schools stay apart

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| ACC-01 | High | As admin of school B, open **Students**, **Staff**, **Classes** and **History** | Nothing from school A | TEN-1 |
| ACC-02 | High | As admin of school A, open a child and copy the address of the page. Open it as admin of school B | No details of the child | TEN-1 |
| ACC-03 | High | In school B, add a guardian with the mobile number of a guardian in school A | School B is not told that school A knows the number | TEN-1 |
| ACC-04 | High | As platform owner, look for children, guardians or consent in the platform portal | There is no page with them | TEN-1 |

## Roles

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| ACC-05 | High | Sign in to the school portal as principal | Children, staff and classes can be opened. **Settings**, **Groups and policies** and **History** are not in the menu | IAM-1 |
| ACC-06 | High | As principal, enter the address of the settings page by hand | The page gives no way to change anything | IAM-1 |
| ACC-07 | High | Sign in to the school portal as a teacher who is in no group | **Your account cannot use this portal. Ask your school admin or Velfort for the right address.** | IAM-1 |
| ACC-08 | High | End a person's access under **Manage** while they are signed in. Then let them open another page | They see nothing of the school any more | IAM-1 |
| ACC-09 | High | As second admin, look for a way to end the root user's access | There is none: **Root user: can only be replaced** | IAM-6 |
| ACC-10 | High | As admin, try to change your own roles | There is no **Manage** beside your own name | IAM-5 |

## Groups and policies

Start: you are signed in as root user of school A. Use a teacher who is in no group yet.

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| ACC-11 | High | Press **Add a policy** and read what it can allow | Inviting people, changing roles, linking guardians and seeing the history are not offered | IAM-2 |
| ACC-12 | High | Make a policy "Front office" that allows **See students** and **Add and change students**. Add a group, give it the policy for the whole school and add the teacher | Before saving, the page says how many people are affected | IAM-2, IAM-3, IAM-8 |
| ACC-13 | High | Open **See access** for the teacher before they have a passkey | The permissions say **Waits until they have a passkey** | IAM-7, IAM-9 |
| ACC-14 | High | Use **Manage** to let the teacher create a passkey. Then sign in to the portal as this teacher | **Students** is in the menu, and a child can be added. **Add a guardian** and **Groups and policies** are not available | IAM-1, IAM-4 |
| ACC-15 | High | Take the teacher out of the group while they are signed in. Then let them open another page | They can no longer open the children | IAM-8 |
| ACC-16 | Medium | Delete the policy while the group still has it | **A group still has this policy. Take it away there first.** | IAM-8 |
| ACC-17 | High | Sign in as second admin and look for **Groups and policies** | It is not in the menu | IAM-5 |

## Root user

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| ACC-18 | High | As root user, open **Root user** and choose the second admin. As that person, press **Become the root user** | **You are the root user now**. The first person is still a school admin, without **Groups and policies** | IAM-6 |
| ACC-19 | Medium | Start handing over again, then press **Cancel the offer** | The other person can no longer accept | IAM-6 |

## History

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| ACC-20 | High | As admin, open **History** after the cases above | The changes are listed with person and time, newest first | IAM-8, BRD-3 |
| ACC-21 | High | Read twenty entries | No old or new values, such as a phone number, date of birth or the text of a notice | IAM-8 |
| ACC-22 | Medium | Look for a way to change or delete an entry | There is none | IAM-8 |
