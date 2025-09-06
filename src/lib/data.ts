
// In a real app, this data would be fetched from a database.
// For this demo, we use localStorage to simulate persistence.

export interface User {
  id: string;
  name: string;
  loginUsername: string; // The username they use to log in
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

const INITIAL_MOCK_USERS: User[] = [
    {
        id: 'user123',
        name: 'Jane Doe',
        loginUsername: 'user',
        password: 'userpass',
        points: 1572,
        mobile: '01700000000',
        address: '123 Green Rd, Dhaka',
        picture: ''
    },
    {
        id: 'user456',
        name: 'John Smith',
        loginUsername: 'delivery',
        password: 'deliverypass',
        points: 850,
        mobile: '01800000000',
        address: '456 Blue Ave, Chittagong',
        picture: ''
    },
];


const INITIAL_MOCK_APP_DATA: AppData = {
    todaysValue: 0.05,
    totalBottlesCollected: 58430,
    activeUsersCount: 2,
    totalBankBalance: 150000,
};

let INITIAL_MOCK_WITHDRAWAL_HISTORY: WithdrawalRequest[] = [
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

// Helper functions to interact with localStorage
function getStoredData<T>(key: string, initialData: T): T {
    if (typeof window === 'undefined') return initialData;
    try {
        const item = window.localStorage.getItem(key);
        if (item) {
            return JSON.parse(item);
        } else {
            // If no data is in localStorage, initialize it with the default data
            setStoredData(key, initialData);
            return initialData;
        }
    } catch (error) {
        console.error(`Error reading from localStorage for key "${key}":`, error);
        return initialData;
    }
}

function setStoredData<T>(key: string, data: T) {
    if (typeof window === 'undefined') return;
    try {
        window.localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error(`Error writing to localStorage for key "${key}":`, error);
    }
}


// API functions to get the data
export async function getUserData(): Promise<User | null> {
    await new Promise(resolve => setTimeout(resolve, 50));
    const userId = localStorage.getItem("loggedInUserId");
    if (!userId) {
        console.warn("No logged in user ID found");
        return null;
    }
    const users = getStoredData<User[]>('bacho_users', INITIAL_MOCK_USERS);
    const user = users.find(u => u.id === userId);
    return user || null;
}

export async function getAllUsers(): Promise<User[]> {
    await new Promise(resolve => setTimeout(resolve, 50));
    return getStoredData<User[]>('bacho_users', INITIAL_MOCK_USERS);
}

export async function addUser(user: Omit<User, 'id'> & { id?: string }): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 50));
    const users = await getAllUsers();
    
    const mobileExists = users.some(u => u.mobile === user.mobile);
    if (mobileExists) {
        throw new Error("This mobile number is already registered.");
    }
    const usernameExists = users.some(u => u.loginUsername === user.loginUsername);
    if (usernameExists) {
        throw new Error("This username is already taken.");
    }

    const newUser = { ...user, id: `user-${Date.now()}` };
    const updatedUsers = [...users, newUser];
    setStoredData('bacho_users', updatedUsers);
    
    // Also update active users count in appData
    const appData = await getAppData();
    appData.activeUsersCount = updatedUsers.length;
    setStoredData('bacho_app_data', appData);
    
    return newUser;
}

export async function updateUser(userId: string, updatedData: Partial<User>): Promise<User | null> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const users = await getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updatedData };
        setStoredData('bacho_users', users);
        return users[userIndex];
    }
    return null;
}


export async function getAppData(): Promise<AppData> {
    await new Promise(resolve => setTimeout(resolve, 50));
    const users = await getAllUsers();
    const appData = getStoredData<AppData>('bacho_app_data', INITIAL_MOCK_APP_DATA);
    appData.activeUsersCount = users.length;
    return appData;
}

export async function getWithdrawalHistory(userId?: string): Promise<WithdrawalRequest[]> {
    await new Promise(resolve => setTimeout(resolve, 50));
    const history = getStoredData<WithdrawalRequest[]>('bacho_withdrawal_history', INITIAL_MOCK_WITHDRAWAL_HISTORY);
    
    // If no userId is provided, assume it's for the currently logged-in user
    const currentUserId = userId || localStorage.getItem("loggedInUserId");

    if (currentUserId) {
        return history.filter(w => w.userId === currentUserId);
    }
    // If no user context, return the full list (for admin)
    return history;
}

export async function getAllWithdrawalHistory(): Promise<WithdrawalRequest[]> {
    await new Promise(resolve => setTimeout(resolve, 50));
    return getStoredData<WithdrawalRequest[]>('bacho_withdrawal_history', INITIAL_MOCK_WITHDRAWAL_HISTORY);
}

export async function addWithdrawalRequest(requestData: Omit<WithdrawalRequest, 'id' | 'status' | 'date'>) {
    await new Promise(resolve => setTimeout(resolve, 100));
    const history = await getAllWithdrawalHistory();
    const newRequest: WithdrawalRequest = {
        ...requestData,
        id: `wr-${Date.now()}`,
        status: 'Processing',
        date: new Date().toISOString().split('T')[0], // a YYYY-MM-DD string
    };
    const updatedHistory = [newRequest, ...history];
    setStoredData('bacho_withdrawal_history', updatedHistory);
    return newRequest;
}

export async function approveWithdrawalRequest(requestId: string): Promise<WithdrawalRequest | null> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const history = await getAllWithdrawalHistory();
    const requestIndex = history.findIndex(r => r.id === requestId);
    
    if (requestIndex > -1) {
        history[requestIndex].status = 'Done';
        setStoredData('bacho_withdrawal_history', history);

        // Also deduct points from user and subtract amount from bank balance
        const request = history[requestIndex];
        const users = await getAllUsers();
        const user = users.find(u => u.id === request.userId);
        const appData = await getAppData();

        if (user && appData) {
            const pointsToDeduct = request.amount / appData.todaysValue;
            user.points -= pointsToDeduct;
            appData.totalBankBalance -= request.amount;

            setStoredData('bacho_users', users);
            setStoredData('bacho_app_data', appData);
        }
        
        return request;
    }
    return null;
}


export async function getDeliveryUsers() {
    await new Promise(resolve => setTimeout(resolve, 50));
    const users = await getAllUsers();
    return users.map(u => ({ id: u.id, name: u.name }));
}

export async function updateTodaysValue(newValue: number): Promise<AppData> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const appData = await getAppData();
    appData.todaysValue = newValue;
    setStoredData('bacho_app_data', appData);
    return appData;
}

export async function updateBankBalance(newBalance: number): Promise<AppData> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const appData = await getAppData();
    appData.totalBankBalance = newBalance;
    setStoredData('bacho_app_data', appData);
    return appData;
}

export async function addCollectedBottles(userId: string, bottles: number) {
    await new Promise(resolve => setTimeout(resolve, 100));
    const users = await getAllUsers();
    const user = users.find(u => u.id === userId);
    if(user) {
        user.points += bottles;
        setStoredData('bacho_users', users);
    }
    
    const appData = await getAppData();
    appData.totalBottlesCollected += bottles;
    setStoredData('bacho_app_data', appData);

    return { success: true };
}
