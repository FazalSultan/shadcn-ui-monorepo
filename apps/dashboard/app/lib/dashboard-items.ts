export interface Item {
  slug: string;
  title: string;
  intro: string;
  details: string;
}

export const items: Item[] = [
  {
    slug: "investor",
    title: "Investor",
    intro:
      "Track detailed investment performance, portfolio growth trends, and overall financial health with ease.",
    details:
      "Here you can add charts, KPIs, portfolio breakdowns, benchmarks, export buttons, etc.",
  },
  {
    slug: "project-tracker",
    title: "Project Tracker",
    intro:
      "Monitor ongoing project progress, deadlines, and milestones in real-time to ensure timely delivery.",
    details:
      "Roadmaps, Gantt charts, burndown charts, assignees, due dates, and status history can live here.",
  },
  {
    slug: "expense-manager",
    title: "Expense Manager",
    intro:
      "Record, categorize, and analyze all business expenses to maintain better financial control and clarity.",
    details:
      "Category filters, monthly summaries, CSV import/export, reimbursement flows, and audit logs go here.",
  },
  {
    slug: "admin-panel",
    title: "Admin Panel",
    intro:
      "Manage user accounts, assign roles, and configure important system settings securely and efficiently.",
    details:
      "Role-based access, permissions matrix, audit trails, and settings sections can be presented here.",
  },
  
];

export function getItemBySlug(slug: string) {
  return items.find((i) => i.slug === slug);
}


