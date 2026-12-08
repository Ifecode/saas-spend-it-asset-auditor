export const CURRENCIES = {
  USD: { code: "USD", symbol: "$", label: "USD ($)", rateFromUsd: 1, locale: "en-US", decimals: 0 },
  NGN: { code: "NGN", symbol: "₦", label: "NGN (₦)", rateFromUsd: 1550, locale: "en-NG", decimals: 0 },
  GBP: { code: "GBP", symbol: "£", label: "GBP (£)", rateFromUsd: 0.79, locale: "en-GB", decimals: 0 },
  EUR: { code: "EUR", symbol: "€", label: "EUR (€)", rateFromUsd: 0.92, locale: "de-DE", decimals: 0 }
};

export const INITIAL_SUBSCRIPTIONS = [
  {
    id: "sub-m365",
    name: "Microsoft 365 Business Standard",
    category: "Productivity & Identity",
    department: "All Staff",
    licensedSeats: 56,
    activeSeats: 50,
    unitCostUsd: 12.5,
    renewalDate: "2026-12-28",
    notes: "6 former-contractor mailboxes still licensed after Q4 offboarding."
  },
  {
    id: "sub-adobe",
    name: "Adobe Creative Cloud All Apps",
    category: "Design & Media",
    department: "Marketing",
    licensedSeats: 7,
    activeSeats: 3,
    unitCostUsd: 59.99,
    renewalDate: "2027-01-09",
    notes: "4 infrequent users only open Acrobat PDFs; eligible for Reader/Acrobat downgrade."
  },
  {
    id: "sub-freshdesk",
    name: "Freshdesk Growth",
    category: "ITSM & Support",
    department: "IT Operations",
    licensedSeats: 12,
    activeSeats: 10,
    unitCostUsd: 18,
    renewalDate: "2027-01-22",
    notes: "2 trial reviewer seats never reassigned after Q3 workflow rollout."
  },
  {
    id: "sub-jira",
    name: "Jira Service Management",
    category: "ITSM & Engineering",
    department: "IT Operations",
    licensedSeats: 18,
    activeSeats: 16,
    unitCostUsd: 21,
    renewalDate: "2027-02-04",
    notes: "2 seasonal UAT coordinator seats idle for 45 days."
  },
  {
    id: "sub-zoom",
    name: "Zoom Workplace Pro",
    category: "Video Conferencing",
    department: "Operations",
    licensedSeats: 24,
    activeSeats: 14,
    unitCostUsd: 15.99,
    renewalDate: "2026-12-30",
    notes: "Redundant against Microsoft Teams licenses for 10 internal staff."
  },
  {
    id: "sub-caseware",
    name: "CaseWare Working Papers",
    category: "Audit & Tax Compliance",
    department: "Finance",
    licensedSeats: 18,
    activeSeats: 17,
    unitCostUsd: 42,
    renewalDate: "2027-03-15",
    notes: "1 unallocated seat reserved for upcoming audit associate."
  },
  {
    id: "sub-docusign",
    name: "DocuSign Business Pro",
    category: "Document Workflows",
    department: "Operations",
    licensedSeats: 10,
    activeSeats: 5,
    unitCostUsd: 40,
    renewalDate: "2027-01-16",
    notes: "5 view-only staff hold full sender licenses instead of free viewer seats."
  },
  {
    id: "sub-slack",
    name: "Slack Pro",
    category: "Messaging",
    department: "Marketing",
    licensedSeats: 15,
    activeSeats: 11,
    unitCostUsd: 8.75,
    renewalDate: "2027-02-19",
    notes: "4 external partner channels can shift to free single-channel guest seats."
  },
  {
    id: "sub-notion",
    name: "Notion Plus",
    category: "Knowledge Base",
    department: "Operations",
    licensedSeats: 32,
    activeSeats: 22,
    unitCostUsd: 10,
    renewalDate: "2027-01-12",
    notes: "10 read-only staff provisioned with paid member seats."
  },
  {
    id: "sub-gworkspace",
    name: "Google Workspace Business Starter",
    category: "Collaboration & Archive",
    department: "Finance",
    licensedSeats: 14,
    activeSeats: 13,
    unitCostUsd: 7,
    renewalDate: "2027-04-02",
    notes: "1 shared vendor mailbox pending conversion to a collaborative inbox."
  }
];

