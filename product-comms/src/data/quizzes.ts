/**
 * Draft quizzes, one per live module, written from the guideline facts.
 * The product team replaces these with its own exam. Keep the shape: every
 * question has exactly one correct option index. Six to ten questions is a
 * good length; the pass mark is in `passMark`.
 */
export type Question = { q: string; options: string[]; answer: number; why?: string }
export type Quiz = { moduleId: string; title: string; passMark: number; questions: Question[]; draft?: boolean }

export const quizzes: Quiz[] = [
  {
    moduleId: "client-dashboard",
    title: "Client Dashboard exam",
    passMark: 70,
    draft: true,
    questions: [
      { q: "How far back can the Dashboard date picker look?", options: ["One month", "Three months", "Six months", "Twelve months"], answer: 2, why: "Six months back, and at most 31 days in one range." },
      { q: "Which widgets does the date filter change?", options: ["All widgets", "Only the order trend", "Average Transit Time, Average Fulfillment Time and Shipments", "Low Stock Alerts only"], answer: 2 },
      { q: "How many items appear in Low Stock Alerts?", options: ["Up to four", "Up to ten", "All of them", "Five"], answer: 0 },
      { q: "What is the default Order Stalled Alert threshold?", options: ["One hour", "Twelve hours", "24 hours", "48 hours"], answer: 2 },
      { q: "Who can change the alert thresholds?", options: ["Any user", "Superadmin, Admin and Client Admin", "Only Wayfindr Superadmin", "Only clients"], answer: 1 },
      { q: "How often are the top five SKUs ranked?", options: ["Daily", "Weekly", "Monthly", "Live"], answer: 1 },
    ],
  },
  {
    moduleId: "internal-admin-dashboard",
    title: "Internal Admin Dashboard exam",
    passMark: 70,
    draft: true,
    questions: [
      { q: "Which four numbers make up Global Metrics?", options: ["Orders, shipments, active clients, connected warehouses", "Orders, revenue, users, tickets", "Shipments, returns, clients, carriers", "Orders, SKUs, warehouses, countries"], answer: 0 },
      { q: "What does Daily Performance always compare?", options: ["This month with last month", "Today with yesterday", "The selected range with the previous one", "This week with last week"], answer: 1 },
      { q: "In which currency does the revenue ranking show each client?", options: ["USD", "EUR", "The client's own currency", "The warehouse currency"], answer: 2 },
      { q: "How long can a custom date range be?", options: ["7 days", "14 days", "30 days", "90 days"], answer: 2 },
      { q: "Which regions appear in Regional Activity?", options: ["North America, Europe, Asia-Pacific", "EMEA, APAC, LATAM", "UK, EU, US", "By country"], answer: 0 },
    ],
  },
  {
    moduleId: "internal-analytics",
    title: "Internal Analytics exam",
    passMark: 70,
    draft: true,
    questions: [
      { q: "Which three tabs make up Internal Analytics?", options: ["Alert, Ops Analytics, CS Analytics", "Orders, Shipments, Tickets", "Clients, Warehouses, Carriers", "Reports, Notifications, Online"], answer: 0 },
      { q: "When is an order marked Critical?", options: ["Any order older than one day", "Created past the client's stalled threshold, or In Progress for more than 24 hours", "Cancelled orders", "Orders without a SKU"], answer: 1 },
      { q: "Who can export results?", options: ["Everyone", "Superadmin and Admin", "Clients", "Managers only"], answer: 1 },
      { q: "What is the default range in CS Analytics?", options: ["Today", "Last 7 days", "Last 31 days", "Last 6 months"], answer: 1 },
      { q: "What did Internal Analytics replace?", options: ["The client dashboard", "Grafana monitoring and manual Zendesk analysis", "Jira", "The warehouse system"], answer: 1 },
    ],
  },
  {
    moduleId: "storefront-integration",
    title: "Storefront Integration exam",
    passMark: 70,
    draft: true,
    questions: [
      { q: "How does a new client start registration?", options: ["With an invitation code sent by email", "By calling support", "Through the Shopify app store only", "With a shared password"], answer: 0 },
      { q: "Which platforms can clients connect today?", options: ["Shopify and WooCommerce", "Amazon and eBay", "Magento and BigCommerce", "Any platform"], answer: 0 },
      { q: "What does WooCommerce need in the Connect Store form?", options: ["Only the store URL", "Store Name, URL, Consumer Key and Consumer Secret", "A Shopify access token", "An invitation code"], answer: 1 },
      { q: "Which actions are available on a store?", options: ["Configure, Manual Sync, Pause Sync, Remove Store", "Delete only", "Archive and restore", "Rename and move"], answer: 0 },
      { q: "Which two toggles are in store configuration?", options: ["Order Hold and Allow Back Orders", "Auto Refund and Auto Cancel", "Dark Mode and Notifications", "Sync Orders and Sync Inventory"], answer: 0 },
    ],
  },
  {
    moduleId: "global-freight",
    title: "Global Freight exam",
    passMark: 70,
    draft: true,
    questions: [
      { q: "Who can create a freight booking?", options: ["Any client user", "Wayfindr Admin and Superadmin", "The supplier", "Client Admin"], answer: 1 },
      { q: "A booking can hold several purchase orders if...", options: ["They are all from the same supplier", "They ship by air", "They are in Draft", "They share a consignee"], answer: 0 },
      { q: "How does a supplier confirm a booking?", options: ["By logging in to Bundle", "Through a one-time email link that expires after seven days", "By phone", "In the client app"], answer: 1 },
      { q: "Which transport modes are supported?", options: ["Air, Sea FCL, Sea LCL, Road", "Air and Sea only", "Road and Rail", "Courier only"], answer: 0 },
      { q: "When is a quantity difference flagged red?", options: ["Any difference", "More than 5% from the ordered quantity", "More than 50 units", "Never"], answer: 1 },
      { q: "In which status can a PO be edited?", options: ["Any status", "Approved", "Draft", "Shipped"], answer: 2 },
      { q: "How many shipment statuses are there?", options: ["Four", "Six", "Ten", "Twelve"], answer: 2 },
    ],
  },
  {
    moduleId: "inventory-management",
    title: "Inventory Management exam",
    passMark: 70,
    draft: true,
    questions: [
      { q: "What must be enabled for a client to see the new module?", options: ["The Inventory V2 feature flag", "A paid plan", "Shopify", "A warehouse in Europe"], answer: 0 },
      { q: "Who owns physical stock quantities?", options: ["Bundle", "The warehouse management system", "The client", "The carrier"], answer: 1 },
      { q: "What is the default Low stock threshold?", options: ["10", "25", "50", "100"], answer: 2 },
      { q: "How is negative stock shown?", options: ["As a negative number", "As zero", "As Unknown", "Hidden"], answer: 1 },
      { q: "What happens to a manual stock correction at the next warehouse sync?", options: ["It is kept", "It is overwritten", "It blocks the sync", "It is emailed to the client"], answer: 1 },
      { q: "Which SKU types exist?", options: ["Standard and Kit", "Simple and Variable", "Parent and Child", "Local and Global"], answer: 0 },
    ],
  },
]

export const quizFor = (moduleId: string) => quizzes.find((q) => q.moduleId === moduleId)
