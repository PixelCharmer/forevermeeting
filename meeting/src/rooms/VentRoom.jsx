import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/VentRoom.scss";

import ventBg from "../assets/backgrounds/vent_bg.png";

// Original pattern from jammed staples: [2, 3, 1, 4]
const CORRECT_REVERSE = [4, 1, 3, 2];

const VentRoom = () => {
    const navigate = useNavigate();
    const [currentGroup, setCurrentGroup] = useState(0);
    const [pattern, setPattern] = useState([]);
    const [message, setMessage] = useState("");

    // Handle tap clicks (each click adds 1 tap to the current group)
    const handleTap = () => {
        const updated = [...pattern];
        if (!updated[currentGroup]) updated[currentGroup] = 0;
        updated[currentGroup] += 1;
        setPattern(updated);
    };

    // Move to next group (pause)
    const handleNextGroup = () => {
        if (pattern.length < currentGroup + 1) {
            setPattern([...pattern, 0]);
        }
        setCurrentGroup(currentGroup + 1);
    };

    const handleSubmit = () => {
        // Remove empty groups if they exist
        const cleaned = pattern.filter((num) => num && num > 0);
        if (JSON.stringify(cleaned) === JSON.stringify(CORRECT_REVERSE)) {
            setMessage("✅ The echo aligns—airflow hums from the East. Go!");
            localStorage.setItem("vent_solved", "true");
            setTimeout(() => navigate("/room3intro"), 2000);
        } else {
            setMessage("❌ That echo feels off. Try again.");
        }
    };

    const handleReset = () => {
        setPattern([]);
        setCurrentGroup(0);
        setMessage("");
    };

    return (
        <div className="vent-room">
            <img className="vent-room__bg" src={ventBg} alt="Vent" />

            <div className="vent-room__panel box">
                <h2 className="title is-4">Tap the Echo</h2>
                <br />

                <p className="vent-room__clue mb-3">
                    Tap to add taps to a group. Click “Next Group” to start a new one.
                </p>
                <br />

                <div className="vent-room__pattern-display mb-3">
                    {pattern.length > 0 ? (
                        <p>
                            Your pattern:{" "}
                            {pattern.map((num, i) => (
                                <span key={i} className="tap-group">
                                    {num}
                                </span>
                            ))}
                        </p>
                    ) : (
                        <p className="is-size-7 has-text-grey">
                            Click Tap to find your path
                        </p>
                    )}
                </div>

                <div className="vent-room__buttons">
                    <button className="button is-info" onClick={handleTap}>
                        Tap
                    </button>
                    <button className="button is-warning" onClick={handleNextGroup}>
                        Next Number
                    </button>
                    <button className="button is-success" onClick={handleSubmit}>
                        Submit Pattern
                    </button>
                    <button className="button is-light" onClick={handleReset}>
                        Reset
                    </button>
                </div>

                {message && <p className="mt-3 has-text-centered">{message}</p>}

                <button
                    className="button is-light is-fullwidth mt-3"
                    onClick={() => navigate(-1)}
                >
                    ← Back
                </button>
            </div>
        </div>
    );
};

export default VentRoom;
