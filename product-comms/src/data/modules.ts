/**
 * Bundle modules as taught in the Product Education area. Summaries and facts
 * come from the Bundle 2.0 guidelines in the Confluence Guest space.
 * Each video plays inside its module: add the YouTube ID, title and length to
 * `videos` and save a thumbnail under public/video/thumbs.
 */
/** A YouTube video. Its thumbnail is public/video/thumbs/<id>.jpg. */
export type Video = { id: string; label: string; length: string }

export type Module = {
  id: string
  name: string
  tagline: string
  summary: string
  audience: "Clients" | "Internal" | "Clients and internal"
  status: "Live" | "In development" | "Planned"
  guidelineUrl: string
  videos?: Video[]
  googleFormUrl?: string
  facts: string[]
}

export const modules: Module[] = [
  {
    id: "client-dashboard",
    name: "Client Dashboard",
    tagline: "A client's homepage in Bundle 2.0.",
    summary:
      "The Dashboard shows today's orders and dispatches, transit and fulfillment performance, a seven-day order trend, the top five SKUs, low-stock alerts and stalled orders. Clients set their own stalled-order and low-stock thresholds in Settings.",
    audience: "Clients and internal",
    status: "Live",
    guidelineUrl: "https://wayfindr.atlassian.net/wiki/spaces/GS/pages/146243624",
    videos: [
      { id: "t7MTlWfZKUg", label: "Monitor Operations and Manage Alerts", length: "1:34" },
    ],
    facts: [
      "The date picker looks back at most six months and covers at most 31 days.",
      "The date filter only changes Average Transit Time, Average Fulfillment Time and Shipments.",
      "Top five SKUs are ranked weekly with a percentage change against last week.",
      "Low Stock Alerts and Orders That Need Attention each show up to four items.",
      "The stalled-order widget only fills when the Order Has Not Been Fulfilled notification is on.",
      "Defaults: Order Stalled Alert 24 hours (minimum one hour), Low Stock Alert 50 units (minimum one).",
      "Only Superadmin, Admin and Client Admin can change thresholds.",
    ],
  },
  {
    id: "internal-admin-dashboard",
    name: "Internal Admin Dashboard",
    tagline: "The whole platform on one screen for the Wayfindr team.",
    summary:
      "Totals across every client and warehouse, top clients by activity and revenue, today against yesterday for operations and errors, and order share by region. Most sections follow the date picker.",
    audience: "Internal",
    status: "Live",
    guidelineUrl: "https://wayfindr.atlassian.net/wiki/spaces/GS/pages/124846108",
    facts: [
      "Global Metrics are four numbers: total orders, total shipments, active clients and connected warehouses.",
      "The default range is the current month up to the latest completed hour.",
      "Client Activity lists the top five clients by orders, user logins and delivered shipments.",
      "Daily Performance always compares today with yesterday and ignores the date picker.",
      "The revenue ranking shows each client in its own currency, with no conversion.",
      "Regional Activity splits orders into North America, Europe and Asia-Pacific.",
      "A custom range covers at most 30 days; the end date is exclusive.",
    ],
  },
  {
    id: "internal-analytics",
    name: "Internal Analytics",
    tagline: "Alerts, the order pipeline and support metrics across all clients.",
    summary:
      "Three tabs inside the Dashboard: Alert, Ops Analytics and CS Analytics. The internal team can watch stalled and anomalous orders, the order pipeline and shipments, and Zendesk support metrics, then export the results. It replaces Grafana monitoring and manual Zendesk analysis.",
    audience: "Internal",
    status: "Live",
    guidelineUrl: "https://wayfindr.atlassian.net/wiki/spaces/GS/pages/174784625",
    facts: [
      "When enabled, the three tabs replace the standard Analytics, Reports, Notifications and Online tabs.",
      "The Alert tab has Orders Needing Attention, Anomaly Orders and Push Order Failure Rate cards.",
      "An order is Critical when it is Created past the client's stalled threshold or In Progress for more than 24 hours.",
      "Pipeline statuses are Created, In Progress, Pending, Cancelled and Finalised, with age buckets from zero to four or more days.",
      "CS Analytics defaults to the last seven days, covers at most 31 days and looks back six months.",
      "Export is for Superadmin and Admin only: tabs export XLSX, the Alert drill-down exports CSV up to 10,000 rows.",
    ],
  },
  {
    id: "storefront-integration",
    name: "Storefront Integration",
    tagline: "Clients connect Shopify or WooCommerce on their own.",
    summary:
      "A new client registers with an invitation code, then connects Shopify or WooCommerce stores from the Stores menu. Each store has its own configuration, sync logs and actions such as manual sync, pause and remove.",
    audience: "Clients and internal",
    status: "Live",
    guidelineUrl: "https://wayfindr.atlassian.net/wiki/spaces/GS/pages/108888083",
    videos: [
      { id: "351BlJxh_xE", label: "Connect a WooCommerce Store", length: "0:44" },
      { id: "uPtBv_4SLhg", label: "Store Configuration", length: "0:36" },
    ],
    facts: [
      "An invitation code arrives by email and works once per registration.",
      "Shopify connects through Get The App; WooCommerce through the Connect Store form with a Consumer Key and Secret.",
      "The store list shows Active or Inactive, the type, URL, last order and inventory sync, a masked access token and the last ten sync logs.",
      "Store actions are Configure, Manual Sync, Pause Sync and Remove Store.",
      "Configuration toggles are Order Hold and Allow Back Orders, plus Country Filtering.",
      "WooCommerce keys are generated under WooCommerce, Settings, Advanced, REST API keys.",
    ],
  },
  {
    id: "global-freight",
    name: "Global Freight",
    tagline: "Purchase orders and the freight shipments that deliver them.",
    summary:
      "Overview, Purchase Orders and Freight Shipments in one module. Create a PO, create a booking, the supplier confirms, the client approves, the shipment is prepared, shipped, arrives and is delivered.",
    audience: "Clients and internal",
    status: "Live",
    guidelineUrl: "https://wayfindr.atlassian.net/wiki/spaces/GS/pages/162856964",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeaBLKwTlo5vOxLpbta8edEQNyTCSkEzVO7dq_ZexyOI3h6PQ/viewform",
    videos: [
      { id: "SixeDeuxxUM", label: "Chapter 1: The Concepts", length: "2:23" },
      { id: "qJ96ZWDbrOc", label: "Chapter 2: Purchase Orders", length: "3:06" },
      { id: "B5ji4gHqLJM", label: "Chapter 3: Freight Shipment", length: "5:22" },
    ],
    facts: [
      "Only Wayfindr Admin and Superadmin create bookings, through a five-step wizard.",
      "A booking can hold several POs, but all from the same supplier.",
      "Transport modes are Air, Sea FCL, Sea LCL and Road.",
      "Suppliers need no Bundle login: a one-time email link expires after seven days.",
      "An actual quantity more than 5% away from the ordered quantity is flagged red.",
      "A PO can only be edited in Draft. Bulk uploads take CSV or XLSX up to 10 MB.",
      "Ten shipment statuses: Draft, Submitted to Supplier, Pending Approval, Approved, Rejected, Ready to Ship, Shipped, Arrived, On Hold, Delivered.",
    ],
  },
  {
    id: "inventory-management",
    name: "Inventory Management",
    tagline: "Products and stock across every warehouse in one view.",
    summary:
      "Products, Stock and Adjustment tabs plus a detail page per SKU. Bundle owns the item master and the warehouse system owns physical quantities, so every quantity change is traceable in the adjustment ledger.",
    audience: "Clients and internal",
    status: "Live",
    guidelineUrl: "https://wayfindr.atlassian.net/wiki/spaces/GS/pages/194380978",
    videos: [
      { id: "FwXmiCTEvJo", label: "Inventory Management V2", length: "5:48" },
    ],
    facts: [
      "The module needs the Inventory V2 feature flag per client; otherwise the old single list shows.",
      "SKU detail has six tabs: Overview, Stock and Sync, Batches, Serials, Orders, Adjustment.",
      "SKU types are Standard and Kit; kit components must exist in the selected warehouses.",
      "Stock health is In Stock, Low (50 or fewer by default, per client), Sold Out or Unknown.",
      "Negative stock is never shown; it displays as zero.",
      "Manual stock corrections are internal-admin only and are overwritten by the next warehouse sync.",
      "Sync cadence depends on the connector: hourly for most, some every 30 minutes or three hours.",
    ],
  },
  {
    id: "order-management-v2",
    name: "Order Management V2",
    tagline: "Multi-warehouse fulfillment and partial fulfillment.",
    summary:
      "The next version of orders in Bundle 2.0: route one order across several warehouses and fulfil it in parts. In bug fixing now, with a pilot client planned.",
    audience: "Clients and internal",
    status: "In development",
    guidelineUrl: "https://wayfindr.atlassian.net/wiki/spaces/GS/overview",
    videos: [
      { id: "Cq5L-sj2FzM", label: "Order Management V2", length: "5:01" },
    ],
    facts: [
      "Multi-warehouse fulfillment is the top-ranked item in the FY27 prioritization.",
      "Partial fulfillment is ranked second.",
    ],
  },
  {
    id: "shipment-management",
    name: "Shipment Management V2",
    tagline: "Shipments, tracking and exceptions in the new design.",
    summary: "The shipment list and detail pages rebuilt for Bundle 2.0, with end-to-end testing planned once Order Management V2 is out.",
    audience: "Clients and internal",
    status: "In development",
    guidelineUrl: "https://wayfindr.atlassian.net/wiki/spaces/GS/overview",
    facts: ["Shipment statuses in Bundle map from carrier tracking tags: Created, In Transit, Delivered, Exception, Received."],
  },
]

export const liveModules = modules.filter((m) => m.status === "Live")
