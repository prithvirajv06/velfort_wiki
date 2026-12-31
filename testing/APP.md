# Suite 3: parent app

Read the [test plan](./TEST_PLAN.md) first, and finish [suite 2](./CHILDREN.md). The [parent app guide](../guides/PARENT_APP.md) explains the screens. Do this suite on an Android phone and on an iPhone.

Start: the guardian of T-101 and T-102 has joined. Both children wait for consent. Keep the school portal open on a computer as admin.

## Sign in and choose a child

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| APP-01 | High | Press **Sign in** and enter mobile number and password | A browser page opens and leads back to the app, which shows **Choose a child** with two children, and no others | STU-11 |
| APP-02 | High | Close the app completely and open it again | You are still signed in, and choose a child again | STU-11 |
| APP-03 | High | Sign in as a guardian with one child | The app opens the child directly | STU-11 |
| APP-04 | High | Press **Sign out** under **Profile**. Then close and open the app | You have to sign in, and no child's details are visible | STU-11 |
| APP-05 | Medium | Sign in as a guardian whose only link was ended | **No child is linked to your account. Contact your school.** | STU-3 |

## Consent

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| APP-06 | High | Open T-101 before giving consent | Only the school's request and its notice. No date of birth or class | STU-10 |
| APP-07 | High | Press **I agree** for T-101 | **Thank you. The school still has to make this child active.** T-102 still asks for consent | STU-10 |
| APP-08 | High | Make T-101 active in the portal, and open the child again in the app | **My child** shows the admission number, date of birth and class | STU-10 |
| APP-09 | Medium | Open a child as a guardian who may not decide | **Another guardian decides about this. You will see more once they have agreed and the school has made the child active.** There is no button to agree | STU-2, STU-10 |
| APP-10 | High | Open **My child**, press **Withdraw consent** and then **Yes, withdraw** | The details are gone at once. In the portal the child is waiting again | STU-10 |

## Several children

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| APP-11 | High | With both children active, press **Switch child** ten times quickly | The name at the top always fits the details below. One child's details never show under the other's name | STU-11 |
| APP-12 | High | Do the same with a slow connection | As above. While loading, the first child's details are already gone | STU-11 |
| APP-13 | High | While T-102 is open in the app, end this guardian's access to T-102 in the portal. Then use the app | T-102 is gone the next time the app loads something. T-101 stays | STU-3 |
| APP-14 | Medium | Link the same person to a child in school B | Each child shows the right school, with that school's colour | BRD-3, STU-11 |

## Contact details

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| APP-15 | High | Under **Profile**, change the address and press **Save** | **Saved**. The portal shows the new address | STU-9 |
| APP-16 | High | Change **Main mobile number** and save | **Waiting for the school to check**. The portal shows the request under **New mobile numbers** | STU-9 |
| APP-17 | High | Press **Approve** in the portal. Then sign out of the app and sign in | The school holds the new number. Sign-in still works with the old number only | STU-9 |
| APP-18 | Medium | Ask for another number, and press **Decline** in the portal | The earlier number stays | STU-9 |

## Connection

| Case | Priority | Do this | You should see | Checks |
| --- | --- | --- | --- | --- |
| APP-19 | High | Turn on flight mode and open a page | **We could not reach the server. Check your connection and try again.** After turning it off, **Try again** works | STU-11 |
| APP-20 | Medium | On an iPhone, delete the app while signed in, and install it again | You have to sign in | STU-11 |
