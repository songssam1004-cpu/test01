
import React, { useState, useEffect, useCallback } from 'react';
import { Note } from '../types';
import { PitchService } from '../services/pitchService';
import PitchGraph from './common/PitchGraph';
import Button from './common/Button';

const PracticeScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [currentPitch, setCurrentPitch] = useState<{ frequency: number; note: Note, cents: number } | null>(null);
    const [isListening, setIsListening] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handlePitchDetection = useCallback((pitch: { frequency: number; note: Note, cents: number }) => {
        setCurrentPitch(pitch);
    }, []);

    const toggleListening = useCallback(async () => {
        if (isListening) {
            PitchService.stopListening();
            setIsListening(false);
        } else {
            try {
                await PitchService.startListening(handlePitchDetection);
                setIsListening(true);
                setError(null);
            } catch (err) {
                setError('Could not access microphone. Please check permissions.');
                console.error(err);
            }
        }
    }, [isListening, handlePitchDetection]);
    
    useEffect(() => {
        // Stop listening when component unmounts
        return () => {
            PitchService.stopListening();
        };
    }, []);

    const cents = currentPitch?.cents ?? 0;
    const centsColor = Math.abs(cents) < 30 ? 'text-green-500' : Math.abs(cents) < 80 ? 'text-yellow-500' : 'text-red-500';

    return (
        <div className="flex flex-col items-center p-6 bg-white rounded-3xl shadow-lg w-full text-center">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Practice Mode</h2>
            <p className="text-slate-500 mb-6">Sing into your mic to see your pitch in real-time.</p>

            {error && <p className="text-red-500 bg-red-100 p-3 rounded-lg mb-4">{error}</p>}

            <div className="w-full my-4 p-4 border-2 border-dashed border-indigo-200 rounded-xl">
                {isListening && currentPitch ? (
                    <>
                        <div className="flex justify-around items-baseline">
                             <div className="text-center">
                                <p className="text-lg text-slate-600">Note</p>
                                <p className="text-6xl font-bold text-indigo-600">{currentPitch.note.name}<span className="text-4xl">{currentPitch.note.octave}</span></p>
                            </div>
                            <div className="text-center">
                                 <p className="text-lg text-slate-600">Cents</p>
                                <p className={`text-4xl font-bold ${centsColor}`}>{cents.toFixed(0)}</p>
                            </div>
                        </div>
                        <PitchGraph targetNote={currentPitch.note} currentPitchData={currentPitch} />
                    </>
                ) : (
                    <div className="h-48 flex items-center justify-center">
                        <p className="text-slate-400">{isListening ? 'Sing something...' : 'Press Start to begin'}</p>
                    </div>
                )}
            </div>

            <Button onClick={toggleListening} variant="primary" className="my-4 w-full max-w-xs">
                {isListening ? 'Stop Listening' : 'Start Listening'}
            </Button>
            <Button onClick={onBack} variant="secondary" className="w-full max-w-xs">Back to Menu</Button>
        </div>
    );
};

export default PracticeScreen;
