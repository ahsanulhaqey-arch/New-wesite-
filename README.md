# IAS 1 to IFRS 18

A small practice website that helps a finance team in Pakistan prepare for the
move from IAS 1 to IFRS 18. It is not professional advice and is not connected
with the IFRS Foundation.

| Page | Address | What it does |
| --- | --- | --- |
| Home | `/` | Says what IFRS 18 is, with four key facts |
| What changes | `/changes` | Explains the five main changes |
| Your dates | `/dates` | Shows your first IFRS 18 year and the comparative year to restate |
| Checklist | `/checklist` | Lists eight tasks to tick, with a count of tasks done |

The site has no database, no sign-in and no secrets. Checklist ticks stay in the
visitor's own browser. Clearing the browser's data clears the ticks.

## Run it on your computer

You need [Node.js](https://nodejs.org) version 20.9 or newer.

1. Open a terminal in this folder. In GitHub Desktop, choose
   **Repository > Open in Command Prompt** (the name varies with your settings).
2. The first time only, download the packages the site needs:

   ```
   npm install
   ```

3. Start the site:

   ```
   npm run dev
   ```

4. Open <http://localhost:3000> in your browser. Press `Ctrl + C` in the
   terminal to stop.

Before you publish a change, run these two checks. Both should finish without
errors.

```
npm run lint
npm run build
```

## Change the colours

Every colour is in one place: the top of [`app/globals.css`](app/globals.css).

1. Open that file in any text editor.
2. Change the code after a name. For example, this makes the main colour navy:

   ```css
   --brand: #1e3a5f;
   ```

3. Save. If the site is running, the page updates by itself.

| Name | Where it is used |
| --- | --- |
| `--brand` | Header, footer, headings and links |
| `--brand-text` | Text on top of the main colour |
| `--background` | Page background |
| `--panel` | Pale boxes |
| `--text` | Normal text |
| `--muted-text` | Small text, such as sources |
| `--line` | Thin dividing lines |

If you change `--brand`, change `--panel` and `--line` to paler shades of the
same colour so that they match.

## Change the words

- The five changes: `content/changes.ts`
- The eight tasks: `content/tasks.ts`
- The list of sources: `content/sources.ts`
- The home page and its four facts: `app/page.tsx`
- The dates page: `app/dates/page.tsx`

## Publish on Vercel

Commit and push with GitHub Desktop, then import the repository in Vercel. The
standard Next.js settings work, and there are no environment variables to add.

## Where each fact comes from

Only IFRS Foundation pages were used, read on 18 December 2026. PDF page numbers
are the ones printed on the page.

| Fact | Source |
| --- | --- |
| Issued on 9 April 2024 | [Supporting material page][support] |
| Effective for annual periods beginning on or after 1 January 2027; earlier application permitted | [Standard page][standard] |
| Sets overall requirements for presentation and disclosure; replaces IAS 1 | [Standard page][standard] |
| Many IAS 1 requirements carry forward unchanged | [News release][news] |
| Applied retrospectively, with the prior year restated, and in interim statements in the first year | [Project Summary][summary], page 15 |
| Main focus is the income statement | [Standard page][standard] |
| Does not change how performance or overall profit is measured | [Project Summary][summary], page 4 |
| Five categories and two required subtotals | [Project Summary][summary], page 5 |
| Different classification for companies such as banks and insurers | [Project Summary][summary], page 8 |
| Management-defined performance measures: definition and note | [Project Summary][summary], pages 9 to 11 |
| Those measures are subject to audit | [News release][news] |
| Grouping of items, and items labelled "other" | [Project Summary][summary], pages 4 and 13 |
| Operating expenses by nature or function | [Project Summary][summary], page 13 |
| Cash flow statement changes | [Project Summary][summary], page 14 |
| Reconciliation from IAS 1 to IFRS 18, and interim headings and subtotals, in the first year | [Feedback Statement][feedback], page 29 |
| Pakistan: IFRS 17 deferral, and which companies use which standards | [Pakistan profile][pakistan], last updated 11 July 2024 |

The checklist tasks are suggestions based on these requirements. They are not an
official IFRS Foundation list.

**Not confirmed:** the Pakistan profile does not mention IFRS 18. Check with your
auditor or the regulator that the 1 January 2027 date applies in Pakistan.

[standard]: https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/
[support]: https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/
[news]: https://www.ifrs.org/news-and-events/news/2024/04/new-ifrs-accounting-standard-will-aid-investor-analysis-of-companies-financial-performance/
[summary]: https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf
[feedback]: https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/feedbackstatement-ifrs18-april2024.pdf
[pakistan]: https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/pakistan/
