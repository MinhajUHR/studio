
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


export default function UsersTable() {
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        async function loadUsers() {
            const allUsers = await getAllUsers();
            setUsers(allUsers);
        }
        loadUsers();
    }, [])

    return (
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
                    <TableHead className="text-right">Points</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => (
                    <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.mobile}</TableCell>
                        <TableCell>{user.address || 'Not set'}</TableCell>
                        <TableCell className="text-right">{user.points}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>>
        </CardContent>
       </Card>
    );
}
