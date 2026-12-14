# User Address Lookup

[![CI](https://github.com/snikas/user-address-lookup/actions/workflows/ci.yml/badge.svg)](https://github.com/snikas/user-address-lookup/actions/workflows/ci.yml)

A React and TypeScript app with an autocomplete search for looking up a user's address.
Users are loaded from the [JSONPlaceholder Users endpoint](https://jsonplaceholder.typicode.com/users)
with the Fetch API. Suggestions are sorted by last name and shown in the format
`{Last Name} {Suffix}, {First Name} (Title)`. Selecting a user shows their name and address.

![The app with "Schulist, Dennis (Mrs.)" selected and the address card showing street, suite and zip code](docs/screenshot.png)

## Tech stack

- React 19 and TypeScript
- Vite
- Material UI: Autocomplete, Card, Typography
- Vitest for unit tests
- oxlint and Prettier

## Getting started

### Prerequisites

- Node.js 22.12+
- [pnpm](https://pnpm.io/installation)

### Install and run

```sh
git clone https://github.com/snikas/user-address-lookup.git
cd user-address-lookup
pnpm install
pnpm dev
```

Then open the URL Vite prints, usually http://localhost:5173.

### Scripts

| Command             | What it does                            |
| ------------------- | --------------------------------------- |
| `pnpm dev`          | Start the development server            |
| `pnpm build`        | Type-check and build for production     |
| `pnpm preview`      | Serve the production build locally      |
| `pnpm test`         | Run the unit tests in watch mode        |
| `pnpm test:run`     | Run the unit tests once                 |
| `pnpm lint`         | Lint with oxlint                        |
| `pnpm format`       | Format the code with Prettier           |
| `pnpm format:check` | Check formatting without changing files |

## How it works

- `src/api/usersService.ts` fetches the users. The request is cancelled if the component unmounts.
- `src/utils/parseName.ts` splits a full name into title, first name, last name and suffix.
- `src/utils/formatName.ts` builds the display label from those parts.
- `src/components/TypeAhead.tsx` sorts the users by last name, then first name, and renders the MUI Autocomplete.
- `src/components/AddressCard.tsx` shows the selected user's name and address.

While the users load, the field shows a loading state. If the request fails, an error message appears below the field.

## Name parsing assumptions

The requirement says not to extrapolate titles or suffixes, so parsing only handles what the name itself contains:

- **Title:** the first word, if it is one of `Mr.`, `Mrs.`, `Ms.`, `Miss` or `Dr.`
- **Suffix:** the last word, if it is one of `Jr.`, `Sr.`, `II`, `III`, `IV` or `V`
- **First name:** the first remaining word
- **Last name:** every word after the first name, so `Mr. James Von Doe III` gives the last name `Von Doe`

Limitations:

- A middle name is treated as part of the last name. For example, `John Paul Smith` gives `Paul Smith, John`. Telling a middle name apart from a multi-word surname would need a list of surname particles, which is beyond what the data requires.
- Titles and suffixes not in the lists above are treated as part of the name.

## Lighthouse

![Lighthouse scores: 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO](docs/lighthouse.png)

Measured against the production build (desktop):

    pnpm build && pnpm preview   # then run Lighthouse on http://localhost:4173
