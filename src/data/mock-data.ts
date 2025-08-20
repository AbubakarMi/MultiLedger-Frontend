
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
  { branch: "Lagos", revenue: 40000, fill: "var(--color-north)" },
  { branch: "Abuja", revenue: 30000, fill: "var(--color-south)" },
  { branch: "Port Harcourt", revenue: 27800, fill: "var(--color-east)" },
  { branch: "Ibadan", revenue: 18900, fill: "var(--color-west)" },
  { branch: "Kano", revenue: 23900, fill: "var(--color-central)" },
];

export const recentAlerts = [
  {
    name: "High Expense Alert",
    description: "Office supplies expense exceeds budget by 15%.",
    time: "5m ago",
  },
  {
    name: "Low Attendance",
    description: "Lagos branch attendance is at 75% today.",
    time: "30m ago",
  },
  {
    name: "Invoice Paid",
    description: "Invoice #INV-1234 has been successfully paid.",
    time: "1h ago",
  },
  {
    name: "New Staff Added",
    description: "Chinedu Nwosu has been added to the Port Harcourt branch.",
    time: "2h ago",
  },
];

export const staffData: Staff[] = [
  { id: "EMP001", name: "Adeola Okoro", email: "adeola.o@clarity.com", role: "Branch Manager", branch: "Lagos", status: "Active", joinDate: "2022-01-15", phone: "0801-234-5678" },
  { id: "EMP002", name: "Emeka Adebayo", email: "emeka.a@clarity.com", role: "Finance Officer", branch: "Abuja", status: "Active", joinDate: "2021-11-20", phone: "0802-345-6789" },
  { id: "EMP003", name: "Zainab Ibrahim", email: "zainab.i@clarity.com", role: "HR Officer", branch: "Port Harcourt", status: "On Leave", joinDate: "2023-03-10", phone: "0803-456-7890" },
  { id: "EMP004", name: "Tunde Bello", email: "tunde.b@clarity.com", role: "Staff", branch: "Ibadan", status: "Active", joinDate: "2023-05-22", phone: "0804-567-8901" },
  { id: "EMP005", name: "Funmilayo Okeke", email: "funmilayo.o@clarity.com", role: "Auditor", branch: "Kano", status: "Terminated", joinDate: "2020-07-18", phone: "0805-678-9012" },
  { id: "EMP006", name: "Chinedu Nwosu", email: "chinedu.n@clarity.com", role: "Staff", branch: "Lagos", status: "Active", joinDate: "2023-09-01", phone: "0806-789-0123" },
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
  { id: "BRN001", name: "Lagos", manager: "Adeola Okoro", employees: 25, status: "Active", location: "Victoria Island, Lagos" },
  { id: "BRN002", name: "Abuja", manager: "Emeka Adebayo", employees: 18, status: "Active", location: "Wuse II, Abuja" },
  { id: "BRN003", name: "Port Harcourt", manager: "Zainab Ibrahim", employees: 32, status: "Active", location: "GRA Phase 2, Port Harcourt" },
  { id: "BRN004", name: "Ibadan", manager: "Tunde Bello", employees: 21, status: "Inactive", location: "Bodija, Ibadan" },
  { id: "BRN005", name: "Kano", manager: "Funmilayo Okeke", employees: 45, status: "Active", location: "Nassarawa, Kano" },
];
