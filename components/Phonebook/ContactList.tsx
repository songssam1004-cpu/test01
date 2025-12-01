
import React from 'react';
import { Contact, CATEGORY_COLORS, CATEGORY_LABELS } from '../../types';

interface ContactListProps {
    contacts: Contact[];
    onDelete: (id: string) => void;
}

const ContactList: React.FC<ContactListProps> = ({ contacts, onDelete }) => {
    return (
        <ul className="space-y-3 pb-20">
            {contacts.map((contact) => (
                <li key={contact.id} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${CATEGORY_COLORS[contact.category]}`}>
                            {contact.name.charAt(0)}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">{contact.name}</h3>
                            <p className="text-slate-500 font-medium">{contact.phoneNumber}</p>
                            <div className="flex items-center mt-1 space-x-2">
                                <span className={`text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200`}>
                                    {CATEGORY_LABELS[contact.category]}
                                </span>
                                {contact.email && (
                                    <span className="text-xs text-slate-400 truncate max-w-[150px]">{contact.email}</span>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex space-x-2">
                        <a 
                            href={`tel:${contact.phoneNumber}`}
                            className="p-2 text-green-500 hover:bg-green-50 rounded-full transition-colors"
                            title="Call"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                        </a>
                        <button 
                            onClick={() => onDelete(contact.id)}
                            className="p-2 text-red-400 hover:bg-red-50 rounded-full transition-colors"
                            title="Delete"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default ContactList;
