export const customers = [
  { name: "Aamir Khan", phone: "+91 98765 00010", email: "aamir@example.com", address: "Mumbai" },
  { name: "Sara Lee", phone: "+91 98765 00011", email: "sara@example.com", address: "Delhi" },
  { name: "Rahul Dev", phone: "+91 98765 00012", email: "rahul@example.com", address: "Bengaluru" }
];

export const deliveryBoys = [
  { name: "Ravi Kumar", phone: "+91 99999 001", vehicleNumber: "MH 12 AB 1234", activeStatus: true },
  { name: "Imran Khan", phone: "+91 99999 002", vehicleNumber: "DL 05 CQ 4455", activeStatus: true },
  { name: "Mohit S", phone: "+91 99999 003", vehicleNumber: "KA 01 ZZ 0999", activeStatus: false }
];

export const orders = [
  {
    orderNumber: "DI-1021",
    customer: "Aamir Khan",
    cylinderType: "Medium",
    unitPrice: 920,
    quantity: 2,
    totalAmount: 1840,
    paymentMethod: "COD",
    paymentStatus: "Pending",
    orderStatus: "Assigned",
    assignedDeliveryBoy: "Ravi Kumar",
    deliveryDate: "Today 5:00 PM"
  },
  {
    orderNumber: "DI-1022",
    customer: "Sara Lee",
    cylinderType: "Large",
    unitPrice: 1250,
    quantity: 1,
    totalAmount: 1250,
    paymentMethod: "Online",
    paymentStatus: "Paid",
    orderStatus: "Out for Delivery",
    assignedDeliveryBoy: "Imran Khan",
    deliveryDate: "Today 6:00 PM"
  },
  {
    orderNumber: "DI-1023",
    customer: "Rahul Dev",
    cylinderType: "Small",
    unitPrice: 640,
    quantity: 3,
    totalAmount: 1920,
    paymentMethod: "COD",
    paymentStatus: "Pending",
    orderStatus: "Admin Reviewing",
    assignedDeliveryBoy: "Unassigned",
    deliveryDate: "Tomorrow"
  }
];

export const analyticsData = {
  dailyRevenue: [
    { day: "Mon", value: 11000 },
    { day: "Tue", value: 14200 },
    { day: "Wed", value: 9800 },
    { day: "Thu", value: 16700 },
    { day: "Fri", value: 15200 },
    { day: "Sat", value: 18900 },
    { day: "Sun", value: 12000 }
  ],
  monthlyRevenue: [
    { month: "Jan", value: 210000 },
    { month: "Feb", value: 188000 },
    { month: "Mar", value: 223000 },
    { month: "Apr", value: 205000 },
    { month: "May", value: 240000 },
    { month: "Jun", value: 256000 }
  ],
  cylinderDemand: [
    { type: "Small", value: 420 },
    { type: "Medium", value: 680 },
    { type: "Large", value: 520 }
  ]
};

export const deliveries = [
  {
    orderNumber: "DI-1021",
    address: "Bandra West, Mumbai",
    customer: "Aamir Khan",
    status: "Assigned",
    paymentStatus: "Pending",
    phone: "+91 98765 00010"
  },
  {
    orderNumber: "DI-1022",
    address: "Khan Market, Delhi",
    customer: "Sara Lee",
    status: "Out for Delivery",
    paymentStatus: "Paid",
    phone: "+91 98765 00011"
  }
];

