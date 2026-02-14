'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import { HiCheck } from 'react-icons/hi';
import { format } from 'date-fns';

interface Contact {
    _id: string;
    name: string;
    email: string;
    message: string;
    isRead: boolean;
    createdAt: string;
}

export default function AdminContact() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchContacts = async () => {
        try {
            const res = await api.get('/contact');
            setContacts(res.data);
        } catch (error) {
            console.error('Failed to fetch messages', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const handleMarkAsRead = async (contact: Contact) => {
        try {
            await api.put(`/contact/${contact._id}`, { isRead: true });
            fetchContacts();
        } catch (error) {
            console.error('Failed to update message', error);
        }
    };

    const handleDelete = async (contact: Contact) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                await api.delete(`/contact/${contact._id}`);
                fetchContacts();
            } catch (error) {
                console.error('Failed to delete message', error);
            }
        }
    };

    const columns = [
        { header: 'Name', accessor: 'name' as keyof Contact },
        { header: 'Email', accessor: 'email' as keyof Contact },
        {
            header: 'Message',
            accessor: (item: Contact) => (
                <span className="block max-w-xs truncate" title={item.message}>{item.message}</span>
            )
        },
        {
            header: 'Date',
            accessor: (item: Contact) => (
                <span>{new Date(item.createdAt).toLocaleDateString()}</span>
            )
        },
        {
            header: 'Status',
            accessor: (item: Contact) => (
                <span className={`px-2 py-1 rounded text-xs ${item.isRead ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                    {item.isRead ? 'Read' : 'Unread'}
                </span>
            )
        },
        {
            header: 'Action',
            accessor: (item: Contact) => (
                !item.isRead ? (
                    <button
                        onClick={() => handleMarkAsRead(item)}
                        className="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-1"
                    >
                        <HiCheck /> Mark Read
                    </button>
                ) : null
            )
        }
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-[#dde1d1]">Messages</h1>
            </div>

            {loading ? (
                <div className="text-[#dde1d1]">Loading...</div>
            ) : (
                <DataTable
                    columns={columns}
                    data={contacts}
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
}
