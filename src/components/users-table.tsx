
"use client";

import { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { getAllUsers, type User } from '@/lib/data';
import { Button } from './ui/button';
import { Edit } from 'lucide-react';
import EditUserDialog from './edit-user-dialog';


export default function UsersTable() {
    const [users, setUsers] = useState<User[]>([]);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [key, setKey] = useState(0); // To force re-render on data change


    useEffect(() => {
        async function loadUsers() {
            const allUsers = await getAllUsers();
            setUsers(allUsers);
        }
        loadUsers();
    }, [key]);

    const handleEditClick = (user: User) => {
        setSelectedUser(user);
        setIsEditDialogOpen(true);
    };
    
    const handleUpdate = () => {
        setKey(prevKey => prevKey + 1); // Trigger re-fetch
    }

    return (
       <>
        <Card>
            <CardHeader>
                <CardTitle>Registered Users</CardTitle>
                <CardDescription>A list of all users who have signed up.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Username</TableHead>
                        <TableHead>Mobile</TableHead>
                        <TableHead>Address</TableHead>
                        <TableHead>Points</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                        <TableRow key={user.id}>
                            <TableCell className="font-medium">{user.name}</TableCell>
                            <TableCell>{user.mobile}</TableCell>
                            <TableCell>{user.address || 'Not set'}</TableCell>
                            <TableCell>{user.points}</TableCell>
                            <TableCell className="text-right">
                            <Button variant="outline" size="sm" onClick={() => handleEditClick(user)}>
                                <Edit className="mr-2 h-4 w-4" /> Edit
                            </Button>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        {selectedUser && (
             <EditUserDialog 
                isOpen={isEditDialogOpen}
                setIsOpen={setIsEditDialogOpen}
                user={selectedUser}
                onUserUpdate={handleUpdate}
             />
        )}
       </>
    );
}
