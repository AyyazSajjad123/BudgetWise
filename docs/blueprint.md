# **App Name**: BudgetWise

## Core Features:

- Account Management: Create, edit, and manage accounts (wallets) with opening balances. Supports cash, bank, and mobile wallet account types.
- Transaction Management: Add, edit, and categorize transactions (income, expense, transfer) with date, time, amount, account, category, note, and attachments (images).
- Budgeting: Set monthly spending limits for categories. Display budget progress with visual progress bars and alerts when approaching limits (80%/100%).
- Recurring Bills/Subscriptions: Schedule recurring transactions (monthly/weekly) and auto-generate upcoming entries with reminders.
- Analytics and Reporting: Generate monthly summaries, category breakdowns, and trends line charts. Filter analytics by account, date, and category.
- Data Export: Export transactions to CSV and generate monthly reports (summary + charts) in PDF format. Save exports to local storage and enable sharing via share intent.
- Offline-First Sync: Utilize Room as a local cache and Firestore as the source of truth. Implement WorkManager for one-way/merge sync strategy with idempotent jobs, backoff, and network constraints.

## Style Guidelines:

- Primary color: A deep blue (#0052CC) to convey trust and stability, fitting for a finance app.
- Background color: A very light blue (#F0F8FF). Its hue is similar to that of the primary, but is almost desaturated. Dark text will contrast well on it.
- Accent color: A bright cyan (#00B8D9), is used to highlight key interactive elements such as CTAs and active tabs, drawing user attention.
- Body text font: 'Inter', a sans-serif font, for body text; ensures readability across all UI elements.
- Header Font: 'Space Grotesk', a sans-serif font, for all titles; gives a futuristic feeling.
- Use Material Design icons to visually represent accounts, transaction types, and categories, focusing on clarity and recognizability.
- Employ a bottom navigation bar for primary navigation and a Floating Action Button (FAB) for quick transaction addition.
- Incorporate subtle animations for transaction updates and budget progress changes to provide visual feedback and enhance user engagement.