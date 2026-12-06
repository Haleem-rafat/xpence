# Xpence — company cards and spend management

Xpence is a business account for small companies in Bahrain and the UAE.
The owner tops up a company wallet, issues prepaid Visa cards to the team,
sets what each card may be used for, and sees every payment as it happens,
with receipts and notes attached. This is the web app for company owners and
managers.

**Live demo:** https://xpence.framecasts.com — it runs on sample data for one
company, Pearl Bay Creative, a design agency in Manama with eight people and
nine cards. Pick a region, and the email, passcode and one-time code are
already filled in, so just press *Login*, *Confirm* and *Apply*.

| Account | Expenses |
| --- | --- |
| ![Account](docs/account.jpg) | ![Expenses](docs/expenses.jpg) |

| Transaction details | Top-up request |
| --- | --- |
| ![Transaction](docs/transaction.jpg) | ![Top-up request](docs/top-up-request.jpg) |

| Cards | Card controls |
| --- | --- |
| ![Cards](docs/cards.jpg) | ![Card](docs/card.jpg) |

![Team](docs/teams.jpg)

It works on a phone too.

| Phone — account | Phone — expenses | Phone — card | Phone — team |
| --- | --- | --- | --- |
| ![Phone account](docs/phone-account.jpg) | ![Phone expenses](docs/phone-expenses.jpg) | ![Phone card](docs/phone-card.jpg) | ![Phone team](docs/phone-teams.jpg) |

## What's inside

- **Login** by region, business email, a 6-digit passcode and a one-time
  code. The passcode is encrypted with the server's public key before it is
  sent.
- **Account**: the company wallet balance and limit, and every movement in
  and out (invoice payments, bank transfers, transfers to cards).
- **Expenses**: all card payments across the company, with filters by date
  and money in or out, and a list of payments still missing a note or a
  receipt. Each payment opens a drawer with its details, where you can add a
  note, a tag and receipts.
- **Top-up requests** from the team: approve from the wallet or from another
  card after confirming your passcode, or reject with a reason.
- **Cards**: every card in the company grouped by holder, with balances.
  Each card has a page to freeze it, add money, change its limit and turn
  in-person, contactless, online, international and ATM payments on or off,
  or limit it to some spending categories. New physical and virtual cards
  can be issued to anyone in the team.
- **Team**: members with their role and status, invitations, and each
  member's profile and cards.
- **Company and personal details**, with the company logo and profile photo.

## Running it

```bash
npm install
npm start
```

Open http://localhost:3000.

By default every API call, including the discovery service that picks the
server for the chosen country, is answered by the mock API in `src/mocks`,
which returns the same shapes as the real backend. Changes you make (notes,
receipts, frozen cards, approved top-ups) last until you reload the page. To
use the real services, copy `.env.example` to `.env` and set
`REACT_APP_USE_MOCKS=false`.

## Deploying

`deploy/deploy.sh` builds the app and publishes it to
https://xpence.framecasts.com. There is also a `Dockerfile` that builds and
serves the app with nginx on port 8080.
