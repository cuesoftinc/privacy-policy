# Apparule Privacy Notice

**Effective date: 10 December 2026**

This notice covers **Apparule**: the web app at **apparule.cuesoft.io** and
the Apparule mobile app, a social app for fashion where you follow
designers, like, comment on, save and share their looks, post stories and
message other members, capture your body measurements from a phone, keep
them in a private vault and order outfits made to measure.

Cuesoft is the controller of everything Apparule holds, as set out in the
[privacy policy](../): Cuesoft Inc. and Cuesoft Nigeria Limited, as joint
controllers, reachable at [hello@cuesoft.io](mailto:hello@cuesoft.io). That
includes the records a designer keeps about their own customers in
Apparule: those customers are asked for their consent by Apparule
directly, not through the designer.

Apparule is open-source software. If you run your own copy, you are the
controller of the data it holds, and this notice does not describe it.

## Who Can Use Apparule

You can use Apparule from the age of **13**. If you are under 18, you may
use it only with a parent’s or guardian’s agreement, which also covers the
consent for your photos below. See [children](../rights/children/).

## Under 18s and Parents or Guardians

- **Under 13:** Apparule is not for anyone under 13, and we do not
  knowingly hold data about anyone that young. If we learn that we do, we
  verify and delete it.
- **13 to 17:** a parent or guardian must agree to the
  [Apparule Terms](https://terms.cuesoft.io/apparule/) on your behalf. That
  agreement also covers the consent for your photos below.
- **Rights for a minor:** a parent or guardian can ask for access to,
  correction of or deletion of a minor’s data at
  [hello@cuesoft.io](mailto:hello@cuesoft.io), as
  [exercising rights for a child](../rights/your-rights/#exercising-rights-for-a-child)
  explains.

When you create an account, Apparule asks whether you are 13 to 17 or 18
and over. It records only that age band and when you chose it, never your
date of birth. If you choose 13 to 17, you confirm that a parent or
guardian agrees before you continue. The app asks for a parent’s or guardian’s name and email address on that step, and we email them a link to confirm. We use them only for that: a link that is replaced or runs out loses them 30 days later, and those of a parent who approved or declined stay with that decision until the account is deleted. A 13 to 17 account is shown no
sponsored posts, cannot host a live stream, and can be messaged by an adult
only when it follows that adult or shares an order with them. The band
cannot be raised from 13 to 17 to 18 and over from the account itself.

Signing in tells you that by continuing you agree to the Terms and this
notice, and the service keeps your account’s acceptance of each of them,
with its version and the time. For a 13 to 17 account we also record the parent’s or guardian’s decision, with the version of the terms and of this notice it covered and the time.

## What Is Required and What Is Optional

| Detail                                                                                  | Required?                                                                                             |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Signing in with Google, with Apple or with a code emailed to you, and a username        | Required: without them there is no account                                                            |
| Your age band (13 to 17, or 18 and over)                                                | Required                                                                                              |
| Display name, bio, profile photo, and the city, state and country shown on your profile | Optional                                                                                              |
| Photos and height for a capture                                                         | Required for a photo capture, and only after your consent. You can enter measurements by hand instead |
| Posts, stories, comments and messages                                                   | Optional                                                                                              |
| Delivery details on an order                                                            | Required to place an order: the designer needs them to deliver                                        |
| A bank account                                                                          | Required only for a designer who wants to post and be paid                                            |
| Ad preferences                                                                          | Optional: on any sponsored post you can stop matching from whom you follow and your location          |
| Notification settings                                                                   | Optional: you can switch quotes, order status, social activity and payouts on or off                  |

## Signing In

- **What we collect:** you sign in in one of three ways.
  - **Google:** Apparule receives your Google account identifier, email
    address, name and profile picture address.
  - **Apple:** Apparule receives your Apple account identifier, your name
    the first time you sign in, and your email address when Apple shares
    one. A private relay address from Hide My Email is never stored. We
    keep Apple’s sign-in token sealed so that deleting your account can
    end Apparule’s access to your Apple ID.
  - **Emailed code:** you type your email address and we email you a
    six-digit code through **Brevo**. The code lasts 10 minutes, works
    once, and is stored only as a keyed hash.

  You then choose a username and, if you like, a display name and the city,
  state and country you want shown.

- **Checks that you are a person and on the real app:** before a code is
  emailed, the web asks **Cloudflare Turnstile** to check the browser, the
  iPhone app proves it is the genuine app with Apple’s **App Attest**, and
  the Android app with Google’s **Play Integrity**. For App Attest we keep
  the app’s key identifier, linked to no account. For Play Integrity our
  logs keep Google’s verdict on the app and the device, never a device
  identifier, for no more than 30 days.
- **Why:** to create your account, keep you signed in, show your profile to
  the people you deal with, and stop automated sign-ups.
- **Session:** on the web, a cookie that scripts on the page cannot read,
  valid for up to 24 hours; in the app, a token kept in the phone’s secure
  storage.
- **Legal basis:** performing the contract you enter when you create an
  account (GDPR Art. 6(1)(b), and the equivalent contractual basis under
  the NDPA). The person and genuine-app checks rest on our legitimate
  interest in keeping Apparule safe (Art. 6(1)(f)).

## Body Photos and Measurements

- **What we collect:** for each capture, a photo of you from the front and
  one from the side, and your height. Location and camera metadata are
  stripped from the photos when they upload. From them Apparule computes
  your measurements and a 3D body, and it keeps any measurement you enter
  or correct by hand.
- **How they are processed:** on our own servers, by open-source pose and
  body-outline models that ship with Apparule. No photo is sent to an
  outside AI service, and photos are never used to recognise who you are.
- **Who sees them:** only you. Your vault is private. When you commission
  a designer, they receive a fixed copy of the measurements you attach to
  that order, never your photos. The share button builds a text of your
  latest measurements that you paste wherever you choose; Apparule sends
  it nowhere itself.
- **Improving the measurement model:** your photos and measurements are
  used to measure you and for nothing else, unless you turn on a separate
  opt-in that lets us use them to improve Apparule’s measurement model.
  It is off unless you switch it on, and you can switch it off at any
  time, after which what you gave is removed from our training data.
  The opt-in is open only to accounts aged 18 and over, and what you gave is removed from our training data in the next daily run after you switch it off.
- **Retention:** a capture you do not save, or one that fails, is deleted
  with its photos within 24 hours. The photos of a saved capture are deleted 30 days after you save it, except copies kept under the opt-in above, which stay until you switch it off or delete that capture or your account; the measurements stay until you
  delete them or your account. The copy attached to an order is erased 30
  days after a withdrawn or declined order closes, and when you delete
  your account. Deleted files remain in our storage provider’s recovery
  copy for up to 7 more days.
- **Legal basis:** your consent, which Apparule asks for before your first
  capture (GDPR Art. 6(1)(a), and consent under NDPA s. 25). You can
  withdraw it by deleting your captures or your account.

## Sensitive Information

A body photo can reveal more about you than a measurement does, so we treat
photos and measurements as sensitive. We ask for your explicit consent
before your first capture (GDPR Art. 9(2)(a), and the NDPA’s rules on
sensitive personal data), use them only to measure you, and show them only
to you. You can withdraw your consent at any time, as described above.

## Posts, Stories and Social Features

- **What we collect:** what you post (photos, videos and text), your
  stories (photos or videos, recorded with sound when you film in the app)
  and who viewed them, Reels and live runway streams where Apparule has
  them switched on, and the comments on a live stream; your likes, saves,
  comments, reposts, shares, follows and event replies; the accounts you
  block and the reports you make. A designer also adds a bio and the bank
  details payouts go to: Apparule keeps the bank’s name and code, the
  account name, its last four digits and Paystack’s reference for the
  account, while Paystack holds the account number.
- **Who sees it:** posts, comments and profiles are visible to everyone
  using Apparule. Stories show for 24 hours. Reports and blocks are seen
  only by our moderation staff.
- **Retention:** until you delete them or your account. Stories disappear
  after 24 hours. Comments on a live stream are deleted 7 days after it
  ends, unless staff hold them for a report.
- **Legal basis:** performing the contract (GDPR Art. 6(1)(b)). Reviewing
  reports rests on our legitimate interest in keeping Apparule safe
  (Art. 6(1)(f)).

## Direct Messages

- **What we collect:** the messages, photos, shared posts and story replies
  you send in direct messages and group chats, who is in each chat, and
  what you have read. A message from someone you do not follow, or who
  shares no order with you, arrives as a request you can accept or
  decline.
- **Who sees them:** the members of the chat. Our moderation staff see a
  message only when it is reported.
- **Retention:** until you delete them or your account. Deleting a
  message, or your account, erases its content for everyone.
- **Legal basis:** performing the contract (GDPR Art. 6(1)(b)).

## Automatic Checks on Uploads

Every photo and video you post to the feed, a story or a message is checked
on our own servers, before it is stored, by open-source image classifiers
that ship with Apparule. A file that is unsafe (nudity, gore or hate) is
refused, and one that is not fashion is refused from the feed and stories.
We keep the check’s scores and model versions, never the picture. When the
check is unsure, you can ask for a person to review it: the file is then
held for that review for up to 7 days, and every held copy is deleted
within 15 days. Measurement photos are not part of this check. **Legal
basis:** our legitimate interest in keeping Apparule safe (GDPR Art.
6(1)(f)); you may [object](../rights/your-rights/).

## Public Posts and Designer Payout Checks

- **Post links:** a post can also be opened by anyone who has its link,
  whether or not they use Apparule.
- **Payout checks:** when a designer adds a bank account, Apparule asks
  Paystack to verify it and to set it up for payouts. Apparule keeps whether
  the check passed, the reason if it did not, and the details already
  listed above. A designer must pass the check to post.

## Sponsored Posts

Designers can pay to promote a post, and a promoted post carries a
Sponsored label.

- **Who sees them:** only accounts in the 18 and over band.
- **How they are matched:** inside Apparule, from what Apparule already
  holds: the city, state and country on your profile, the designers you
  follow, and the styles of the posts you liked or saved, or that designers
  you follow posted, in the last 30 days. No advertising network is used,
  and nothing leaves Apparule for it. The ad details on any sponsored post
  let you stop matching from whom you follow and from your location.
- **What we record:** which sponsored posts were shown and opened, rolled
  up per campaign for the designer’s report, which shows counts only and
  never who saw it; and the sponsored posts you hide, so they stay hidden.
- **Legal basis:** our legitimate interest in funding Apparule through
  promoted posts that fit what you follow (GDPR Art. 6(1)(f)); you may
  [object](../rights/your-rights/) or switch matching off in the ad details.

## Orders and Messages

- **What we collect:** the order, its notes and the measurement copy
  attached to it, and the messages and images you and the designer send
  in its thread.
- **Retention:** thread messages are deleted 30 days after the order
  closes, and in-app notifications after 90 days. The order record itself
  is kept as a transaction record: see [payments](#payments).
- **Legal basis:** performing the contract (GDPR Art. 6(1)(b)).

## Delivery Details and Order Records

- **What we collect:** when you place an order you give a delivery
  recipient’s name, phone number and address (two address lines, city,
  state and country). An order also holds the designer’s decline reason or
  tracking reference, and, if you open a dispute, its reason and your
  description.
- **Who sees it:** you and the designer on the order, and our support team
  if a dispute needs it. The designer needs the delivery details to deliver.
- **Retention:** the delivery details and the measurement copy stay with the
  order record, which is kept as a transaction record: see
  [payments](#payments) for how long. When the customer deletes their
  account, the order keeps only the country it was sent to: the recipient’s
  name, phone number and address, the measurement copy, the notes, the
  tracking reference and the dispute description are erased.
- **Legal basis:** performing the contract (GDPR Art. 6(1)(b)), and our legal
  obligation to keep transaction records (Art. 6(1)(c)).

## Payments

Card details **never enter Apparule**. You pay for an order on **Paystack’s**
hosted checkout, under Paystack’s own security certification and
[privacy policy](https://paystack.com/privacy). A designer pays for a
sponsored post on Paystack’s checkout or, in currencies Paystack does not
take, on **Stripe’s** hosted checkout, under Stripe’s own
[privacy policy](https://stripe.com/privacy). Apparule keeps the payment
reference, amount and currency of each attempt, and the escrow, refund,
payout and receipt entries that follow. Those records, like the orders they
belong to, are kept for as long as Nigerian tax and company law require us
to keep transaction records, and they lose your name and email when you
delete your account.

- **Legal basis:** performing the contract, and our legal obligation to
  keep transaction records (GDPR Art. 6(1)(b) and (c)).

## Email and Notifications

- **Email:** Apparule emails your sign-in codes, tells you when money moves
  on one of your orders (a payment received, an order funded, a payout
  released or a refund), and tells you when signing in cancelled your
  account’s deletion. It sends them through **Brevo**, which receives your
  email address and the message.
- **In-app notifications:** likes, comments, follows, messages and order
  updates show in the app’s notifications, deleted after 90 days.
- **Push:** the apps do not send push notifications yet.
- **Legal basis:** performing the contract (GDPR Art. 6(1)(b)).

## Logs and Monitoring

Our servers keep operational logs, and **Datadog** monitors their health
on our instructions. Logs never contain your photos, measurement values or
message text. Search words reach our servers in the request’s address, so
the hosting platform’s request log holds them, with no account identifier.
Logs are kept for no more than **30 days**: see
[retention](../handling/retention/).

- **Legal basis:** our legitimate interest in running a secure, working
  service (GDPR Art. 6(1)(f)); you may [object](../rights/your-rights/).

## Consent Records

Apparule records which version of the terms and of this notice your account
accepted, and when. We keep it to show what you agreed to. **Legal basis:**
our legitimate interest in proving that consent (GDPR Art. 6(1)(f)); you
may [object](../rights/your-rights/).

## On Your Device

- **Web app:** besides the session cookie above, the web app keeps your
  light or dark choice, whether you have seen the first-save notice and your
  recent searches in your browser’s local storage, and, only during sign-in,
  a one-use code in session storage. None of this is sent to us as
  analytics, and you can clear it in your browser.
- **Mobile app:** your session token is kept in the phone’s secure storage,
  and your theme choice, recent searches and which guides you have seen in
  the app’s own storage; on an iPhone, the App Attest key stays in the
  phone’s secure hardware. The app asks your permission to use the camera
  for a capture and to film a story, the microphone for a story’s sound,
  and where you attach a picture it lets you choose one from your library.
  It never asks for your location or your contacts.
- **Diagnostics:** Apparule’s web and mobile apps send crash reports and
  usage diagnostics (screens opened, app errors, request timings) to
  Datadog, our monitoring provider, so we can find and fix problems. They
  carry no advertising software and do not use your device’s advertising
  identifier.

## Where Your Data Is Held

Apparule’s services and files run on **Google Cloud** in the United States
(Iowa, with the web app served from Virginia), and its databases are run
for us by **Aiven** in DigitalOcean’s San Francisco region. See
[processors and platforms](../handling/processors/) and
[international transfers](../handling/transfers/).

## International Transfers

Your data is held in the United States, as the section above says. If you
use Apparule from Nigeria, the EU or the UK, that is a transfer out of your
country, made under the safeguards on the
[transfers page](../handling/transfers/).

## Security and Breaches

Your photos and measurements are visible only to your own account: the
database enforces that for each account, and files are served only through
time-limited signed links. Our safeguards are on the
[security page](../handling/security/). If a breach affects your data, we
follow [breach notification](../handling/breach/). Tell us at
[hello@cuesoft.io](mailto:hello@cuesoft.io) if you think someone else is
using your account.

## Automatic Steps and Decisions

- **Measurements** are computed automatically from your photos and are
  estimates. You review them and may correct them before anything relies on
  them.
- **Order timers** run automatically, as the
  [Apparule Terms](https://terms.cuesoft.io/apparule/) set out: a quote
  expires after 7 days, an order is refunded if the designer has not started
  within 14 days of payment, and delivery is confirmed 14 days after
  shipping if you do not confirm it. These follow fixed rules and use no
  profiling.
- **Uploads** are checked automatically, as
  [described above](#automatic-checks-on-uploads), and you can ask for a
  person to review an unsure refusal.
- **Moderation** decisions on reports and accounts are made by our staff,
  not by software.
- **Feeds and search:** the Following feed shows posts from designers you
  follow, newest first. The For You feed ranks recent posts by their likes,
  comments and reposts, and lifts designers you follow. Search results are
  sorted by the filters you choose. Choosing to see designers near you
  compares the city, state and country on your profile with those on
  designers’ profiles. Sponsored posts are matched as
  [described above](#sponsored-posts).
- **Your right to a person:** you may ask for any of these to be reviewed
  by a person at [hello@cuesoft.io](mailto:hello@cuesoft.io). See
  [automated decisions](../rights/your-rights/#automated-decisions).

## Your Rights in Apparule

- **Export:** download your account, captures, orders, consent records
  and saved posts from your settings. For anything else, email
  [hello@cuesoft.io](mailto:hello@cuesoft.io).
- **Delete:** delete your account in the app or on the web from Settings,
  Account and Data, once no order is open and no payout is pending; the
  steps are on the
  [account deletion page](https://apparule.cuesoft.io/delete-account). The
  account is deleted 30 days after you ask, and signing in before then
  cancels the deletion. If you signed in with Apple, we end Apparule’s
  access to your Apple ID first.
  - **What is deleted, for every account:** your name, email, username,
    photo, bio, location and sign-in links; a designer’s name, bio and bank
    details; your captures, measurements (with the copy on each order you
    placed) and 3D body; and your posts and
    stories with their photos and videos, your live recordings, comments,
    likes, saves, reposts, follows, blocks, the reports you made, your
    notifications, your event replies and the events you hosted. The words,
    photos and reactions of the messages you sent are erased, so the other
    members see that a message was deleted, and you leave every chat.
    Notifications and report previews in other people’s accounts that name
    you are removed too.
  - **What is kept:** the orders you placed or received, with their
    amounts, dates and the country they were sent to, their payments and
    payouts, and the charges, receipts and ledger entries of sponsored posts
    you paid for, are kept as transaction records (see
    [payments](#payments)). On an order you placed, the recipient’s name,
    phone number and address, the measurement copy, your notes and the
    tracking reference are erased. If you have any, your account stays
    on them as an anonymous record named Deleted user, which keeps nothing
    about you but the date the account was made. An order’s thread messages
    stay with the order until they are deleted, 30 days after it closes.
    Reports other people made about you stay as safety records, without
    your name or what you posted, and the copies a report holds as evidence
    are deleted within 30 days of the report.
- Every other right, and how to exercise it, is on
  [your rights](../rights/your-rights/).

**We do not sell personal data, and Apparule carries no advertising
tags.**

## Complaints, Terms and Contact

- **Complaints:** you may complain to your supervisory authority at any
  time: see the [Nigeria](../jurisdictions/nigeria/#complaints) and
  [EU and UK](../jurisdictions/eu-uk/#complaints) pages, and the
  [United States page](../jurisdictions/united-states/).
- **Requests:** we answer within one month: see
  [how to exercise your rights](../rights/your-rights/#how-to-exercise-them).
- **Terms:** the [Apparule Terms](https://terms.cuesoft.io/apparule/) go with
  this notice.
- **Changes:** see [changes to this policy](../#changes-to-this-policy).
- **Contact:** [hello@cuesoft.io](mailto:hello@cuesoft.io), or the
  [Apparule support page](https://apparule.cuesoft.io/support).
