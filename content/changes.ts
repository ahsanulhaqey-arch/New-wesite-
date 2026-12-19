// The words shown on the "What changes" page. Edit the text between the quotes.
import type { Reference } from "./sources";

type Change = {
  title: string;
  text: string;
  references: Reference[];
};

export const changes: Change[] = [
  {
    title: "A set structure for the income statement",
    text: "Income and expenses are sorted into five categories: operating, investing, financing, income taxes and discontinued operations. Two new subtotals are required: operating profit, and profit before financing and income taxes. Companies such as banks and insurers follow different classification rules, and most banks would not show the second subtotal.",
    references: [{ source: "summary", where: "pages 5 and 8" }],
  },
  {
    title: "Management’s own profit measures go into the notes",
    text: "Some companies publish their own profit figures, such as adjusted operating profit, in press releases or investor presentations. When a figure meets the definition of a management-defined performance measure, a single note must explain it and reconcile it to the closest IFRS subtotal or total. These measures become subject to audit.",
    references: [
      { source: "summary", where: "pages 9 to 11" },
      { source: "news" },
    ],
  },
  {
    title: "Clearer rules for grouping items",
    text: "Items that share characteristics are added together, and items with different characteristics are shown separately. Grouping must not hide material information. Companies must also give further information about items grouped under the label “other”.",
    references: [{ source: "summary", where: "pages 4 and 13" }],
  },
  {
    title: "More detail about operating expenses",
    text: "Operating expenses are shown by nature (such as salaries), by function (such as cost of sales), or by a mix, whichever gives the most useful summary. A company that shows expenses by function must also disclose in the notes how much depreciation, amortisation, employee benefits, impairment losses and inventory write-downs each operating line includes.",
    references: [{ source: "summary", where: "page 13" }],
  },
  {
    title: "Changes to the cash flow statement",
    text: "Under the indirect method, operating cash flows now start from operating profit. For most companies, the choice of where to show interest and dividends is removed: amounts paid generally go in financing, and amounts received generally go in investing.",
    references: [{ source: "summary", where: "page 14" }],
  },
];
