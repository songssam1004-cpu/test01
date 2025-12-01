
import React, { useState, useEffect, useMemo } from 'react';
import { Contact, ContactCategory } from './types';
import SearchBar from './components/Phonebook/SearchBar';
import ContactForm from './components/Phonebook/ContactForm';
import ContactList from './components/Phonebook/ContactList';

const INITIAL_CONTACTS: Contact[] = [
    { id: '1', name: '김철수', phoneNumber: '010-1234-5678', category: 'Friend', email: 'chulsoo@example.com' },
    { id: '2', name: '이영희', phoneNumber: '010-9876-5432', category: 'Family', email: 'younghee@example.com' },
    { id: '3', name: '박지성', phoneNumber: '010-5555-7777', category: 'Work' },
];

const App: React.FC = () => {
    const [contacts, setContacts] = useState<Contact[]>(() => {
        const saved = localStorage.getItem('phonebook_contacts');
        return saved ? JSON.parse(saved) : INITIAL_CONTACTS;
    });
    
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('phonebook_contacts', JSON.stringify(contacts));
    }, [contacts]);

    const handleAddContact = (newContact: Omit<Contact, 'id'>) => {
        const contact: Contact = {
            ...newContact,
            id: Date.now().toString(),
        };
        setContacts(prev => [...prev, contact]);
        setIsFormOpen(false);
    };

    const handleDeleteContact = (id: string) => {
        if (window.confirm('정말 삭제하시겠습니까?')) {
            setContacts(prev => prev.filter(c => c.id !== id));
        }
    };

    const filteredContacts = useMemo(() => {
        return contacts.filter(contact => 
            contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contact.phoneNumber.replace(/-/g, '').includes(searchTerm.replace(/-/g, ''))
        ).sort((a, b) => a.name.localeCompare(b.name));
    }, [contacts, searchTerm]);

    return (
        <main className="min-h-screen w-full flex flex-col items-center bg-slate-50 text-slate-800 font-sans">
            <div className="w-full max-w-lg bg-white min-h-screen shadow-2xl flex flex-col">
                {/* Header */}
                <header className="bg-indigo-600 text-white p-6 shadow-md sticky top-0 z-10">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-2xl font-bold">연락처</h1>
                        <span className="text-indigo-100 text-sm">{contacts.length}명</span>
                    </div>
                    <SearchBar value={searchTerm} onChange={setSearchTerm} />
                </header>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4">
                    {filteredContacts.length > 0 ? (
                        <ContactList contacts={filteredContacts} onDelete={handleDeleteContact} />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <p>검색 결과가 없습니다.</p>
                        </div>
                    )}
                </div>

                {/* Floating Add Button */}
                <button
                    onClick={() => setIsFormOpen(true)}
                    className="absolute bottom-8 right-8 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-indigo-300 z-20"
                    aria-label="Add Contact"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                </button>

                {/* Modal for Adding Contact */}
                {isFormOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-xl transform transition-all">
                            <ContactForm 
                                onSubmit={handleAddContact} 
                                onCancel={() => setIsFormOpen(false)} 
                            />
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
};

export default App;
