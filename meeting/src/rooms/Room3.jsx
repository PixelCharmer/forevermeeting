import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Room3.scss';

import room3Bg from '../assets/backgrounds/room3_bg.png';
import yogurtRiddle from '../assets/game_elements/room3/yogurt_riddle.png';
import maxRiddle from '../assets/game_elements/room3/max_riddle.png';
import creamerRiddle from '../assets/game_elements/room3/creamer_riddle.png';
import microwaveRiddle from '../assets/game_elements/room3/microwave_riddle.png';

const lsTrue = (k) => localStorage.getItem(k) === 'true';

const Room3 = () => {
    const navigate = useNavigate();

    // --- Optional clue zooms (kept from your version; not used to gate progress)
    const [zoomedClue, setZoomedClue] = useState(null);
    const clueImages = [
        { key: 'yogurt', src: yogurtRiddle, alt: 'Yogurt Riddle', className: 'yogurt' },
        { key: 'max', src: maxRiddle, alt: 'Max Riddle', className: 'max' },
        { key: 'creamer', src: creamerRiddle, alt: 'Creamer Riddle', className: 'creamer' },
        { key: 'microwave', src: microwaveRiddle, alt: 'Microwave Riddle', className: 'microwave' },
    ];
    const toggleZoom = (key) => setZoomedClue((prev) => (prev === key ? null : key));

    // --- Core gating state (derived from localStorage)
    const readProgress = useCallback(() => ({
        codeSolved: lsTrue('room3_code_solved'),
        coffeeSolved: lsTrue('room3_coffee_solved'),
    }), []);

    const [progress, setProgress] = useState(readProgress);

    // Resync when returning from subroutes (tab focus)
    useEffect(() => {
        const sync = () => setProgress(readProgress());
        window.addEventListener('focus', sync);
        return () => window.removeEventListener('focus', sync);
    }, [readProgress]);

    // Derived unlocks
    const coffeeUnlocked = progress.codeSolved;
    const windowUnlocked = progress.codeSolved && progress.coffeeSolved;

    // Click handlers (no-ops when locked)
    const goNodeCode = () => navigate('/room3code');
    const goCoffee = () => coffeeUnlocked && navigate('/room3coffee');
    const goWindow = () => windowUnlocked && navigate('/room4intro');

    return (
        <div className={`room3-container ${zoomedClue ? 'zooming' : ''}`}>
            <img src={room3Bg} alt="Break Room" className="room3-bg" />

            {clueImages.map(({ key, src, alt, className }) => (
                <img
                    key={key}
                    src={src}
                    alt={alt}
                    className={`clue-img ${className} ${zoomedClue === key ? 'zoomed' : ''}`}
                    title="Click to zoom"
                    onClick={() => toggleZoom(key)}
                />
            ))}

            {/* Node code: always unlocked */}
            <div
                className="puzzle-node nodecode unlocked"
                title="This note seems important..."
                onClick={goNodeCode}
                role="button"
                aria-label="Open node code puzzle"
            />

            {/* Coffee machine: locked until node code solved */}
            <div
                className={`coffee-machine-node ${coffeeUnlocked ? 'unlocked' : 'locked'}`}
                title={coffeeUnlocked ? 'The machine hums—try it now.' : 'It’s unresponsive. Maybe decode the note first.'}
                onClick={goCoffee}
                role="button"
                aria-label="Open coffee machine puzzle"
            />

            {/* Window: locked until coffee solved */}
            <div
                className={`window-node ${windowUnlocked ? 'unlocked' : 'locked'}`}
                title={windowUnlocked ? 'The window creaks open—move on.' : 'It’s jammed shut. Something’s still not done...'}
                onClick={goWindow}
                role="button"
                aria-label="Open the window"
            />
        </div>
    );
};

export default Room3;
