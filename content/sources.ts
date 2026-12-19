// Every IFRS Foundation page the site relies on, in one list.
// Pages refer to a source by its short name, for example "standard".
// All of these were read on 18 December 2026.

const PDF_FOLDER =
  "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard";

export const sources = {
  standard: {
    title: "IFRS 18 standard page",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  support: {
    title: "IFRS 18 supporting material page",
    url: "https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/",
  },
  news: {
    title: "IFRS 18 news release, 9 April 2024",
    url: "https://www.ifrs.org/news-and-events/news/2024/04/new-ifrs-accounting-standard-will-aid-investor-analysis-of-companies-financial-performance/",
  },
  summary: {
    title: "IFRS 18 Project Summary (PDF)",
    url: `${PDF_FOLDER}/projectsummary-ifrs18-april2024.pdf`,
  },
  feedback: {
    title: "IFRS 18 Feedback Statement (PDF)",
    url: `${PDF_FOLDER}/feedbackstatement-ifrs18-april2024.pdf`,
  },
  pakistan: {
    title: "IFRS Foundation profile of Pakistan",
    url: "https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/pakistan/",
  },
};

// A reference is a source plus, for PDFs, where to look inside it.
export type Reference = {
  source: keyof typeof sources;
  where?: string;
};
