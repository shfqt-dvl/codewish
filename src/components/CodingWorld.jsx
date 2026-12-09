
import { useCallback, useEffect, useRef, useState } from "react";

import {
    Code2,
    Cpu,
    Database,
    Globe,
    Terminal,
    Activity,
    ShieldCheck,
    Zap,
} from "lucide-react";

import "./CodingWorld.css";

const servers = Array.from({ length: 8 });
const particles = Array.from({ length: 24 });
const serverUnits = Array.from({ length: 5 });
const graphBars = Array.from({ length: 12 });

const CORE_ZOOM_DURATION = 700;

export default function CodingWorld({
    active = false,
    onCoreEnter,
}) {
    const videoRef = useRef(null);
    const transitionTimerRef = useRef(null);

    const [coreEntering, setCoreEntering] = useState(false);

    // Play factory video only when Coding World is active.
    useEffect(() => {
        const video = videoRef.current;

        if (!video) return;

        if (active && !coreEntering) {
            const playVideo = async () => {
                try {
                    await video.play();
                } catch (error) {
                    console.warn(
                        "Coding World video could not autoplay:",
                        error
                    );
                }
            };

            playVideo();
        } else {
            video.pause();
        }

        return () => {
            video.pause();
        };
    }, [active, coreEntering]);

    // Clean up transition timer.
    useEffect(() => {
        return () => {
            clearTimeout(transitionTimerRef.current);
        };
    }, []);

    // Hidden AI sphere button handler.
    const handleCoreEnter = useCallback(() => {
        if (!active || coreEntering) return;

        setCoreEntering(true);

        transitionTimerRef.current = setTimeout(() => {
            onCoreEnter?.();
        }, CORE_ZOOM_DURATION);
    }, [active, coreEntering, onCoreEnter]);

    return (
        <section
            className={`coding-scene ${active ? "scene-active" : ""
                } ${coreEntering ? "core-transition" : ""}`}
            aria-label="Coding World robotic factory"
            aria-hidden={!active}
        >
            <div className="hangar-world">

                {/* BACKGROUND */}
                <div className="hangar-sky" />
                <div className="distant-lights" />

                {/* BACKGROUND VIDEO */}
                <video
                    ref={videoRef}
                    className="world-background-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/robot-space-factory-poster.jpg"
                    aria-hidden="true"
                >
                    <source
                        src="/robot-space-factory.mp4"
                        type="video/mp4"
                    />
                </video>

                <div className="world-video-overlay" />

                {/* CEILING */}
                <div className="ceiling">
                    <div className="ceiling-beam beam-one" />
                    <div className="ceiling-beam beam-two" />

                    <div className="ceiling-light light-one" />
                    <div className="ceiling-light light-two" />
                    <div className="ceiling-light light-three" />
                </div>

                {/* BACK WALL */}
                <div className="hangar-back-wall">

                    <div className="wall-panel panel-one" />
                    <div className="wall-panel panel-two" />
                    <div className="wall-panel panel-three" />

                    <div className="world-title">
                        <span>SECTOR 01 / DIGITAL UNIVERSE</span>

                        <h1>
                            WELCOME TO THE
                            <strong> CODE WORLD</strong>
                        </h1>

                        <p>A NEW DIMENSION OF INTELLIGENCE</p>
                    </div>

                    <div className="wall-status">
                        <span className="status-dot" />
                        SYSTEM ONLINE
                    </div>

                </div>

                {/* LEFT SERVER TOWERS */}
                <div className="server-zone server-left">
                    {servers.slice(0, 4).map((_, index) => (
                        <div
                            className={`server-tower tower-${index + 1}`}
                            key={index}
                        >
                            <div className="server-top" />

                            <div className="server-body">
                                {serverUnits.map((_, unitIndex) => (
                                    <div
                                        className="server-unit"
                                        key={unitIndex}
                                    >
                                        <span />
                                        <span />
                                        <i />
                                    </div>
                                ))}
                            </div>

                            <div className="server-bottom" />
                        </div>
                    ))}
                </div>

                {/* RIGHT SERVER TOWERS */}
                <div className="server-zone server-right">
                    {servers.slice(4).map((_, index) => (
                        <div
                            className={`server-tower tower-${index + 5}`}
                            key={index}
                        >
                            <div className="server-top" />

                            <div className="server-body">
                                {serverUnits.map((_, unitIndex) => (
                                    <div
                                        className="server-unit"
                                        key={unitIndex}
                                    >
                                        <span />
                                        <span />
                                        <i />
                                    </div>
                                ))}
                            </div>

                            <div className="server-bottom" />
                        </div>
                    ))}
                </div>

                {/* CENTRAL AI CORE */}
                <div className="ai-platform">

                    <div className="platform-base platform-base-one" />
                    <div className="platform-base platform-base-two" />
                    <div className="platform-base platform-base-three" />

                    <div className="core-light" />

                    <div className="core-rings">
                        <div className="core-ring ring-one" />
                        <div className="core-ring ring-two" />
                        <div className="core-ring ring-three" />
                    </div>

                    <div className="core-sphere">
                        <div className="sphere-inner">
                            <Cpu size={42} />
                            <span>AI</span>
                        </div>
                    </div>

                    {/* INVISIBLE BUTTON OVER THE AI SPHERE */}
                    <button
                        type="button"
                        className="ai-core-hotspot"
                        onClick={handleCoreEnter}
                        disabled={!active || coreEntering}
                        aria-label="Enter AI Core"
                        title="Enter AI Core"
                    />

                    <div className="core-orbit orbit-one">
                        <i />
                    </div>

                    <div className="core-orbit orbit-two">
                        <i />
                    </div>

                    <div className="core-label">
                        <span>NEURAL ENGINE</span>
                        <b>CORE ACTIVE</b>
                    </div>

                </div>

                {/* LEFT ROBOTIC ARM */}
                <div className="robot-arm robot-left">
                    <div className="robot-mount" />
                    <div className="robot-joint joint-one" />

                    <div className="robot-upper">
                        <div className="robot-metal" />
                    </div>

                    <div className="robot-joint joint-two" />

                    <div className="robot-lower">
                        <div className="robot-metal" />
                    </div>

                    <div className="robot-wrist" />

                    <div className="robot-claw">
                        <i />
                        <i />
                    </div>
                </div>

                {/* RIGHT ROBOTIC ARM */}
                <div className="robot-arm robot-right">
                    <div className="robot-mount" />
                    <div className="robot-joint joint-one" />

                    <div className="robot-upper">
                        <div className="robot-metal" />
                    </div>

                    <div className="robot-joint joint-two" />

                    <div className="robot-lower">
                        <div className="robot-metal" />
                    </div>

                    <div className="robot-wrist" />

                    <div className="robot-claw">
                        <i />
                        <i />
                    </div>
                </div>

                {/* FLYING DRONES */}
                <div className="drone drone-one">
                    <div className="drone-wing" />
                    <div className="drone-body" />
                    <div className="drone-light" />
                </div>

                <div className="drone drone-two">
                    <div className="drone-wing" />
                    <div className="drone-body" />
                    <div className="drone-light" />
                </div>

                <div className="drone drone-three">
                    <div className="drone-wing" />
                    <div className="drone-body" />
                    <div className="drone-light" />
                </div>

                {/* LEFT FLOATING DATA SCREEN */}
                <div className="data-screen screen-left">

                    <div className="screen-heading">
                        <Code2 size={14} />
                        <span>DEVELOPMENT</span>
                    </div>

                    <div className="code-lines">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                    </div>

                    <small>BUILDING FUTURE...</small>
                </div>

                {/* RIGHT FLOATING DATA SCREEN */}
                <div className="data-screen screen-right">

                    <div className="screen-heading">
                        <Activity size={14} />
                        <span>LIVE SYSTEM</span>
                    </div>

                    <div className="wave-graph">
                        {graphBars.map((_, index) => (
                            <i key={index} />
                        ))}
                    </div>

                    <small>PROCESSING DATA</small>
                </div>

                {/* PARTICLES */}
                <div className="particle-field">
                    {particles.map((_, index) => (
                        <i
                            key={index}
                            style={{
                                "--particle-x": `${(index * 37) % 100}%`,
                                "--particle-y": `${(index * 61) % 100}%`,
                                "--particle-delay": `${(index % 8) * -0.7}s`,
                                "--particle-duration": `${4 + (index % 5)}s`,
                            }}
                        />
                    ))}
                </div>

                {/* FLOOR */}
                <div className="hangar-floor">
                    <div className="floor-grid" />
                    <div className="floor-center-line" />
                    <div className="floor-glow" />

                    <div className="floor-mark mark-left" />
                    <div className="floor-mark mark-right" />
                </div>

                {/* FLOOR DATA */}
                <div className="floor-console console-left">
                    <Database size={16} />
                    <span>DATA STORAGE</span>
                    <b>98.7%</b>
                </div>

                <div className="floor-console console-right">
                    <ShieldCheck size={16} />
                    <span>SECURITY</span>
                    <b>ACTIVE</b>
                </div>

                {/* FOREGROUND LIGHT */}
                <div className="foreground-glow" />

                {/* FOOTER */}
                <div className="coding-footer">

                    <div>
                        <Terminal size={15} />
                        <span>THE ONLY LIMIT IS YOUR IMAGINATION</span>
                    </div>

                    <div className="footer-status">
                        <Zap size={14} />
                        <span>POWER 100%</span>
                        <Globe size={14} />
                    </div>

                </div>

            </div>
        </section>
    );
}
