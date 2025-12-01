
import { ALL_NOTES } from '../constants';
import { Note } from '../types';

let audioContext: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let mediaStreamSource: MediaStreamAudioSourceNode | null = null;
let stream: MediaStream | null = null;
let rafId: number | null = null;
let buffer: Float32Array | null = null;

const RMS_THRESHOLD = 0.01;

async function initAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioContext.state === 'suspended') {
        await audioContext.resume();
    }
}

async function getMicrophoneStream() {
    if (!stream) {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    }
    return stream;
}

function autoCorrelate(buf: Float32Array, sampleRate: number): number {
    const size = buf.length;
    let rms = 0;
    for (let i = 0; i < size; i++) {
        const val = buf[i];
        rms += val * val;
    }
    rms = Math.sqrt(rms / size);
    if (rms < RMS_THRESHOLD) return -1;

    let r1 = 0;
    let r2 = size - 1;
    const thres = 0.2;
    for (let i = 0; i < size / 2; i++) {
        if (Math.abs(buf[i]) < thres) {
            r1 = i;
            break;
        }
    }
    for (let i = 1; i < size / 2; i++) {
        if (Math.abs(buf[size - i]) < thres) {
            r2 = size - i;
            break;
        }
    }

    const bufTrimmed = buf.slice(r1, r2);
    const newSize = bufTrimmed.length;

    const c = new Array(newSize).fill(0);
    for (let i = 0; i < newSize; i++) {
        for (let j = 0; j < newSize - i; j++) {
            c[i] = c[i] + bufTrimmed[j] * bufTrimmed[j + i];
        }
    }

    let d = 0;
    while (c[d] > c[d + 1]) d++;
    let maxval = -1;
    let maxpos = -1;
    for (let i = d; i < newSize; i++) {
        if (c[i] > maxval) {
            maxval = c[i];
            maxpos = i;
        }
    }
    let T0 = maxpos;

    const x1 = c[T0 - 1];
    const x2 = c[T0];
    const x3 = c[T0 + 1];
    const a = (x1 + x3 - 2 * x2) / 2;
    const b = (x3 - x1) / 2;
    if (a) T0 = T0 - b / (2 * a);

    return sampleRate / T0;
}

export const PitchService = {
    async startListening(onPitchDetected: (pitch: { frequency: number; note: Note, cents: number }) => void) {
        try {
            await initAudioContext();
            if (!audioContext) return;
            
            const micStream = await getMicrophoneStream();
            mediaStreamSource = audioContext.createMediaStreamSource(micStream);
            analyser = audioContext.createAnalyser();
            analyser.fftSize = 2048;
            buffer = new Float32Array(analyser.fftSize);
            mediaStreamSource.connect(analyser);

            const detectPitch = () => {
                if (analyser && buffer) {
                    analyser.getFloatTimeDomainData(buffer);
                    const frequency = autoCorrelate(buffer, audioContext!.sampleRate);
                    if (frequency !== -1) {
                        const { note, cents } = this.findClosestNote(frequency);
                        onPitchDetected({ frequency, note, cents });
                    }
                }
                rafId = requestAnimationFrame(detectPitch);
            };
            detectPitch();
        } catch (err) {
            console.error('Error initializing audio:', err);
            alert('Could not get microphone access. Please allow microphone access and refresh the page.');
        }
    },

    stopListening() {
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
        if (mediaStreamSource) {
            mediaStreamSource.disconnect();
            mediaStreamSource = null;
        }
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            stream = null;
        }
        analyser = null;
    },

    findClosestNote(frequency: number): { note: Note, cents: number } {
        let closestNote: Note = ALL_NOTES[0];
        let minDifference = Infinity;

        for (const note of ALL_NOTES) {
            const difference = Math.abs(frequency - note.frequency);
            if (difference < minDifference) {
                minDifference = difference;
                closestNote = note;
            }
        }
        
        const cents = this.getCentsDifference(frequency, closestNote.frequency);
        return { note: closestNote, cents };
    },

    getCentsDifference(freq1: number, freq2: number): number {
        return 1200 * Math.log2(freq1 / freq2);
    }
};
