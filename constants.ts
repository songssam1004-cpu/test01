
import { Note, Level } from './types';

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const ALL_NOTES: Note[] = Array.from({ length: 88 }, (_, i) => {
    const midi = i + 21; // A0 is MIDI 21
    const frequency = 440 * Math.pow(2, (midi - 69) / 12);
    const octave = Math.floor(midi / 12) - 1;
    const name = NOTE_NAMES[midi % 12];
    return { name, octave, frequency, midi };
});

const C4_NOTE = ALL_NOTES.find(n => n.name === 'C' && n.octave === 4)!;
const D4_NOTE = ALL_NOTES.find(n => n.name === 'D' && n.octave === 4)!;
const E4_NOTE = ALL_NOTES.find(n => n.name === 'E' && n.octave === 4)!;
const F4_NOTE = ALL_NOTES.find(n => n.name === 'F' && n.octave === 4)!;
const G4_NOTE = ALL_NOTES.find(n => n.name === 'G' && n.octave === 4)!;
const A4_NOTE = ALL_NOTES.find(n => n.name === 'A' && n.octave === 4)!;
const B4_NOTE = ALL_NOTES.find(n => n.name === 'B' && n.octave === 4)!;
const C5_NOTE = ALL_NOTES.find(n => n.name === 'C' && n.octave === 5)!;

const C_SHARP4_NOTE = ALL_NOTES.find(n => n.name === 'C#' && n.octave === 4)!;
const D_SHARP4_NOTE = ALL_NOTES.find(n => n.name === 'D#' && n.octave === 4)!;
const F_SHARP4_NOTE = ALL_NOTES.find(n => n.name === 'F#' && n.octave === 4)!;
const G_SHARP4_NOTE = ALL_NOTES.find(n => n.name === 'G#' && n.octave === 4)!;
const A_SHARP4_NOTE = ALL_NOTES.find(n => n.name === 'A#' && n.octave === 4)!;


export const LEVELS: Record<Level, { notes: Note[], totalQuestions: number }> = {
    [Level.Beginner]: {
        notes: [C4_NOTE, D4_NOTE, E4_NOTE, F4_NOTE, G4_NOTE],
        totalQuestions: 10,
    },
    [Level.Intermediate]: {
        notes: [C4_NOTE, D4_NOTE, E4_NOTE, F4_NOTE, G4_NOTE, A4_NOTE, B4_NOTE, C5_NOTE],
        totalQuestions: 15,
    },
    [Level.Advanced]: {
        notes: [
            C4_NOTE, C_SHARP4_NOTE, D4_NOTE, D_SHARP4_NOTE, E4_NOTE, F4_NOTE, 
            F_SHARP4_NOTE, G4_NOTE, G_SHARP4_NOTE, A4_NOTE, A_SHARP4_NOTE, B4_NOTE
        ],
        totalQuestions: 20,
    },
};

export const PITCH_PERFECT_TOLERANCE_CENTS = 30;
export const PITCH_CLOSE_TOLERANCE_CENTS = 80;

export const RECORDING_DURATION_MS = 2000;
export const FEEDBACK_DELAY_MS = 2000;
