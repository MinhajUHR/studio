
// In a real app, this data would be fetched from a database.
// For now, we'll use mock data to simulate that.

export interface User {
  id: string;
  name: string;
  loginUsername?: string;
  password?: string;
  points: number;
  mobile: string;
  address: string;
  picture: string;
}

export interface AppData {
  todaysValue: number;
  totalBottlesCollected: number;
  activeUsersCount: number;
}

export interface WithdrawalRequest {
    date: string;
    amount: number;
    method: string;
    status: 'Done' | 'Processing';
}

const MOCK_USERS: User[] = [
    {
        id: 'user123',
        name: 'Jane Doe',
        points: 1572,
        mobile: '01700000000',
        address: '123 Green Rd, Dhaka',
        picture: ''
    },
    {
        id: 'user456',
        name: 'John Smith',
        points: 850,
        mobile: '01800000000',
        address: '456 Blue Ave, Chittagong',
        picture: ''
    },
];


const MOCK_APP_DATA: AppData = {
    todaysValue: 0.05,
    totalBottlesCollected: 58430,
    activeUsersCount: 253,
};

const MOCK_WITHDRAWAL_HISTORY: WithdrawalRequest[] = [
  {
    date: "2024-08-15",
    amount: 50.75,
    method: "bKash",
    status: "Done",
  },
  {
    date: "2024-09-01",
    amount: 120.0,
    method: "Bank Transfer",
    status: "Processing",
  },
  {
    date: "2024-07-20",
    amount: 35.5,
    method: "Nagad",
    status: "Done",
  },
];


// API functions to get the data
export async function getUserData(): Promise<User> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 50));
    // For now, return the first user as the "logged in" user
    return MOCK_USERS[0];
}

export async function getAllUsers(): Promise<User[]> {
    await new Promise(resolve => setTimeout(resolve, 50));
    return MOCK_USERS;
}

export async function addUser(user: User): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 50));
    MOCK_USERS.push(user);
    return user;
}


export async function getAppData(): Promise<AppData> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 50));
    return MOCK_APP_DATA;
}

export async function getWithdrawalHistory(): Promise<WithdrawalRequest[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 50));
    return MOCK_WITHDRAWAL_HISTORY;
}

export async function getDeliveryUsers() {
    await new Promise(resolve => setTimeout(resolve, 50));
     // Return a simplified list for the delivery form
    return MOCK_USERS.map(u => ({ id: u.id, name: u.name }));
}

// In a real app, these would update the database
export async function updateTodaysValue(newValue: number): Promise<AppData> {
    await new Promise(resolve => setTimeout(resolve, 100));
    MOCK_APP_DATA.todaysValue = newValue;
    return MOCK_APP_DATA;
}

export async function addCollectedBottles(userId: string, bottles: number) {
    console.log(`Adding ${bottles} bottles to user ${userId}`);
    await new Promise(resolve => setTimeout(resolve, 100));
    const user = MOCK_USERS.find(u => u.id === userId);
    if(user) {
        user.points += bottles;
    }
    return { success: true };
}
