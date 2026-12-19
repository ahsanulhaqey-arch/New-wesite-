// The eight tasks shown on the "Checklist" page. Edit the text between the quotes.
// Keep each "id" as it is: the browser uses it to remember which tasks are ticked.
//
// The tasks are our suggestions. The reference under each one is the
// IFRS Foundation page with the requirement behind it.
import type { Reference } from "./sources";

export type Task = {
  id: string;
  title: string;
  detail: string;
  reference: Reference;
};

export const tasks: Task[] = [
  {
    id: "dates",
    title: "Confirm your dates",
    detail:
      "Agree your first IFRS 18 year and the comparative year, and confirm the position in Pakistan with your auditor.",
    reference: { source: "standard" },
  },
  {
    id: "business-activities",
    title: "Assess your main business activities",
    detail:
      "Decide whether you invest in assets, or provide financing to customers, as a main business activity. This affects what counts as operating.",
    reference: { source: "summary", where: "page 8" },
  },
  {
    id: "classify",
    title: "Map the trial balance to the new categories",
    detail:
      "Assign each income and expense account to operating, investing, financing, income taxes or discontinued operations.",
    reference: { source: "summary", where: "pages 5 to 7" },
  },
  {
    id: "measures",
    title: "List the profit measures you publish",
    detail:
      "Go through press releases, investor presentations and management commentary, and test each measure against the definition of a management-defined performance measure.",
    reference: { source: "summary", where: "pages 9 to 11" },
  },
  {
    id: "expenses",
    title: "Choose how to present operating expenses",
    detail:
      "Choose by nature, by function or a mix. If you use function, check that your system can give the required breakdown by nature.",
    reference: { source: "summary", where: "page 13" },
  },
  {
    id: "cash-flow",
    title: "Redesign the cash flow statement",
    detail:
      "Start the indirect method from operating profit, and review where interest and dividends are shown.",
    reference: { source: "summary", where: "page 14" },
  },
  {
    id: "comparatives",
    title: "Restate the comparative year",
    detail:
      "Prepare the prior year under IFRS 18, with a line-by-line reconciliation of profit or loss from IAS 1 to IFRS 18.",
    reference: { source: "feedback", where: "page 29" },
  },
  {
    id: "interim",
    title: "Plan the first interim report",
    detail:
      "IFRS 18 headings and subtotals are needed in interim statements during the first year, so have templates ready before the annual accounts.",
    reference: { source: "feedback", where: "page 29" },
  },
];
