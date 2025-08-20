export const monthlyRevenue = [
  { name: "Jan", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Feb", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Mar", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Apr", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "May", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Jun", total: Math.floor(Math.random() * 5000) + 1000 },
];

export const branchPerformance = [
  { branch: "North", revenue: 40000, fill: "var(--color-north)" },
  { branch: "South", revenue: 30000, fill: "var(--color-south)" },
  { branch: "East", revenue: 27800, fill: "var(--color-east)" },
  { branch: "West", revenue: 18900, fill: "var(--color-west)" },
  { branch: "Central", revenue: 23900, fill: "var(--color-central)" },
];

export const recentAlerts = [
  {
    name: "High Expense Alert",
    description: "Office supplies expense exceeds budget by 15%.",
    time: "5m ago",
  },
  {
    name: "Low Attendance",
    description: "North branch attendance is at 75% today.",
    time: "30m ago",
  },
  {
    name: "Invoice Paid",
    description: "Invoice #INV-1234 has been successfully paid.",
    time: "1h ago",
  },
  {
    name: "New Staff Added",
    description: "Olivia Martin has been added to the East branch.",
    time: "2h ago",
  },
];
