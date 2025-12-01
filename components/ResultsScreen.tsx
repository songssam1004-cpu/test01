
import React from 'react';
import { GameResult } from '../types';
import Button from './common/Button';

interface ResultsScreenProps {
    results: GameResult;
    onRestart: () => void;
    onMainMenu: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ results, onRestart, onMainMenu }) => {
    const accuracy = results.total > 0 ? Math.round((results.correct / results.total) * 100) : 0;
    
    let message = "Good effort! Keep practicing.";
    if (accuracy === 100) {
        message = "Perfect! You're a natural!";
    } else if (accuracy >= 80) {
        message = "Excellent job!";
    } else if (accuracy >= 50) {
        message = "Great work! You're getting there.";
    }

    return (
        <div className="flex flex-col items-center p-8 bg-white rounded-3xl shadow-lg animate-fade-in text-center">
            <h2 className="text-4xl font-bold text-slate-800 mb-2">Results</h2>
            <p className="text-lg text-slate-500 mb-8">{message}</p>
            
            <div className="grid grid-cols-2 gap-4 w-full mb-8 text-slate-700">
                <div className="bg-indigo-100 p-4 rounded-xl">
                    <p className="text-sm font-semibold text-indigo-800">SCORE</p>
                    <p className="text-3xl font-bold text-indigo-600">{results.score}</p>
                </div>
                 <div className="bg-purple-100 p-4 rounded-xl">
                    <p className="text-sm font-semibold text-purple-800">ACCURACY</p>
                    <p className="text-3xl font-bold text-purple-600">{accuracy}%</p>
                </div>
                 <div className="bg-green-100 p-4 rounded-xl">
                    <p className="text-sm font-semibold text-green-800">CORRECT</p>
                    <p className="text-3xl font-bold text-green-600">{results.correct}/{results.total}</p>
                </div>
                 <div className="bg-yellow-100 p-4 rounded-xl">
                    <p className="text-sm font-semibold text-yellow-800">MAX COMBO</p>
                    <p className="text-3xl font-bold text-yellow-600">{results.maxCombo}x</p>
                </div>
            </div>

            <div className="flex flex-col space-y-4 w-full max-w-xs">
                <Button onClick={onRestart} variant="primary">Try Again</Button>
                <Button onClick={onMainMenu} variant="secondary">Main Menu</Button>
            </div>
        </div>
    );
};

export default ResultsScreen;
