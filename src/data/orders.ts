export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: { phoneId: string; phoneName: string; quantity: number; price: number }[];
  total: number;
  status: "pending" | "confirmed" | "completed";
  createdAt: string;
}

export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    userId: "user-1",
    customerName: "John Stone",
    customerPhone: "+855 12 345 678",
    customerAddress: "123 Main St, Phnom Penh",
    items: [
      { phoneId: "iphone-15-pro-max", phoneName: "iPhone 15 Pro Max", quantity: 1, price: 1199 },
    ],
    total: 1199,
    status: "pending",
    createdAt: "2026-02-10T10:30:00Z",
  },
  {
    id: "ORD-002",
    userId: "user-1",
    customerName: "John Stone",
    customerPhone: "+855 12 345 678",
    customerAddress: "123 Main St, Phnom Penh",
    items: [
      { phoneId: "samsung-s24-ultra", phoneName: "Samsung Galaxy S24 Ultra", quantity: 1, price: 1299 },
      { phoneId: "pixel-8-pro", phoneName: "Google Pixel 8 Pro", quantity: 1, price: 999 },
    ],
    total: 2298,
    status: "confirmed",
    createdAt: "2026-02-08T14:20:00Z",
  },
  {
    id: "ORD-003",
    userId: "user-2",
    customerName: "Jane Smith",
    customerPhone: "+855 98 765 432",
    customerAddress: "456 River Rd, Siem Reap",
    items: [
      { phoneId: "xiaomi-redmi-note-13", phoneName: "Xiaomi Redmi Note 13", quantity: 2, price: 199 },
    ],
    total: 398,
    status: "completed",
    createdAt: "2026-02-01T08:15:00Z",
  },
  {
    id: "ORD-004",
    userId: "user-3",
    customerName: "Bob Chan",
    customerPhone: "+855 77 123 456",
    customerAddress: "789 Market Ave, Battambang",
    items: [
      { phoneId: "oneplus-12", phoneName: "OnePlus 12", quantity: 1, price: 799 },
    ],
    total: 799,
    status: "pending",
    createdAt: "2026-02-12T16:45:00Z",
  },
  {
    id: "ORD-005",
    userId: "user-4",
    customerName: "Lisa Tan",
    customerPhone: "+855 16 789 012",
    customerAddress: "321 Palm Blvd, Phnom Penh",
    items: [
      { phoneId: "oppo-find-x7", phoneName: "OPPO Find X7 Ultra", quantity: 1, price: 999 },
      { phoneId: "iphone-se-2022", phoneName: "iPhone SE (2022)", quantity: 1, price: 429 },
    ],
    total: 1428,
    status: "confirmed",
    createdAt: "2026-02-05T12:00:00Z",
  },
];
