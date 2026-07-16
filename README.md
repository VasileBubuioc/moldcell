## Setup & Start the Project

> ⚠️ **Important:**  
> This project uses **Yarn v4 stable**.

Follow this instruction to install yarn (if you already have node on machine if not install node )

```
npm install -g corepack
yarn set version 4.17.1

```

Then install dependencies and start the dev server:

```
yarn install
yarn dev        # http://localhost:3000
```

---

## Notes: decisions, trade-offs & AI involvement

### Key decisions & trade-offs

Because the **tech stack was predefined by the assignment** my decisions were not about _which_
stack to use, but about **how to use it** and how the pieces fit together:

- **SSR + URL query as the single source of truth** for filters and sorting. This
  keeps the view reload-safe and shareable, and means the listing page just
  re-fetches the API when the query changes — filtering never happens client-side.
- **One shared Zod schema** (`shared/schema.ts`) imported by both the client and
  the Nitro API, so there is one contract and one set of inferred types. The API
  validates query params against the same schema the client uses.
- **Theming via CSS custom properties only**, with the theme stored in a cookie so
  the correct `data-theme` is rendered during SSR (no flash).
- **Routing by `id`** for the detail page, kept simple and consistent with the API.

Honest framing of the trade-off: **my focus here was on directing the architecture
and structure, not on hand-writing the cleanest or most micro-optimized code.**
I prioritized getting the structure, data contract, SSR flow, and folder layout
right, and accepted that some of the implementation details are "good enough"
rather than fully polished.

### How AI tools were involved

I mainly developed this site within the given tech stack, handling the core architecture, typing, theming, and project structure. I only used AI as an assistant to help with util functions, styles and BEM HTML structure, and implementing aspects of SSR. The actual development, logic, and overall direction were entirely mine.

### What I'd do next with more time

With more time I would **shift focus from architecture to the code itself and to
performance**:

- Tighten and refactor the implementation for cleaner, more consistent code.
- Add tests (unit tests for the schema/filtering logic, plus a couple of
  end-to-end checks for the pages and API).
