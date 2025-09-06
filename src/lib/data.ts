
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
  totalBankBalance: number;
}

export interface WithdrawalRequest {
    id: string;
    userId: string;
    userName: string;
    date: string;
    amount: number;
    method: string;
    status: 'Done' | 'Processing';
    accountInfo: {
        bkashNumber?: string;
        nagadNumber?: string;
        bankName?: string;
        branchName?: string;
        accountNumber?: string;
    }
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
    activeUsersCount: 2,
    totalBankBalance: 150000,
};

let MOCK_WITHDRAWAL_HISTORY: WithdrawalRequest[] = [
  {
    id: 'wr-1',
    userId: 'user123',
    userName: 'Jane Doe',
    date: "2024-09-01",
    amount: 120.0,
    method: "Bank Transfer",
    status: "Processing",
    accountInfo: {
      bankName: 'City Bank',
      branchName: 'Gulshan',
      accountNumber: '123456789'
    }
  },
  {
    id: 'wr-2',
    userId: 'user456',
    userName: 'John Smith',
    date: "2024-08-15",
    amount: 50.75,
    method: "bKash",
    status: "Done",
    accountInfo: {
        bkashNumber: '01800000000'
    }
  },
  {
    id: 'wr-3',
    userId: 'user123',
    userName: 'Jane Doe',
    date: "2024-07-20",
    amount: 35.5,
    method: "Nagad",
    status: "Done",
    accountInfo: {
        nagadNumber: '01700000000'
    }
  },
];


// API functions to get the data
export async function getUserData(userId: string = 'user123'): Promise<User> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 50));
    // For now, return the first user as the "logged in" user unless specified
    const user = MOCK_USERS.find(u => u.id === userId) || MOCK_USERS[0];
    return user;
}

export async function getAllUsers(): Promise<User[]> {
    await new Promise(resolve => setTimeout(resolve, 50));
    return MOCK_USERS;
}

export async function addUser(user: User): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 50));
    MOCK_USERS.push(user);
    MOCK_APP_DATA.activeUsersCount = MOCK_USERS.length;
    return user;
}

export async function updateUser(userId: string, updatedData: Partial<User>): Promise<User | null> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const userIndex = MOCK_USERS.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        MOCK_USERS[userIndex] = { ...MOCK_USERS[userIndex], ...updatedData };
        return MOCK_USERS[userIndex];
    }
    return null;
}


export async function getAppData(): Promise<AppData> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 50));
    // Recalculate totals
    MOCK_APP_DATA.activeUsersCount = MOCK_USERS.length;
    return MOCK_APP_DATA;
}

export async function getWithdrawalHistory(userId?: string): Promise<WithdrawalRequest[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 50));
    if (userId) {
        return MOCK_WITHDRAWAL_HISTORY.filter(w => w.userId === userId);
    }
    return MOCK_WITHDRAWAL_HISTORY;
}

export async function addWithdrawalRequest(requestData: Omit<WithdrawalRequest, 'id' | 'status' | 'date'>) {
    await new Promise(resolve => setTimeout(resolve, 100));
    const newRequest: WithdrawalRequest = {
        ...requestData,
        id: `wr-${Date.now()}`,
        status: 'Processing',
        date: new Date().toISOString().split('T')[0], // a YYYY-MM-DD string
    };
    // Add to the beginning of the array
    MOCK_WITHDRAWAL_HISTORY.unshift(newRequest);
    return newRequest;
}

export async function approveWithdrawalRequest(requestId: string): Promise<WithdrawalRequest | null> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const request = MOCK_WITHDRAWAL_HISTORY.find(r => r.id === requestId);
    if(request) {
        request.status = 'Done';
        return request;
    }
    return null;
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

export async function updateBankBalance(newBalance: number): Promise<AppData> {
    await new Promise(resolve => setTimeout(resolve, 100));
    MOCK_APP_DATA.totalBankBalance = newBalance;
    return MOCK_APP_DATA;
}

export async function addCollectedBottles(userId: string, bottles: number) {
    console.log(`Adding ${bottles} bottles to user ${userId}`);
    await new Promise(resolve => setTimeout(resolve, 100));
    const user = MOCK_USERS.find(u => u.id === userId);
    if(user) {
        user.points += bottles;
    }
    // Update total collected bottles
    MOCK_APP_DATA.totalBottlesCollected += bottles;
    return { success: true };
}
