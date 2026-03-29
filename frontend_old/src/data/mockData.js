
// Mock UUID generator
const uuid = () => crypto.randomUUID();

const CHURCH_ID = "c1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d";
const USER_ID = "u1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d";

export const CURRENT_USER = {
  id: USER_ID,
  church_id: CHURCH_ID,
  name: "Pastor John",
  email: "john@gracecommunity.co.za",
  role: "Church Admin",
  churchName: "Grace Community Church" // Helper field for UI
};

export const CHURCHES = [
  {
    id: CHURCH_ID,
    name: "Grace Community Church",
    address: "123 Main St, Soweto",
    email: "contact@gracecommunity.co.za",
    phone: "011 123 4567",
    logo_url: "https://via.placeholder.com/150",
    created_at: "2024-01-01T00:00:00Z"
  }
];

export const MEMBERS = [
  {
    id: uuid(),
    church_id: CHURCH_ID,
    first_name: "Thabo",
    last_name: "Molefe",
    email: "thabo.molefe@example.com",
    phone: "082 123 4567",
    address: "123 Main St, Soweto", // Not in schema but UI might need it? Schema says members: first_name, last_name, phone, email, gender, dob, status. Address is missing in schema but usually needed. Will keep for now or strictly follow schema? Schema says "Follow schema strictly". Removing address to be safe or assuming it's omitted for brevity?  Product Desc had Address. Tech context doesn't. Tech context says "Follow schema strictly". I will comment it out or remove.
    // address: "123 Main St, Soweto", 
    membership_status: "Member", // Schema: membership_status
    date_of_birth: "1985-05-15",
    gender: "Male",
    created_at: "2024-01-15T10:00:00Z"
  },
  {
    id: uuid(),
    church_id: CHURCH_ID,
    first_name: "Sarah",
    last_name: "Nkosi",
    email: "sarah.nkosi@example.com",
    phone: "071 987 6543",
    membership_status: "Leader", // Mapped from 'Leader'
    date_of_birth: "1990-08-20",
    gender: "Female",
    created_at: "2023-11-20T10:00:00Z"
  },
  {
    id: uuid(),
    church_id: CHURCH_ID,
    first_name: "David",
    last_name: "Smit",
    email: "david.smit@example.com",
    phone: "083 555 1234",
    membership_status: "Visitor",
    date_of_birth: "1975-02-10",
    gender: "Male",
    created_at: "2024-02-10T10:00:00Z"
  },
  {
    id: uuid(),
    church_id: CHURCH_ID,
    first_name: "Lerato",
    last_name: "Khumalo",
    email: "lerato.k@example.com",
    phone: "060 111 2222",
    membership_status: "Member",
    date_of_birth: "1995-12-05",
    gender: "Female",
    created_at: "2024-01-05T10:00:00Z"
  },
  {
    id: uuid(),
    church_id: CHURCH_ID,
    first_name: "Michael",
    last_name: "Johnson",
    email: "mj@example.com",
    phone: "072 333 4444",
    membership_status: "Member",
    date_of_birth: "1988-06-30",
    gender: "Male",
    created_at: "2023-12-01T10:00:00Z"
  }
];

export const EVENTS = [
  {
    id: uuid(),
    church_id: CHURCH_ID,
    name: "Sunday Service",
    event_date: "2024-02-11T09:00:00Z",
    type: "Sunday", // Schema: type
    created_at: "2024-01-01T00:00:00Z"
  },
  {
    id: uuid(),
    church_id: CHURCH_ID,
    name: "Midweek Prayer",
    event_date: "2024-02-14T18:00:00Z",
    type: "Prayer",
    created_at: "2024-01-01T00:00:00Z"
  }
];

// Need to match Members to IDs for data integrity in mock
const memberIds = MEMBERS.map(m => m.id);
const eventIds = EVENTS.map(e => e.id);

export const ATTENDANCE = [
  {
    id: uuid(),
    church_id: CHURCH_ID,
    event_id: eventIds[0],
    member_id: memberIds[0],
    status: "Present",
    created_at: "2024-02-11T09:00:00Z"
  },
  {
    id: uuid(),
    church_id: CHURCH_ID,
    event_id: eventIds[0],
    member_id: memberIds[1],
    status: "Present",
    created_at: "2024-02-11T09:00:00Z"
  },
  {
    id: uuid(),
    church_id: CHURCH_ID,
    event_id: eventIds[0],
    member_id: memberIds[2],
    status: "Absent",
    created_at: "2024-02-11T09:00:00Z"
  }
];

export const DONATIONS = [
  {
    id: uuid(),
    church_id: CHURCH_ID,
    member_id: memberIds[0], // Thabo
    amount: 1500.00,
    category: "Tithe",
    donation_date: "2024-02-11T09:30:00Z",
    payment_method: "EFT",
    recorded_by: USER_ID,
    created_at: "2024-02-11T10:00:00Z"
  },
  {
    id: uuid(),
    church_id: CHURCH_ID,
    member_id: memberIds[1], // Sarah
    amount: 200.00,
    category: "Offering",
    donation_date: "2024-02-11T09:35:00Z",
    payment_method: "Cash",
    recorded_by: USER_ID,
    created_at: "2024-02-11T10:00:00Z"
  },
  {
    id: uuid(),
    church_id: CHURCH_ID,
    member_id: memberIds[3], // Lerato
    amount: 500.00,
    category: "Special", // Schema: category
    donation_date: "2024-02-14T18:30:00Z",
    payment_method: "EFT",
    recorded_by: USER_ID,
    created_at: "2024-02-14T19:00:00Z"
  }
];

// Helper to calculate mock stats dynamically
export const STATS = {
  totalMembers: MEMBERS.length,
  attendanceThisWeek: ATTENDANCE.filter(a => a.status === 'Present').length, // Simplistic
  totalGivingThisMonth: DONATIONS.reduce((acc, curr) => acc + curr.amount, 0)
};