export const INITIAL_ASSETS = [
  {
    id: "ast-01",
    tag: "IT-LAP-001",
    name: "Lenovo ThinkPad T14 Gen 4",
    category: "Laptop",
    assignee: "Tunde Bakare",
    department: "Finance",
    status: "Assigned",
    warrantyDate: "2028-02-15",
    valueUsd: 1150
  },
  {
    id: "ast-02",
    tag: "IT-LAP-004",
    name: "Apple MacBook Air M3 13\"",
    category: "Laptop",
    assignee: "Chidinma Okafor",
    department: "Marketing",
    status: "Assigned",
    warrantyDate: "2027-09-20",
    valueUsd: 1299
  },
  {
    id: "ast-03",
    tag: "IT-LAP-007",
    name: "Dell Latitude 5440",
    category: "Laptop",
    assignee: "Former Contractor (Exit 2026-11)",
    department: "Operations",
    status: "Offboarding Reclaim",
    warrantyDate: "2027-06-11",
    valueUsd: 980
  },
  {
    id: "ast-04",
    tag: "IT-LAP-011",
    name: "HP EliteBook 840 G9",
    category: "Laptop",
    assignee: "Adebayo Musa (Left Q4)",
    department: "Finance",
    status: "Offboarding Reclaim",
    warrantyDate: "2026-12-29",
    valueUsd: 940
  },
  {
    id: "ast-05",
    tag: "IT-LAP-014",
    name: "Lenovo ThinkPad X1 Carbon",
    category: "Laptop",
    assignee: "IT Stockroom Shelf A",
    department: "IT Operations",
    status: "In Stock",
    warrantyDate: "2028-04-10",
    valueUsd: 1450
  },
  {
    id: "ast-06",
    tag: "IT-MON-019",
    name: "Dell UltraSharp U2723QE 27\"",
    category: "Monitor",
    assignee: "Ifeoluwa Aluko",
    department: "IT Operations",
    status: "Assigned",
    warrantyDate: "2027-11-30",
    valueUsd: 520
  },
  {
    id: "ast-07",
    tag: "IT-NET-003",
    name: "Ubiquiti UniFi Dream Machine Pro",
    category: "Network",
    assignee: "Lagos HQ Server Rack",
    department: "IT Operations",
    status: "Assigned",
    warrantyDate: "2027-01-18",
    valueUsd: 380
  },
  {
    id: "ast-08",
    tag: "IT-LAP-018",
    name: "HP ProBook 450 G8",
    category: "Laptop",
    assignee: "Kemi Adeyemi",
    department: "Finance",
    status: "Warranty Expiring",
    warrantyDate: "2027-01-05",
    valueUsd: 780
  },
  {
    id: "ast-09",
    tag: "IT-SEC-006",
    name: "YubiKey 5C NFC Hardware Bundle (x5)",
    category: "Mobile / MFA",
    assignee: "Admin & Finance Privileged Accounts",
    department: "IT Operations",
    status: "Assigned",
    warrantyDate: "2029-01-01",
    valueUsd: 275
  },
  {
    id: "ast-10",
    tag: "IT-LAP-022",
    name: "Dell Latitude 7430",
    category: "Laptop",
    assignee: "Vendor RMA Service Desk",
    department: "Operations",
    status: "In Repair",
    warrantyDate: "2027-01-14",
    valueUsd: 1100
  },
  {
    id: "ast-11",
    tag: "IT-MON-024",
    name: "LG 29\" Ultrawide Display",
    category: "Monitor",
    assignee: "IT Stockroom Shelf B",
    department: "IT Operations",
    status: "In Stock",
    warrantyDate: "2027-08-22",
    valueUsd: 310
  },
  {
    id: "ast-12",
    tag: "IT-NET-008",
    name: "MikroTik hEX S Gigabit Router",
    category: "Network",
    assignee: "Backup Failover Kit",
    department: "IT Operations",
    status: "Warranty Expiring",
    warrantyDate: "2027-01-25",
    valueUsd: 140
  }
];
