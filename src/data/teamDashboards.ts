/* ------------------------------------------------------------------ */
/*  Per-team dashboard sample data.                                     */
/*                                                                      */
/*  Shape matches the agreed schema: title, description, kpiSection[],  */
/*  charts[], tables[]. This is SAMPLE data — swap any team's entry     */
/*  for the real feed once it's available; TeamDashboard.tsx renders    */
/*  whatever it's given, so nothing else needs to change.               */
/* ------------------------------------------------------------------ */

export interface KpiItem {
  title: string;
  value: string;
  unit: string;
  change: string;
}

export interface ChartPoint {
  label: string;
  value: number;
}

export interface ChartItem {
  title: string;
  type: "line" | "bar" | "donut";
  description: string;
  xAxis?: string;
  yAxis?: string;
  data: ChartPoint[];
}

export interface TableRow {
  [column: string]: string;
}

export interface TableItem {
  title: string;
  description: string;
  columns: string[];
  rows: TableRow[];
}

export interface TeamDashboardData {
  key: string;
  title: string;
  description: {
    heading: string;
    content: string;
  };
  kpiSection: KpiItem[];
  charts: ChartItem[];
  tables: TableItem[];
}

export const TEAM_DASHBOARDS: TeamDashboardData[] = [
  {
    key: "finance",
    title: "Credit & Underwriting",
    description: {
      heading: "Agent Suite — credit decisioning workspace",
      content:
        "Automates document intake, risk scoring and approval routing so underwriters spend their time on the exceptions, not the paperwork.",
    },
    kpiSection: [
      { title: "Applications Processed", value: "1,284", unit: "apps/mo", change: "+8.4%" },
      { title: "Approval Rate", value: "68.2", unit: "%", change: "+2.1%" },
      { title: "Avg Decision Time", value: "4.6", unit: "hrs", change: "-11.3%" },
      { title: "Auto-Approval Rate", value: "41.5", unit: "%", change: "+5.7%" },
      { title: "Portfolio at Risk", value: "3.2", unit: "%", change: "-0.4%" },
      { title: "Avg Loan Size", value: "₹4.8L", unit: "per app", change: "+1.6%" },
    ],
    charts: [
      {
        title: "Applications & Approvals",
        type: "line",
        description: "Monthly application volume against approvals granted.",
        xAxis: "Month",
        yAxis: "Applications",
        data: [
          { label: "Mar", value: 980 },
          { label: "Apr", value: 1050 },
          { label: "May", value: 1120 },
          { label: "Jun", value: 1190 },
          { label: "Jul", value: 1230 },
          { label: "Aug", value: 1284 },
        ],
      },
      {
        title: "Approval Rate by Product",
        type: "bar",
        description: "Share of applications approved, broken down by loan product.",
        xAxis: "Product",
        yAxis: "Approval rate (%)",
        data: [
          { label: "Personal", value: 71 },
          { label: "Auto", value: 74 },
          { label: "Business", value: 58 },
          { label: "Mortgage", value: 63 },
        ],
      },
      {
        title: "Application Status",
        type: "donut",
        description: "Current state of applications in the pipeline.",
        data: [
          { label: "Approved", value: 68 },
          { label: "Pending review", value: 21 },
          { label: "Declined", value: 11 },
        ],
      },
    ],
    tables: [
      {
        title: "Underwriting Queue",
        description: "Applications currently awaiting an underwriting decision.",
        columns: ["Applicant ID", "Product", "Amount", "Risk Band", "Status"],
        rows: [
          { "Applicant ID": "APP-10234", "Product": "Personal", "Amount": "₹3.2L", "Risk Band": "Low", "Status": "Pending review" },
          { "Applicant ID": "APP-10241", "Product": "Mortgage", "Amount": "₹58L", "Risk Band": "Medium", "Status": "Docs requested" },
          { "Applicant ID": "APP-10247", "Product": "Business", "Amount": "₹12.4L", "Risk Band": "High", "Status": "Escalated" },
          { "Applicant ID": "APP-10253", "Product": "Auto", "Amount": "₹6.1L", "Risk Band": "Low", "Status": "Pending review" },
        ],
      },
    ],
  },
  {
  key: "sales",
  title: "Collections & Recovery",

  description: {
    heading: "Multilingual Collections Outreach & Promise-to-Pay",
    content:
      "Automates overdue borrower outreach across WhatsApp, IVR and SMS, identifies customers willing to pay, books Promise-to-Pay commitments, and routes disputes or hardship cases to human collection agents.",
  },

  kpiSection: [
    {
      title: "Overdue Accounts",
      value: "428",
      unit: "accounts",
      change: "-8.4%",
    },
    {
      title: "PTP Booking Rate",
      value: "64.8",
      unit: "%",
      change: "+7.2%",
    },
    {
      title: "PTP Kept Rate",
      value: "72.4",
      unit: "%",
      change: "+4.8%",
    },
    {
      title: "Human Escalation Rate",
      value: "13.6",
      unit: "%",
      change: "-3.1%",
    },
  ],

  charts: [
    {
      title: "PTP Status Distribution",
      type: "donut",
      description:
        "Distribution of Promise-to-Pay commitments across booked, kept, broken and pending states.",
      data: [
        {
          label: "Kept",
          value: 186,
        },
        {
          label: "Pending",
          value: 72,
        },
        {
          label: "Broken",
          value: 61,
        },
        {
          label: "Booked",
          value: 109,
        },
      ],
    },

    {
      title: "Recovery by Outreach Channel",
      type: "bar",
      description:
        "Recovered amount attributed to each borrower communication channel.",
      xAxis: "Channel",
      yAxis: "Recovered Amount (INR)",
      data: [
        {
          label: "WhatsApp",
          value: 1240000,
        },
        {
          label: "IVR",
          value: 890000,
        },
        {
          label: "SMS",
          value: 420000,
        },
        {
          label: "Human Call",
          value: 1130000,
        },
      ],
    },

    {
      title: "Collections Recovery Trend",
      type: "line",
      description:
        "Monthly amount recovered from accounts contacted through the collections agent.",
      xAxis: "Month",
      yAxis: "Recovered Amount (INR)",
      data: [
        {
          label: "Jun 2026",
          value: 820000,
        },
        {
          label: "Jul 2026",
          value: 1030000,
        },
        {
          label: "Aug 2026",
          value: 1210000,
        },
      ],
    },
  ],

  tables: [
    {
      title: "Accounts Requiring Review",
      description:
        "Overdue accounts where the AI agent identified disputes, hardship or repeated failed outreach.",

      columns: [
        "Loan",
        "Borrower",
        "DPD",
        "Outstanding",
        "PTP Status",
        "Channel",
        "Escalation",
      ],

      rows: [
        {
          "Loan": "GL-2026-10482",
          "Borrower": "R. Kumar",
          "DPD": "67",
          "Outstanding": "₹1.28L",
          "PTP Status": "Broken",
          "Channel": "WhatsApp",
          "Escalation": "Human Agent",
        },
        {
          "Loan": "GL-2026-10837",
          "Borrower": "S. Priya",
          "DPD": "42",
          "Outstanding": "₹86K",
          "PTP Status": "Pending",
          "Channel": "IVR",
          "Escalation": "Follow-up Required",
        },
        {
          "Loan": "GL-2026-11264",
          "Borrower": "M. Rajesh",
          "DPD": "91",
          "Outstanding": "₹2.14L",
          "PTP Status": "Broken",
          "Channel": "Human Call",
          "Escalation": "High Priority",
        },
        {
          "Loan": "GL-2026-11529",
          "Borrower": "A. Devi",
          "DPD": "35",
          "Outstanding": "₹54K",
          "PTP Status": "Booked",
          "Channel": "SMS",
          "Escalation": "Monitoring",
        },
        {
          "Loan": "GL-2026-11903",
          "Borrower": "V. Anand",
          "DPD": "76",
          "Outstanding": "₹1.67L",
          "PTP Status": "Pending",
          "Channel": "WhatsApp",
          "Escalation": "Human Agent",
        },
        {
          "Loan": "GL-2026-12147",
          "Borrower": "K. Meena",
          "DPD": "58",
          "Outstanding": "₹92K",
          "PTP Status": "Broken",
          "Channel": "IVR",
          "Escalation": "Dispute Review",
        },
        {
          "Loan": "GL-2026-12418",
          "Borrower": "P. Suresh",
          "DPD": "83",
          "Outstanding": "₹1.94L",
          "PTP Status": "Pending",
          "Channel": "Human Call",
          "Escalation": "Hardship Review",
        },
        {
          "Loan": "GL-2026-12756",
          "Borrower": "N. Lakshmi",
          "DPD": "29",
          "Outstanding": "₹47K",
          "PTP Status": "Booked",
          "Channel": "WhatsApp",
          "Escalation": "Monitoring",
        },
      ],
    },
  ],
},
  {
    key: "mfg",
    title: "Risk & Compliance",
    description: {
      heading: "Risk and Compliance — Atlas Hub",
      content:
        "Tracks policy exceptions, audit findings and regulatory filings in one place, with alerts before anything breaches threshold.",
    },
    kpiSection: [
      { title: "Open Findings", value: "27", unit: "findings", change: "-9.5%" },
      { title: "Compliance Score", value: "91.4", unit: "/100", change: "+1.2%" },
      { title: "Overdue Remediations", value: "5", unit: "items", change: "+2 items" },
      { title: "Filings This Quarter", value: "14", unit: "filed", change: "0%" },
      { title: "High-Risk Exceptions", value: "6", unit: "open", change: "-2 items" },
      { title: "Avg Remediation Time", value: "12.5", unit: "days", change: "-3.1%" },
    ],
    charts: [
      {
        title: "Findings Opened vs Closed",
        type: "line",
        description: "Monthly finding intake against closure rate.",
        xAxis: "Month",
        yAxis: "Findings",
        data: [
          { label: "Mar", value: 34 },
          { label: "Apr", value: 29 },
          { label: "May", value: 31 },
          { label: "Jun", value: 25 },
          { label: "Jul", value: 22 },
          { label: "Aug", value: 27 },
        ],
      },
      {
        title: "Findings by Category",
        type: "bar",
        description: "Open findings grouped by control category.",
        xAxis: "Category",
        yAxis: "Open findings",
        data: [
          { label: "Data privacy", value: 9 },
          { label: "AML/KYC", value: 7 },
          { label: "Reporting", value: 6 },
          { label: "Access control", value: 5 },
        ],
      },
      {
        title: "Finding Severity",
        type: "donut",
        description: "Severity mix of currently open findings.",
        data: [
          { label: "High", value: 22 },
          { label: "Medium", value: 48 },
          { label: "Low", value: 30 },
        ],
      },
    ],
    tables: [
      {
        title: "Open Findings Register",
        description: "Active findings with an assigned owner and due date.",
        columns: ["Finding ID", "Category", "Severity", "Owner", "Due Date"],
        rows: [
          { "Finding ID": "RC-0142", "Category": "AML/KYC", "Severity": "High", "Owner": "P. Sharma", "Due Date": "2026-08-18" },
          { "Finding ID": "RC-0147", "Category": "Data privacy", "Severity": "Medium", "Owner": "N. Rao", "Due Date": "2026-08-25" },
          { "Finding ID": "RC-0151", "Category": "Reporting", "Severity": "Low", "Owner": "J. Thomas", "Due Date": "2026-09-02" },
          { "Finding ID": "RC-0153", "Category": "Access control", "Severity": "High", "Owner": "P. Sharma", "Due Date": "2026-08-14" },
        ],
      },
    ],
  },
  {
    key: "supply",
    title: "Sales & Branch Distribution",
    description: {
      heading: "Branch distribution workspace",
      content:
        "Rolls up daily branch numbers against target, flags underperforming territories, and keeps the distribution network visible end to end.",
    },
    kpiSection: [
      { title: "Total Branch Sales", value: "₹8.6Cr", unit: "this mo", change: "+6.3%" },
      { title: "Sales Growth", value: "6.3", unit: "% MoM", change: "+1.8%" },
      { title: "Active Branches", value: "142", unit: "branches", change: "+3 branches" },
      { title: "Avg Basket Size", value: "₹3,420", unit: "per txn", change: "+2.4%" },
      { title: "Footfall Conversion", value: "24.8", unit: "%", change: "-0.6%" },
      { title: "Top Branch Growth", value: "18.1", unit: "% MoM", change: "+18.1%" },
    ],
    charts: [
      {
        title: "Monthly Sales Trend",
        type: "line",
        description: "Total distribution sales across all branches by month.",
        xAxis: "Month",
        yAxis: "Sales (₹Cr)",
        data: [
          { label: "Mar", value: 6.9 },
          { label: "Apr", value: 7.2 },
          { label: "May", value: 7.6 },
          { label: "Jun", value: 7.9 },
          { label: "Jul", value: 8.1 },
          { label: "Aug", value: 8.6 },
        ],
      },
      {
        title: "Sales by Region",
        type: "bar",
        description: "Branch sales rolled up by region.",
        xAxis: "Region",
        yAxis: "Sales (₹Cr)",
        data: [
          { label: "North", value: 2.4 },
          { label: "South", value: 2.9 },
          { label: "East", value: 1.6 },
          { label: "West", value: 1.7 },
        ],
      },
      {
        title: "Sales Channel Mix",
        type: "donut",
        description: "Share of sales by channel.",
        data: [
          { label: "In-branch", value: 58 },
          { label: "Online", value: 27 },
          { label: "Partner", value: 15 },
        ],
      },
    ],
    tables: [
      {
        title: "Branch Performance",
        description: "Branches furthest above or below target this month.",
        columns: ["Branch", "Region", "Sales", "Target", "Status"],
        rows: [
          { "Branch": "Andheri West", "Region": "West", "Sales": "₹42.1L", "Target": "₹36L", "Status": "Ahead" },
          { "Branch": "Koramangala", "Region": "South", "Sales": "₹51.8L", "Target": "₹40L", "Status": "Ahead" },
          { "Branch": "Salt Lake", "Region": "East", "Sales": "₹19.4L", "Target": "₹28L", "Status": "Behind" },
          { "Branch": "Sector 62 Noida", "Region": "North", "Sales": "₹24.0L", "Target": "₹30L", "Status": "Behind" },
        ],
      },
    ],
  },
  {
    key: "people",
    title: "Finance & Treasury",
    description: {
      heading: "Treasury operations workspace",
      content:
        "Watches liquidity across accounts, reconciles cash movement daily, and gives finance leadership a single view before it's time to close the books.",
    },
    kpiSection: [
      { title: "Cash Position", value: "₹64.2Cr", unit: "today", change: "+2.9%" },
      { title: "Liquidity Ratio", value: "1.84", unit: "x", change: "+0.06x" },
      { title: "Net Cash Flow", value: "₹3.1Cr", unit: "this mo", change: "-1.2%" },
      { title: "Covenant Headroom", value: "22.5", unit: "%", change: "-1.8%" },
      { title: "Forecast Accuracy", value: "96.1", unit: "%", change: "+0.9%" },
      { title: "Upcoming Settlements", value: "9", unit: "next 7d", change: "+2 items" },
    ],
    charts: [
      {
        title: "Cash Position Trend",
        type: "line",
        description: "Consolidated cash position across all treasury accounts.",
        xAxis: "Month",
        yAxis: "Cash (₹Cr)",
        data: [
          { label: "Mar", value: 58.4 },
          { label: "Apr", value: 60.1 },
          { label: "May", value: 59.3 },
          { label: "Jun", value: 61.8 },
          { label: "Jul", value: 62.4 },
          { label: "Aug", value: 64.2 },
        ],
      },
      {
        title: "Cash by Entity",
        type: "bar",
        description: "Cash balance broken down by legal entity.",
        xAxis: "Entity",
        yAxis: "Cash (₹Cr)",
        data: [
          { label: "HoldCo", value: 24.6 },
          { label: "OpCo India", value: 19.2 },
          { label: "OpCo APAC", value: 11.8 },
          { label: "Reserve", value: 8.6 },
        ],
      },
      {
        title: "Liquidity Allocation",
        type: "donut",
        description: "How current liquidity is allocated.",
        data: [
          { label: "Operating", value: 54 },
          { label: "Reserve", value: 31 },
          { label: "Investment", value: 15 },
        ],
      },
    ],
    tables: [
      {
        title: "Upcoming Settlements",
        description: "Settlements due in the next 7 days.",
        columns: ["Reference", "Counterparty", "Amount", "Due Date", "Status"],
        rows: [
          { "Reference": "STL-7741", "Counterparty": "Vendor Consortium Ltd", "Amount": "₹1.2Cr", "Due Date": "2026-08-12", "Status": "Scheduled" },
          { "Reference": "STL-7745", "Counterparty": "APAC Treasury Pool", "Amount": "₹64L", "Due Date": "2026-08-13", "Status": "Scheduled" },
          { "Reference": "STL-7752", "Counterparty": "Bond Trustee", "Amount": "₹3.4Cr", "Due Date": "2026-08-15", "Status": "Pending approval" },
          { "Reference": "STL-7760", "Counterparty": "Intercompany — OpCo APAC", "Amount": "₹88L", "Due Date": "2026-08-17", "Status": "Scheduled" },
        ],
      },
    ],
  },
  {
    key: "service",
    title: "Customer service and operation",
    description: {
      heading: "Customer service workspace",
      content:
        "Handles inbound service requests, routes escalations to the right desk, and keeps operational SLAs visible so nothing slips through unnoticed.",
    },
    kpiSection: [
      { title: "Open Tickets", value: "318", unit: "tickets", change: "-5.2%" },
      { title: "Avg Resolution Time", value: "6.4", unit: "hrs", change: "-8.1%" },
      { title: "First Response Time", value: "12.3", unit: "min", change: "-14.6%" },
      { title: "CSAT Score", value: "4.4", unit: "/5", change: "+0.2" },
      { title: "SLA Compliance", value: "94.8", unit: "%", change: "+1.5%" },
      { title: "Escalations", value: "23", unit: "this wk", change: "+4 tickets" },
    ],
    charts: [
      {
        title: "Ticket Volume Trend",
        type: "line",
        description: "Inbound ticket volume across all channels by month.",
        xAxis: "Month",
        yAxis: "Tickets",
        data: [
          { label: "Mar", value: 1420 },
          { label: "Apr", value: 1360 },
          { label: "May", value: 1510 },
          { label: "Jun", value: 1290 },
          { label: "Jul", value: 1245 },
          { label: "Aug", value: 1180 },
        ],
      },
      {
        title: "Tickets by Channel",
        type: "bar",
        description: "Ticket volume broken down by intake channel.",
        xAxis: "Channel",
        yAxis: "Tickets",
        data: [
          { label: "Phone", value: 512 },
          { label: "Email", value: 340 },
          { label: "Chat", value: 228 },
          { label: "Branch", value: 100 },
        ],
      },
      {
        title: "Ticket Status",
        type: "donut",
        description: "Current status of all open and recently closed tickets.",
        data: [
          { label: "Resolved", value: 71 },
          { label: "In progress", value: 22 },
          { label: "Escalated", value: 7 },
        ],
      },
    ],
    tables: [
      {
        title: "Recent Escalations",
        description: "Tickets escalated in the last 48 hours.",
        columns: ["Ticket ID", "Customer", "Channel", "Priority", "Status"],
        rows: [
          { "Ticket ID": "SVC-88231", "Customer": "M. Kapoor", "Channel": "Phone", "Priority": "High", "Status": "In progress" },
          { "Ticket ID": "SVC-88244", "Customer": "T. Bose", "Channel": "Chat", "Priority": "Medium", "Status": "Awaiting customer" },
          { "Ticket ID": "SVC-88257", "Customer": "D'Souza & Co", "Channel": "Email", "Priority": "High", "Status": "In progress" },
          { "Ticket ID": "SVC-88261", "Customer": "R. Gupta", "Channel": "Branch", "Priority": "Low", "Status": "Resolved" },
        ],
      },
    ],
  },
];

export const getTeamDashboard = (key: string): TeamDashboardData | undefined =>
  TEAM_DASHBOARDS.find((d) => d.key === key);
