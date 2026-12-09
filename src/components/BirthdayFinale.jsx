
import { useCallback, useEffect, useRef, useState } from "react";
import {
    Sparkles,
    GlassWater,
    PartyPopper,
    Star,
    Music2,
} from "lucide-react";
import "./BirthdayFinale.css";

const IMAGE = "/mudassir-bg.jpg";
const VIDEO = "/finale2.mp4";

const MOBILE_VIDEO_PART1 = "/grand.mp4";
const MOBILE_VIDEO_PART2 = "/grand2.mp4";

const robots = [
    { id: 1, name: "ROBOT ALPHA", side: "left", delay: "0s", item: "drinks" },
    { id: 2, name: "ROBOT BETA", side: "right", delay: "-5s", item: "snacks" },
];

function WaiterRobot({ robot }) {
    return (
        <div
            className={`waiter-robot robot-${robot.id} robot-${robot.side}`}
            style={{ "--robot-delay": robot.delay }}
        >
            <div className="robot-shadow" />

            <div className="robot-body">
                <div className="robot-antenna"><span /></div>

                <div className="robot-head">
                    <div className="robot-ear robot-ear-left" />
                    <div className="robot-ear robot-ear-right" />

                    <div className="robot-face">
                        <span className="robot-eye" />
                        <span className="robot-eye" />
                        <div className="robot-mouth" />
                    </div>

                    <div className="robot-head-light" />
                </div>

                <div className="robot-neck" />

                <div className="robot-torso">
                    <div className="robot-chest-light" />

                    <div className="robot-chest-screen">
                        <span>WAITER</span>
                        <i />
                    </div>

                    <div className="robot-chest-lines" />
                </div>

                <div className="robot-arm robot-arm-left">
                    <span className="robot-upper-arm" />
                    <span className="robot-elbow" />
                    <span className="robot-lower-arm" />
                    <span className="robot-hand" />
                </div>

                <div className="robot-arm robot-arm-right">
                    <span className="robot-upper-arm" />
                    <span className="robot-elbow" />
                    <span className="robot-lower-arm" />
                    <span className="robot-hand" />
                </div>

                <div className="robot-waist" />

                <div className="robot-leg robot-leg-left">
                    <span className="robot-thigh" />
                    <span className="robot-knee" />
                    <span className="robot-shin" />
                    <span className="robot-foot" />
                </div>

                <div className="robot-leg robot-leg-right">
                    <span className="robot-thigh" />
                    <span className="robot-knee" />
                    <span className="robot-shin" />
                    <span className="robot-foot" />
                </div>

                <div className={`robot-tray robot-tray-${robot.item}`}>
                    <div className="tray-plate" />

                    {robot.item === "drinks" ? (
                        <>
                            <div className="cold-drink drink-one">
                                <i />
                                <span />
                            </div>
                            <div className="cold-drink drink-two">
                                <i />
                                <span />
                            </div>
                            <div className="drink-cup"><i /></div>
                        </>
                    ) : (
                        <>
                            <div className="snack-bowl">
                                <span />
                                <span />
                                <span />
                                <i />
                            </div>
                            <div className="snack-box">
                                <span>SNACKS</span>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="robot-name-tag">{robot.name}</div>
        </div>
    );
}

function FloatingDecoration() {
    return (
        <>
            <div className="holo-ring holo-ring-one" />
            <div className="holo-ring holo-ring-two" />
            <div className="holo-platform" />

            <div className="decoration-orb orb-one" />
            <div className="decoration-orb orb-two" />
            <div className="decoration-orb orb-three" />

            <div className="floating-icon floating-icon-one">
                <GlassWater />
            </div>

            <div className="floating-icon floating-icon-two">
                <PartyPopper />
            </div>

            <div className="floating-icon floating-icon-three">
                <Star />
            </div>

            <div className="robot-stage-label">
                <span className="live-dot" />
                ROBOTIC CELEBRATION SYSTEM ONLINE
            </div>
        </>
    );
}

export default function BirthdayFinale({ active = false, onBack }) {
    const [showVideo, setShowVideo] = useState(false);
    const [transitioning, setTransitioning] = useState(false);
    const [videoEnded, setVideoEnded] = useState(false);
    const [hideWaiterRobots, setHideWaiterRobots] = useState(false);
    const [mobileVideoPart, setMobileVideoPart] = useState(1);

    const [isMobile, setIsMobile] = useState(
        () => window.matchMedia("(max-width: 700px)").matches
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 700px)");

        const handleChange = (event) => {
            setIsMobile(event.matches);
        };

        mediaQuery.addEventListener("change", handleChange);

        return () => {
            mediaQuery.removeEventListener("change", handleChange);
        };
    }, []);

    const videoRef = useRef(null);
    const mobileVideo1Ref = useRef(null);
    const mobileVideo2Ref = useRef(null);

    const audioRef = useRef(null);
    const timerRef = useRef(null);
    const touchStartRef = useRef(null);
    const busyRef = useRef(false);

    const changeSlide = useCallback((next) => {
        if (!active || busyRef.current || next === showVideo) return;

        busyRef.current = true;

        setTransitioning(true);
        setShowVideo(next);

        window.clearTimeout(timerRef.current);

        timerRef.current = window.setTimeout(() => {
            busyRef.current = false;
            setTransitioning(false);
        }, 1050);
    }, [active, showVideo]);

    const openVideo = useCallback(() => {
        changeSlide(true);
    }, [changeSlide]);

    const backToImage = useCallback(() => {
        changeSlide(false);
    }, [changeSlide]);
    // VIDEO + BACKGROUND MUSIC CONTROL
    useEffect(() => {
        const desktopVideo = videoRef.current;
        const mobileVideo1 = mobileVideo1Ref.current;
        const mobileVideo2 = mobileVideo2Ref.current;
        const audio = audioRef.current;

        if (!audio) return;

        let audioStartTimer;
        let audioStopTimer;
        let robotHideTimer;
        const pauseAllVideos = () => {
            desktopVideo?.pause();
            mobileVideo1?.pause();
            mobileVideo2?.pause();
        };

        if (active && showVideo) {
            setVideoEnded(false);
            setHideWaiterRobots(false);

            if (!isMobile) {
                robotHideTimer = setTimeout(() => {
                    setHideWaiterRobots(true);
                }, 9000);
            }
            setMobileVideoPart(1);

            pauseAllVideos();

            if (isMobile) {
                if (mobileVideo1) {
                    mobileVideo1.currentTime = 0;
                    mobileVideo1.playbackRate = 1;
                    mobileVideo1.play().catch(() => { });
                }

                if (mobileVideo2) {
                    mobileVideo2.currentTime = 0;
                    mobileVideo2.playbackRate = 1;
                }
            } else if (desktopVideo) {
                desktopVideo.currentTime = 0;
                desktopVideo.playbackRate = 1;
                desktopVideo.play().catch(() => { });
            }

            // Audio starts 4 seconds after video starts
            audio.pause();
            audio.currentTime = 0;

            audioStartTimer = setTimeout(() => {
                audio.currentTime = 0;
                audio.play().catch(() => { });

                // Stop audio after 20 seconds
                audioStopTimer = setTimeout(() => {
                    audio.pause();
                    audio.currentTime = 20;
                }, 20000);

            }, 1000);

        } else {
            pauseAllVideos();

            audio.pause();
            audio.currentTime = 0;
        }

        return () => {
            clearTimeout(robotHideTimer);
            clearTimeout(audioStartTimer);
            clearTimeout(audioStopTimer);

            pauseAllVideos();
            audio.pause();
        };

    }, [active, showVideo, isMobile]);

    // MOBILE VIDEO 1 ENDS -> VIDEO 2 STARTS
    const handleMobileFirstEnded = () => {
        const secondVideo = mobileVideo2Ref.current;

        if (!secondVideo) return;

        setMobileVideoPart(2);

        secondVideo.currentTime = 0;
        secondVideo.playbackRate = 1;

        secondVideo.play().catch(() => {
            setVideoEnded(true);
        });
    };

    const handleMobileSecondEnded = () => {
        setVideoEnded(true);
    };

    // DESKTOP VIDEO ENDED
    const handleDesktopVideoEnded = () => {
        setVideoEnded(true);
    };

    // DESKTOP SCROLL CONTROL
    useEffect(() => {
        const handleWheel = (event) => {
            if (!active) return;

            event.preventDefault();
            event.stopPropagation();

            if (Math.abs(event.deltaY) < 10) return;

            if (event.deltaY > 0) {
                if (!showVideo) openVideo();
            } else {
                if (showVideo) {
                    backToImage();
                } else {
                    onBack?.();
                }
            }
        };

        window.addEventListener("wheel", handleWheel, {
            passive: false,
            capture: true,
        });

        return () => {
            window.removeEventListener("wheel", handleWheel, true);
        };
    }, [active, showVideo, openVideo, backToImage, onBack]);

    // MOBILE TOUCH CONTROL
    const handleTouchStart = (event) => {
        touchStartRef.current = event.touches[0].clientY;
    };

    const handleTouchEnd = (event) => {
        if (touchStartRef.current === null) return;

        const difference =
            touchStartRef.current - event.changedTouches[0].clientY;

        touchStartRef.current = null;

        if (Math.abs(difference) < 45) return;

        event.stopPropagation();

        if (difference > 0) {
            if (!showVideo) openVideo();
        } else {
            if (showVideo) {
                backToImage();
            } else {
                onBack?.();
            }
        }
    };

    // CLEANUP
    useEffect(() => {
        return () => window.clearTimeout(timerRef.current);
    }, []);

    return (
        <section
            className={`birthday-finale ${active ? "finale-active" : ""
                } ${showVideo ? "video-mode" : "image-mode"}`}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            {/* DESKTOP AMBIENCE */}
            <div className="finale-desktop-ambience">
                <div className="desktop-holo-ring desktop-ring-one" />
                <div className="desktop-holo-ring desktop-ring-two" />

                <div className="desktop-floating-orb desktop-orb-one" />
                <div className="desktop-floating-orb desktop-orb-two" />
                <div className="desktop-floating-orb desktop-orb-three" />

                <div className="desktop-floating-card desktop-card-one">
                    <Sparkles size={25} />
                    <span>AI SYSTEM</span>
                </div>

                <div className="desktop-floating-card desktop-card-two">
                    <PartyPopper size={25} />
                    <span>PARTY MODE</span>
                </div>
            </div>

            {/* IMAGE SLIDE */}
            <div
                className={`finale-image ${showVideo ? "image-zoom-out" : "image-visible"
                    }`}
                style={{ backgroundImage: `url("${IMAGE}")` }}
                onClick={openVideo}
            />

            {/* VIDEO SLIDE */}
            <div
                className={`finale-video-world ${showVideo ? "video-visible" : "video-hidden"
                    } ${transitioning ? "video-transitioning" : ""} ${videoEnded ? "video-ended" : ""
                    }`}
            >
                <audio
                    ref={audioRef}
                    src="/song2.mp3"
                    preload="auto"
                />

                {/* DESKTOP: ORIGINAL VIDEO */}
                {!isMobile && (
                    <video
                        ref={videoRef}
                        className="finale-celebration-video"
                        src={VIDEO}
                        autoPlay
                        muted
                        playsInline
                        preload="auto"
                        onEnded={handleDesktopVideoEnded}
                    />
                )}

                {/* MOBILE: TWO SEPARATE VIDEOS */}
                {isMobile && (
                    <div className="mobile-video-stack">
                        <video
                            ref={mobileVideo1Ref}
                            className={`finale-celebration-video mobile-part-one ${mobileVideoPart === 1 ? "mobile-part-visible" : ""
                                }`}
                            src={MOBILE_VIDEO_PART1}
                            muted
                            playsInline
                            preload="auto"
                            onEnded={handleMobileFirstEnded}
                        />

                        <video
                            ref={mobileVideo2Ref}
                            className={`finale-celebration-video mobile-part-two ${mobileVideoPart === 2 ? "mobile-part-visible" : ""
                                }`}
                            src={MOBILE_VIDEO_PART2}
                            muted
                            playsInline
                            preload="auto"
                            onEnded={handleMobileSecondEnded}
                        />
                    </div>
                )}

                <div className="video-dark-overlay" />

                <FloatingDecoration />

                {/* ONLY TWO ROBOTS IN VIDEO SCENE */}
                <div
                    className={`waiter-robot-layer ${hideWaiterRobots && !isMobile ? "waiter-robots-hidden" : ""
                        }`}
                >
                    {robots.map((robot) => (
                        <WaiterRobot key={robot.id} robot={robot} />
                    ))}
                </div>

                <div className="finale-welcome-text">
                    <div className="finale-eyebrow">
                        <Sparkles size={15} />
                        THE CELEBRATION HAS BEGUN
                        <Sparkles size={15} />
                    </div>
                </div>

                <div className="finale-bottom-decoration">
                    <Music2 size={15} />
                    <span>ROBOT SERVICE • CELEBRATION MODE</span>
                    <span className="service-status">ACTIVE</span>
                </div>
            </div>

            {/* ENTER BUTTON */}
            {!showVideo && (
                <button
                    className="finale-enter-button"
                    onClick={openVideo}
                    disabled={transitioning}
                >
                    <Sparkles size={16} />
                    ENTER THE CELEBRATION
                    <Sparkles size={16} />
                </button>
            )}

            {/* RETURN BUTTON */}
            {showVideo && (
                <button
                    className="finale-return-button"
                    onClick={backToImage}
                    disabled={transitioning}
                >
                    ↓ BACK TO MUDASSIR
                </button>
            )}

            <div className="finale-mode-indicator">
                <span className={showVideo ? "status-live" : ""} />
                {showVideo ? "CELEBRATION WORLD" : "MUDASSIR"}
            </div>
        </section>
    );
}
