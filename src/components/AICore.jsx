
import { useCallback, useEffect, useRef, useState } from "react";

import {
    BrainCircuit,
    Network,
    Cpu,
    Sparkles,
    Activity,
    Zap,
    ShieldCheck,
    Database,
} from "lucide-react";

import "./AICore.css";

const particles = Array.from({ length: 32 });
const servers = Array.from({ length: 5 });

const FINALE_ZOOM_DURATION = 700;

export default function AICore({
    active = false,
    onFinaleEnter,
}) {
    const carVideoRef = useRef(null);
    const transitionTimerRef = useRef(null);
    const enteringRef = useRef(false);

    const [finaleEntering, setFinaleEntering] = useState(false);

    // FULL SCREEN TAP TO NEXT SLIDE
    const handleFinaleEnter = useCallback(() => {
        if (!active || enteringRef.current) return;

        enteringRef.current = true;
        setFinaleEntering(true);

        transitionTimerRef.current = setTimeout(() => {
            onFinaleEnter?.();
        }, FINALE_ZOOM_DURATION);

    }, [active, onFinaleEnter]);

    // Reset when AI Core becomes active again
    useEffect(() => {
        if (active) {
            enteringRef.current = false;
            setFinaleEntering(false);
        }
    }, [active]);

    useEffect(() => {
        return () => clearTimeout(transitionTimerRef.current);
    }, []);

    // Play car video only when AI Core is active
    useEffect(() => {
        const video = carVideoRef.current;

        if (!video) return;

        if (active) {
            video.currentTime = 0;

            video.play().catch((error) => {
                console.warn("Car video autoplay failed:", error);
            });
        } else {
            video.pause();
        }

        return () => {
            video.pause();
        };
    }, [active]);

    return (
        <section
            className={`ai-scene ${active ? "scene-active" : ""} ${finaleEntering ? "ai-finale-entering" : ""
                }`}
            onClick={handleFinaleEnter}
            onTouchEnd={(e) => {
                // Prevent duplicate touch + click navigation
                if (e.target.closest("button, a")) return;
                handleFinaleEnter();
            }}
            style={{
                cursor: active && !finaleEntering ? "pointer" : "default",
            }}
        >
            <div className="reactor-world">

                {/* ATMOSPHERE */}
                <div className="reactor-atmosphere" />
                <div className="reactor-vignette" />

                {/* CEILING */}
                <div className="reactor-ceiling">
                    <div />
                    <div />
                    <div />
                </div>

                {/* BACK WALL + CAR VIDEO DISPLAY */}
                <div className="reactor-back-wall">

                    <video
                        ref={carVideoRef}
                        className="reactor-car-video"
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-hidden="true"
                    >
                        <source src="/car.mp4" type="video/mp4" />
                    </video>

                    <div className="car-video-overlay" />
                    <div className="reactor-wall-lines" />

                    <div className="reactor-heading">
                        <span>SECTOR 02 / INTELLIGENCE SYSTEM</span>
                        <h1>
                           
                       
                        </h1>
                        
            
                    </div>

                    <div className="reactor-wall-status">
                        <i />
                       
                    </div>
                </div>

                {/* SIDE SERVER TOWERS */}
                <div className="reactor-server-zone server-zone-left">
                    {servers.map((_, index) => (
                        <div className="reactor-server" key={index}>
                            <div className="reactor-server-top" />

                            {Array.from({ length: 6 }).map((_, i) => (
                                <div className="reactor-server-slot" key={i}>
                                    <i />
                                    <i />
                                    <span />
                                </div>
                            ))}

                            <div className="reactor-server-bottom" />
                        </div>
                    ))}
                </div>

                <div className="reactor-server-zone server-zone-right">
                    {servers.map((_, index) => (
                        <div className="reactor-server" key={index}>
                            <div className="reactor-server-top" />

                            {Array.from({ length: 6 }).map((_, i) => (
                                <div className="reactor-server-slot" key={i}>
                                    <i />
                                    <i />
                                    <span />
                                </div>
                            ))}

                            <div className="reactor-server-bottom" />
                        </div>
                    ))}
                </div>

                {/* CENTRAL REACTOR */}
                <div className="reactor-machine">

                    <div className="reactor-support support-top" />
                    <div className="reactor-support support-bottom" />
                    <div className="reactor-support support-left" />
                    <div className="reactor-support support-right" />

                    <div className="energy-column">
                        <div className="energy-column-inner" />
                    </div>

                    {/* OUTER RING */}
                    <div className="mechanical-ring ring-outer">
                        <div className="ring-metal" />
                        <div className="ring-teeth" />
                        <div className="ring-marker marker-one" />
                        <div className="ring-marker marker-two" />
                        <div className="ring-marker marker-three" />
                        <div className="ring-marker marker-four" />
                    </div>

                    {/* MIDDLE RING */}
                    <div className="mechanical-ring ring-middle">
                        <div className="ring-metal" />
                        <div className="ring-light" />
                        <div className="ring-bolt bolt-one" />
                        <div className="ring-bolt bolt-two" />
                        <div className="ring-bolt bolt-three" />
                        <div className="ring-bolt bolt-four" />
                    </div>

                    {/* INNER RING */}
                    <div className="mechanical-ring ring-inner">
                        <div className="ring-light" />
                        <div className="inner-spoke spoke-one" />
                        <div className="inner-spoke spoke-two" />
                        <div className="inner-spoke spoke-three" />
                    </div>

                    {/* CENTRAL CORE */}
                    <div className="reactor-core">
                        <div className="core-glass">
                            <div className="core-energy" />
                            <div className="core-energy energy-two" />
                            <div className="core-energy energy-three" />

                            <div className="core-brain">
                                <BrainCircuit size={56} />
                                <strong>AI</strong>
                            </div>
                        </div>

                        <div className="core-glass-reflection" />
                    </div>

                    {/* ENERGY ORBITS */}
                    <div className="energy-orbit energy-orbit-one">
                        <i />
                    </div>

                    <div className="energy-orbit energy-orbit-two">
                        <i />
                    </div>

                    <div className="reactor-label">
                        
                    </div>
                </div>

                {/* MECHANICAL ARMS */}
                {["top-left", "top-right", "bottom-left", "bottom-right"].map(
                    (position) => (
                        <div className={`reactor-arm arm-${position}`} key={position}>
                            <div className="arm-base" />
                            <div className="arm-segment segment-one" />
                            <div className="arm-joint joint-one" />
                            <div className="arm-segment segment-two" />
                            <div className="arm-joint joint-two" />
                            <div className="arm-tool" />
                        </div>
                    )
                )}

                {/* FLOATING PANELS */}
                <div className="reactor-panel panel-left">
                    <div className="panel-heading">
                        <Cpu size={14} />
                        CORE PROCESSOR
                    </div>

                    <div className="panel-graph">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <i key={i} />
                        ))}
                    </div>

                    <div className="panel-data">
                        <span>PROCESSING</span>
                        <b>99.8%</b>
                    </div>
                </div>

                <div className="reactor-panel panel-right">
                    <div className="panel-heading">
                        <Network size={14} />
                        NEURAL NETWORK
                    </div>

                    <div className="network-map">
                        {Array.from({ length: 9 }).map((_, i) => (
                            <i key={i} />
                        ))}
                    </div>

                    <div className="panel-data">
                        <span>CONNECTION</span>
                        <b>STABLE</b>
                    </div>
                </div>

                {/* PARTICLES */}
                <div className="reactor-particles">
                    {particles.map((_, index) => (
                        <i
                            key={index}
                            style={{
                                "--x": `${(index * 37) % 100}%`,
                                "--y": `${(index * 53) % 100}%`,
                                "--delay": `${-(index % 9)}s`,
                                "--duration": `${4 + (index % 5)}s`,
                            }}
                        />
                    ))}
                </div>

                {/* FLOOR */}
                <div className="reactor-floor">
                    <div className="reactor-floor-grid" />
                    <div className="reactor-floor-circle circle-one" />
                    <div className="reactor-floor-circle circle-two" />
                    <div className="reactor-floor-circle circle-three" />
                    <div className="reactor-floor-beam" />
                </div>

                {/* SYSTEM STATUS */}
                <div className="reactor-info info-left">
                    <Database size={15} />
                    <span>MEMORY</span>
                    <b>ACTIVE</b>
                </div>

                <div className="reactor-info info-right">
                    <ShieldCheck size={15} />
                    <span>SECURITY</span>
                    <b>100%</b>
                </div>

                {/* FOOTER */}
                <div className="reactor-footer">
                    <div>
                        <Activity size={15} />
                        <span>NEURAL NETWORK</span>
                    </div>

                    <div className="reactor-footer-center">
                        <Zap size={15} />
                        <span>ENERGY LEVEL OPTIMAL</span>
                    </div>

                    <div>
                        <Sparkles size={15} />
                        <span>AI ONLINE</span>
                    </div>
                </div>

            </div>
        </section>
    );
}
