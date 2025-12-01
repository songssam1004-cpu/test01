
import React from 'react';
import Button from './common/Button';

interface StartScreenProps {
    onStart: () => void;
    onPractice: () => void;
}

const MusicNoteIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
    </svg>
);


const StartScreen: React.FC<StartScreenProps> = ({ onStart, onPractice }) => {
    return (
        <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-3xl shadow-lg animate-fade-in">
            <MusicNoteIcon className="w-24 h-24 text-indigo-500 mb-4" />
            <h1 className="text-5xl font-bold text-slate-800 mb-2">Pitch Match</h1>
            <p className="text-slate-500 mb-8 text-lg">Train your voice and hit the right note!</p>
            <div className="flex flex-col space-y-4 w-full max-w-xs">
                <Button onClick={onStart} variant="primary">Start Game</Button>
                <Button onClick={onPractice} variant="secondary">Practice Mode</Button>
                 <Button onClick={() => alert('Stats feature coming soon!')} variant="secondary">View Stats</Button>
            </div>
        </div>
    );
};

export default StartScreen;
