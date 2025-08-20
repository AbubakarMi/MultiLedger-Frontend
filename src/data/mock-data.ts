
export type Staff = {
  id: string;
  name: string;
  email: string;
  role: string;
  branch: string;
  status: "Active" | "On Leave" | "Terminated";
  joinDate: string;
  phone: string;
};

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

export const staffData: Staff[] = [
  { id: "EMP001", name: "Olivia Martin", email: "olivia.m@clarity.com", role: "Branch Manager", branch: "North", status: "Active", joinDate: "2022-01-15", phone: "123-456-7890" },
  { id: "EMP002", name: "Liam Garcia", email: "liam.g@clarity.com", role: "Finance Officer", branch: "South", status: "Active", joinDate: "2021-11-20", phone: "123-456-7891" },
  { id: "EMP003", name: "Sophia Rodriguez", email: "sophia.r@clarity.com", role: "HR Officer", branch: "East", status: "On Leave", joinDate: "2023-03-10", phone: "123-456-7892" },
  { id: "EMP004", name: "Noah Martinez", email: "noah.m@clarity.com", role: "Staff", branch: "West", status: "Active", joinDate: "2023-05-22", phone: "123-456-7893" },
  { id: "EMP005", name: "Ava Wilson", email: "ava.w@clarity.com", role: "Auditor", branch: "Central", status: "Terminated", joinDate: "2020-07-18", phone: "123-456-7894" },
  { id: "EMP006", name: "James Brown", email: "james.b@clarity.com", role: "Staff", branch: "North", status: "Active", joinDate: "2023-09-01", phone: "123-456-7895" },
];

export const attendanceData: { [key: string]: { date: string, status: "Present" | "Absent" | "Late" }[] } = {
  "EMP001": [
    { date: "2024-07-01", status: "Present" }, { date: "2024-07-02", status: "Present" }, { date: "2024-07-03", status: "Late" },
    { date: "2024-07-04", status: "Present" }, { date: "2024-07-05", status: "Absent" }, { date: "2024-07-08", status: "Present" },
  ],
  "EMP002": [
    { date: "2024-07-01", status: "Present" }, { date: "2024-07-02", status: "Present" }, { date: "2024-07-03", status: "Present" },
  ],
  "EMP003": [
    { date: "2024-07-01", status: "Present" }, { date: "2024-07-02", status: "Late" },
  ]
};

export type Branch = {
  id: string;
  name: string;
  manager: string;
  employees: number;
  status: "Active" | "Inactive";
  location: string;
};

export const branchData: Branch[] = [
  { id: "BRN001", name: "North", manager: "Olivia Martin", employees: 25, status: "Active", location: "New York, USA" },
  { id: "BRN002", name: "South", manager: "Liam Garcia", employees: 18, status: "Active", location: "Houston, USA" },
  { id: "BRN003", name: "East", manager: "Sophia Rodriguez", employees: 32, status: "Active", location: "Miami, USA" },
  { id: "BRN004", name: "West", manager: "Noah Martinez", employees: 21, status: "Inactive", location: "Los Angeles, USA" },
  { id: "BRN005", name: "Central", manager: "Ava Wilson", employees: 45, status: "Active", location: "Chicago, USA" },
];
