
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Level, Note, PitchResult } from '../types';
import { LEVELS, PITCH_PERFECT_TOLERANCE_CENTS, PITCH_CLOSE_TOLERANCE_CENTS, RECORDING_DURATION_MS, FEEDBACK_DELAY_MS } from '../constants';
import { PitchService } from '../services/pitchService';
import PitchGraph from './common/PitchGraph';

interface GameScreenProps {
    level: Level;
    onGameEnd: (results: { correct: number; total: number; score: number; maxCombo: number }) => void;
}

const MicrophoneIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z" />
    </svg>
);


const GameScreen: React.FC<GameScreenProps> = ({ level, onGameEnd }) => {
    const levelConfig = useMemo(() => LEVELS[level], [level]);
    const [targetNote, setTargetNote] = useState<Note | null>(null);
    const [currentPitch, setCurrentPitch] = useState<{ frequency: number; note: Note, cents: number } | null>(null);
    const [isRecording, setIsRecording] = useState(false);
    const [feedback, setFeedback] = useState('');
    const [pitchResult, setPitchResult] = useState<PitchResult>(PitchResult.None);
    
    const [questionNumber, setQuestionNumber] = useState(1);
    const [score, setScore] = useState(0);
    const [correctAnswers, setCorrectAnswers] = useState(0);
    const [combo, setCombo] = useState(0);
    const [maxCombo, setMaxCombo] = useState(0);
    
    const recordedPitchesRef = useRef<number[]>([]);

    const selectNewNote = useCallback(() => {
        const availableNotes = levelConfig.notes;
        const newNote = availableNotes[Math.floor(Math.random() * availableNotes.length)];
        setTargetNote(newNote);
    }, [levelConfig]);

    useEffect(() => {
        selectNewNote();
        return () => {
            PitchService.stopListening();
        };
    }, [selectNewNote]);

    const handlePitchDetection = useCallback((pitch: { frequency: number; note: Note, cents: number }) => {
        setCurrentPitch(pitch);
        if (isRecording) {
            recordedPitchesRef.current.push(pitch.frequency);
        }
    }, [isRecording]);

    const processNextQuestion = useCallback(() => {
        if (questionNumber >= levelConfig.totalQuestions) {
            onGameEnd({ correct: correctAnswers, total: levelConfig.totalQuestions, score, maxCombo });
        } else {
            setQuestionNumber(prev => prev + 1);
            setFeedback('');
            setPitchResult(PitchResult.None);
            setCurrentPitch(null);
            selectNewNote();
        }
    }, [questionNumber, levelConfig, onGameEnd, correctAnswers, score, maxCombo, selectNewNote]);

    const handleRecord = useCallback(() => {
        if (!targetNote) return;

        setIsRecording(true);
        recordedPitchesRef.current = [];
        setFeedback('Listening...');
        
        PitchService.startListening(handlePitchDetection);

        setTimeout(() => {
            setIsRecording(false);
            PitchService.stopListening();
            
            const pitches = recordedPitchesRef.current;
            if (pitches.length === 0) {
                setFeedback('No sound detected!');
                setPitchResult(PitchResult.Miss);
                setCombo(0);
                setTimeout(processNextQuestion, FEEDBACK_DELAY_MS);
                return;
            }

            const avgPitch = pitches.reduce((sum, p) => sum + p, 0) / pitches.length;
            const centsDiff = Math.abs(PitchService.getCentsDifference(avgPitch, targetNote.frequency));

            let result: PitchResult;
            let newScore = score;
            let newCombo = combo;
            let newCorrectAnswers = correctAnswers;

            if (centsDiff < PITCH_PERFECT_TOLERANCE_CENTS) {
                result = PitchResult.Perfect;
                setFeedback('Perfect!');
                newCorrectAnswers++;
                newCombo++;
                newScore += 100 + (newCombo * 10);
            } else if (centsDiff < PITCH_CLOSE_TOLERANCE_CENTS) {
                result = PitchResult.Close;
                setFeedback('So close!');
                newCorrectAnswers++;
                newCombo++;
                newScore += 50 + (newCombo * 5);
            } else {
                result = PitchResult.Miss;
                const hint = avgPitch > targetNote.frequency ? 'A little lower!' : 'A little higher!';
                setFeedback(hint);
                newCombo = 0;
            }

            setPitchResult(result);
            setScore(newScore);
            setCombo(newCombo);
            setCorrectAnswers(newCorrectAnswers);
            if (newCombo > maxCombo) {
                setMaxCombo(newCombo);
            }

            setTimeout(processNextQuestion, FEEDBACK_DELAY_MS);

        }, RECORDING_DURATION_MS);

    }, [targetNote, handlePitchDetection, processNextQuestion, score, combo, correctAnswers, maxCombo]);

    const resultColors: Record<PitchResult, string> = {
        [PitchResult.Perfect]: 'text-green-500',
        [PitchResult.Close]: 'text-yellow-500',
        [PitchResult.Miss]: 'text-red-500',
        [PitchResult.None]: 'text-slate-600',
    };

    return (
        <div className="flex flex-col items-center p-6 bg-white rounded-3xl shadow-lg w-full text-center">
            <div className="w-full flex justify-between items-center mb-4 text-slate-500">
                <span>{level}</span>
                <span>{questionNumber}/{levelConfig.totalQuestions}</span>
            </div>
            <div className="w-full flex justify-between items-center mb-6 text-slate-800 font-semibold">
                <span>Score: {score}</span>
                <span>Combo: {combo}x</span>
            </div>
            
            <div className="mb-6">
                <p className="text-xl text-slate-600">Sing this note:</p>
                <p className="text-8xl font-bold text-indigo-600 my-2">{targetNote?.name}{targetNote?.octave}</p>
            </div>

            <PitchGraph targetNote={targetNote} currentPitchData={currentPitch} />

            <div className="h-12 flex items-center justify-center my-6">
                 <p className={`text-2xl font-bold transition-all duration-300 ${resultColors[pitchResult]}`}>{feedback}</p>
            </div>
            
            <button
                onClick={handleRecord}
                disabled={isRecording}
                className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-300
                    ${isRecording ? 'bg-red-500 animate-pulse text-white shadow-lg' : 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-md'}`}
            >
                <MicrophoneIcon className="w-12 h-12" />
            </button>
        </div>
    );
};

export default GameScreen;
