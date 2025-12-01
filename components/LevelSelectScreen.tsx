
import React from 'react';
import { Level } from '../types';
import Button from './common/Button';

interface LevelSelectScreenProps {
    onSelect: (level: Level) => void;
    onBack: () => void;
}

const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({ onSelect, onBack }) => {
    return (
        <div className="flex flex-col items-center p-8 bg-white rounded-3xl shadow-lg animate-fade-in">
            <h2 className="text-4xl font-bold text-slate-800 mb-6">Select a Level</h2>
            <div className="flex flex-col space-y-4 w-full max-w-xs">
                <Button onClick={() => onSelect(Level.Beginner)} variant="primary">Beginner</Button>
                <Button onClick={() => onSelect(Level.Intermediate)} variant="primary">Intermediate</Button>
                <Button onClick={() => onSelect(Level.Advanced)} variant="primary">Advanced</Button>
                <Button onClick={onBack} variant="secondary" className="mt-4">Back to Menu</Button>
            </div>
        </div>
    );
};

export default LevelSelectScreen;
