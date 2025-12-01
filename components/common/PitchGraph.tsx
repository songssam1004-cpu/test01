
import React from 'react';
import { Note } from '../../types';

interface PitchGraphProps {
    targetNote: Note | null;
    currentPitchData: { frequency: number; note: Note, cents: number } | null;
}

const PitchGraph: React.FC<PitchGraphProps> = ({ targetNote, currentPitchData }) => {
    const height = 150;
    const centsRange = 100; // Display +/- 100 cents from the target

    let indicatorPosition = height / 2;
    let indicatorColor = '#94a3b8'; // slate-400

    if (targetNote && currentPitchData) {
        const centsDifference = 1200 * Math.log2(currentPitchData.frequency / targetNote.frequency);
        
        const normalizedPosition = (centsDifference + centsRange) / (2 * centsRange);
        indicatorPosition = height - (normalizedPosition * height);
        indicatorPosition = Math.max(0, Math.min(height, indicatorPosition));

        const absCents = Math.abs(centsDifference);
        if (absCents < 30) {
            indicatorColor = '#22c55e'; // green-500
        } else if (absCents < 80) {
            indicatorColor = '#eab308'; // yellow-500
        } else {
            indicatorColor = '#ef4444'; // red-500
        }
    }
    
    return (
        <div className="w-full bg-slate-50 rounded-lg p-2 relative" style={{ height: `${height}px` }}>
            {/* Center line (target pitch) */}
            <div
                className="absolute left-0 w-full border-t-2 border-dashed border-indigo-400 transition-all duration-300"
                style={{ top: `${height / 2}px` }}
            >
             <span className="absolute -left-1 -translate-y-1/2 bg-indigo-400 text-white text-xs font-bold px-1 rounded-sm">0</span>
            </div>

            {/* +/- 50 cents lines */}
            <div className="absolute left-0 w-full border-t border-dashed border-slate-300" style={{ top: `${height / 4}px` }}>
             <span className="absolute -left-1 -translate-y-1/2 bg-slate-300 text-slate-600 text-xs px-1 rounded-sm">+50</span>
            </div>
            <div className="absolute left-0 w-full border-t border-dashed border-slate-300" style={{ top: `${(height / 4) * 3}px` }}>
             <span className="absolute -left-1 -translate-y-1/2 bg-slate-300 text-slate-600 text-xs px-1 rounded-sm">-50</span>
            </div>

            {/* Pitch indicator */}
            {currentPitchData && (
                 <div
                    className="absolute left-8 right-0 h-1 rounded-full transition-all duration-100"
                    style={{ 
                        top: `${indicatorPosition - 2}px`,
                        backgroundColor: indicatorColor,
                        boxShadow: `0 0 10px ${indicatorColor}`
                    }}
                 ></div>
            )}
        </div>
    );
};

export default PitchGraph;
