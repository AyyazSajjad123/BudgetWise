export type Account = {
  id: string;
  name: string;
  type: "cash" | "bank" | "wallet";
  balance: number;
};

export type Category = {
  id: string;
  name: string;
  type: "income" | "expense";
  icon: string;
};

export type Transaction = {
  id: string;
  type: "income" | "expense" | "transfer";
  amount: number;
  note: string;
  date: string;
  account: Account;
  category: Category;
};

export type Budget = {
  id: string;
  month: string;
  limit: number;
  spent: number;
  category: Category;
};
