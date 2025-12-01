
import React, { useState } from 'react';
import { Contact, ContactCategory, CATEGORY_LABELS } from '../../types';
import Button from '../common/Button';

interface ContactFormProps {
    onSubmit: (contact: Omit<Contact, 'id'>) => void;
    onCancel: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ onSubmit, onCancel }) => {
    const [name, setName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState('');
    const [category, setCategory] = useState<ContactCategory>('Friend');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !phoneNumber.trim()) return;
        
        onSubmit({
            name,
            phoneNumber,
            email,
            category
        });
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-800">새 연락처 추가</h2>
                <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">이름 *</label>
                    <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        placeholder="이름 입력"
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">전화번호 *</label>
                    <input
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => {
                            // Auto-format phone number simple logic
                            let val = e.target.value.replace(/[^0-9]/g, '');
                            if (val.length > 3 && val.length <= 7) {
                                val = val.slice(0, 3) + '-' + val.slice(3);
                            } else if (val.length > 7) {
                                val = val.slice(0, 3) + '-' + val.slice(3, 7) + '-' + val.slice(7, 11);
                            }
                            setPhoneNumber(val);
                        }}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        placeholder="010-0000-0000"
                        maxLength={13}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">이메일</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        placeholder="email@example.com"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">그룹</label>
                    <div className="grid grid-cols-4 gap-2">
                        {(Object.keys(CATEGORY_LABELS) as ContactCategory[]).map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setCategory(cat)}
                                className={`py-2 text-sm rounded-lg border transition-all ${
                                    category === cat 
                                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700 font-bold' 
                                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                {CATEGORY_LABELS[cat]}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="pt-4 flex space-x-3">
                    <Button type="button" variant="secondary" onClick={onCancel}>취소</Button>
                    <Button type="submit" variant="primary">저장</Button>
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
