module.exports = {
  customers: [
    { id: "1", name: "Alice Johnson", email: "alice@example.com" },
    { id: "2", name: "Bob Smith", email: "bob@example.com" }
  ],
  accounts: [
    {
      id: "a1",
      customerId: "1",
      type: "Savings",
      balance: 25000,
      bankName: "HDFC",
      currency: "INR"
    },
    {
      id: "a2",
      customerId: "2",
      type: "Current",
      balance: 42000,
      bankName: "ICICI",
      currency: "INR"
    }
  ],
  transactions: [
    {
      id: "t1",
      accountId: "a1",
      type: "DEBIT",
      amount: 300,
      description: "Restaurant",
      date: "2023-07-04"
    },
    {
      id: "t2",
      accountId: "a1",
      type: "CREDIT",
      amount: 2000,
      description: "Freelance Work",
      date: "2023-07-02"
    },
    {
      id: "t3",
      accountId: "a1",
      type: "DEBIT",
      amount: 1000,
      description: "Groceries",
      date: "2023-06-29"
    },
    {
      id: "t4",
      accountId: "a2",
      type: "DEBIT",
      amount: 800,
      description: "Utility Bill",
      date: "2023-07-01"
    },
    {
      id: "t5",
      accountId: "a2",
      type: "CREDIT",
      amount: 5000,
      description: "Salary",
      date: "2023-06-28"
    }
  ]
};
