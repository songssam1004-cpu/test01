
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = 'w-full text-lg font-semibold py-3 px-6 rounded-xl transition-transform transform duration-150 ease-in-out focus:outline-none focus:ring-4';
    const variantStyles = {
        primary: 'bg-indigo-500 text-white hover:bg-indigo-600 active:scale-95 focus:ring-indigo-300',
        secondary: 'bg-slate-200 text-slate-700 hover:bg-slate-300 active:scale-95 focus:ring-slate-300',
    };

    return (
        <button className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;
