import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/VentIntro.scss";

import ventIntroBg from "../assets/backgrounds/ventintro_bg.png";

const VentIntro = () => {
    const navigate = useNavigate();

    return (
        <div className="ventintro">
            <img className="ventintro__bg" src={ventIntroBg} alt="Vent Intro" />

            <div className="ventintro__textbox">
                <p>
                    Crawling through the ducts, you reach a dusty intersection. A stapler
                    lies jammed among bent staples forming a strange pattern. and the wall reads:
                </p>
                <blockquote>
                    <strong>"The path forward is the one that echoes your steps in reverse."</strong>
                </blockquote>
                <p>
                    Study the pattern carefully and to determine the correct path.
                </p>

                <button
                    className="button is-link mt-3"
                    onClick={() => navigate("/vent")}
                >
                    Navigate through the vents
                </button>
            </div>
        </div>
    );
};

export default VentIntro;
