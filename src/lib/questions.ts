// Yes/no questions for the AI opportunity audit.
// The keys match the signals in the catalog of the ai-opportunity-audit tool.

export type Question = {
  key: string;
  text: string;
};

export const QUESTIONS: readonly Question[] = [
  { key: "sells_products", text: "Do you sell physical or digital products?" },
  { key: "many_products", text: "Do you have more than 50 products or services?" },
  { key: "multi_language", text: "Do you work in more than one language?" },
  { key: "support_volume", text: "Do you get more than 20 customer questions each week?" },
  { key: "repeat_questions", text: "Do customers often ask the same questions?" },
  { key: "email_heavy", text: "Do you spend more than 1 hour each day on email?" },
  { key: "posts_social", text: "Do you post on social media for your business?" },
  { key: "small_team", text: "Do you have fewer than 10 people in the team?" },
  { key: "has_leads", text: "Do you get new sales leads each month?" },
  { key: "uses_crm", text: "Do you use a CRM or a customer list?" },
  { key: "writes_quotes", text: "Do you write quotes or offers for customers?" },
  { key: "paper_invoices", text: "Do you get invoices or receipts as PDF or paper?" },
  { key: "manual_bookkeeping", text: "Do you type financial data by hand?" },
  { key: "monthly_reports", text: "Do you make monthly reports?" },
  { key: "holds_stock", text: "Do you keep stock in a warehouse or at home?" },
  { key: "foreign_suppliers", text: "Do you buy from suppliers in other countries?" },
  { key: "many_meetings", text: "Do you have more than 5 meetings each week?" },
  { key: "many_documents", text: "Do you have many internal documents or procedures?" },
  { key: "staff_ask_same", text: "Do staff often ask the same internal questions?" },
];
