
import { useCallback, useEffect, useRef, useState } from "react";
import "./EntranceScene.css";

const CORRECT_PASSWORD = "1012";
const VIDEO_LIMIT = 8;
const PORTAL_DURATION = 1150;

export default function EntranceScene({
    active,
    onAccessGranted,
    onComplete,
    manualVideoScroll = 0,
}) {
    const videoRef = useRef(null);
    const unlockedRef = useRef(false);
    const portalStartedRef = useRef(false);
    const activeRef = useRef(active);
    const onCompleteRef = useRef(onComplete);
    const lastScrollRef = useRef(manualVideoScroll);
    const portalTimerRef = useRef(null);

    const [passwordOpen, setPasswordOpen] = useState(false);
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [unlocked, setUnlocked] = useState(false);
    const [portalActive, setPortalActive] = useState(false);
    const [videoProgress, setVideoProgress] = useState(0);

    useEffect(() => {
        activeRef.current = active;
    }, [active]);

    useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    const startPortal = useCallback(() => {
        if (
            !unlockedRef.current ||
            portalStartedRef.current ||
            !activeRef.current
        ) {
            return;
        }

        portalStartedRef.current = true;
        videoRef.current?.pause();
        setPasswordOpen(false);
        setPortalActive(true);

        clearTimeout(portalTimerRef.current);

        portalTimerRef.current = setTimeout(() => {
            setPortalActive(false);
            onCompleteRef.current?.();
        }, PORTAL_DURATION);
    }, []);

    const handleVideoTimeUpdate = useCallback(() => {
        const video = videoRef.current;
        if (!video) return;

        const currentTime = Math.min(video.currentTime, VIDEO_LIMIT);

        setVideoProgress(currentTime / VIDEO_LIMIT);

        if (currentTime >= VIDEO_LIMIT) {
            video.pause();
            startPortal();
        }
    }, [startPortal]);

    const handleUnlock = async (event) => {
        event.preventDefault();

        if (password.trim() !== CORRECT_PASSWORD) {
            setError("ACCESS DENIED — INVALID SECURITY CODE");
            setPassword("");
            return;
        }

        const video = videoRef.current;

        if (!video) {
            setError("ENTRANCE VIDEO NOT FOUND");
            return;
        }

        try {
            setError("");

            video.pause();
            video.currentTime = 0;

            await video.play();

            unlockedRef.current = true;
            setUnlocked(true);
            setPasswordOpen(false);
            setPassword("");
            setVideoProgress(0);

            onAccessGranted?.();
        } catch (playError) {
            console.error("Entrance video error:", playError);

            unlockedRef.current = false;
            setUnlocked(false);

            setError("VIDEO COULD NOT PLAY. PLEASE TRY AGAIN.");
            setPasswordOpen(true);
        }
    };

    // Manual scrolling controls entrance video progress.
    useEffect(() => {
        if (!active || !unlocked || portalStartedRef.current) {
            lastScrollRef.current = manualVideoScroll;
            return;
        }

        const difference =
            manualVideoScroll - lastScrollRef.current;

        lastScrollRef.current = manualVideoScroll;

        if (Math.abs(difference) < 0.001) return;

        const video = videoRef.current;
        if (!video) return;

        const nextTime = Math.max(
            0,
            Math.min(
                VIDEO_LIMIT,
                video.currentTime + difference
            )
        );

        video.currentTime = nextTime;
        setVideoProgress(nextTime / VIDEO_LIMIT);

        if (nextTime >= VIDEO_LIMIT) {
            startPortal();
        }
    }, [manualVideoScroll, active, unlocked, startPortal]);

    // Reset entrance whenever the scene becomes active.
    useEffect(() => {
        if (!active) {
            videoRef.current?.pause();
            return;
        }

        unlockedRef.current = false;
        portalStartedRef.current = false;
        lastScrollRef.current = manualVideoScroll;

        setUnlocked(false);
        setPasswordOpen(false);
        setPassword("");
        setError("");
        setPortalActive(false);
        setVideoProgress(0);

        if (videoRef.current) {
            videoRef.current.pause();

            try {
                videoRef.current.currentTime = 0;
            } catch {
                // Video metadata may not be ready yet.
            }
        }

        return () => {
            videoRef.current?.pause();
            clearTimeout(portalTimerRef.current);
        };
    }, [active]);

    useEffect(() => {
        return () => {
            clearTimeout(portalTimerRef.current);
        };
    }, []);

    return (
        <section
            className={`entrance-scene ${active ? "scene-active" : ""}`}
            aria-hidden={!active}
        >
            <div className="entrance-video-stage">

                {/* VIDEO AND ROBOTS SHARE THE SAME CAMERA */}
                <div
                    className="entrance-camera-layer"
                    style={{
                        transform: `scale(${1 + videoProgress * 0.22})`,
                    }}
                >
                    <video
                        ref={videoRef}
                        className="entrance-gate-video"
                        src="/entrance.mp4"
                        muted
                        playsInline
                        preload="auto"
                        loop={false}
                        controls={false}
                        disablePictureInPicture
                        onTimeUpdate={handleVideoTimeUpdate}
                    />

                    {/* MOBILE GATE ROBOTS */}
                    <div
                        className="mobile-gate-guards"
                        aria-hidden="true"
                    >
                        <img
                            className="mobile-gate-robot mobile-gate-robot-left"
                            src="/guardian-robot.png"
                            alt=""
                            draggable="false"
                        />

                        <img
                            className="mobile-gate-robot mobile-gate-robot-right"
                            src="/guardian-robot-right.png"
                            alt=""
                            draggable="false"
                        />
                    </div>
                </div>

                {/* GATE BUTTON */}
                {!unlocked && !portalActive && (
                    <button
                        type="button"
                        className="gate-lock-hotspot"
                        aria-label="Open security gateway"
                        onClick={() => {
                            setError("");
                            setPassword("");
                            setPasswordOpen(true);
                        }}
                    />
                )}

                {/* ACCESS HINT */}
                {!unlocked && !passwordOpen && (
                    <div className="gate-access-hint">
                        <span>●</span> TAP THE CENTRAL GATE TO ACCESS
                    </div>
                )}

                {/* VIDEO PROGRESS */}
                {unlocked && !portalActive && (
                    <div className="entrance-progress">
                        <div className="entrance-progress-track">
                            <div
                                className="entrance-progress-fill"
                                style={{
                                    width: `${videoProgress * 100}%`,
                                }}
                            />
                        </div>

                        <span>
                            GATE ACTIVATION{" "}
                            {Math.round(videoProgress * 100)}%
                        </span>

                        <small>
                            SCROLL UP TO APPROACH · DOWN TO RETREAT
                        </small>
                    </div>
                )}
            </div>

            {/* SECURITY PASSWORD MODAL */}
            {passwordOpen && active && (
                <div
                    className="security-modal-overlay"
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            setPasswordOpen(false);
                        }
                    }}
                >
                    <form
                        className="security-modal"
                        onSubmit={handleUnlock}
                    >
                        <button
                            type="button"
                            className="security-modal-close"
                            onClick={() => setPasswordOpen(false)}
                        >
                            ×
                        </button>

                        <div className="security-icon">
                            <span>⌑</span>
                        </div>

                        <p className="security-eyebrow">
                            MUDASSIR // SECURITY SYSTEM
                        </p>

                        <h2>GATE ACCESS</h2>

                        <p className="security-description">
                            Identity verification required. Enter your
                            security passkey to activate the gateway.
                        </p>

                        <label
                            className="security-input-label"
                            htmlFor="gate-password"
                        >
                            ENTER PASS KEY
                        </label>

                        <input
                            id="gate-password"
                            className="security-password-input"
                            type="password"
                            inputMode="numeric"
                            autoComplete="off"
                            maxLength={12}
                            placeholder="ENTER SECURITY CODE"
                            value={password}
                            onChange={(event) => {
                                setPassword(event.target.value);
                                setError("");
                            }}
                            autoFocus
                            required
                        />

                        {error && (
                            <p className="security-error">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="security-submit-button"
                        >
                            UNLOCK GATE
                        </button>

                        <p className="security-footer">
                            AUTHORIZED ACCESS ONLY
                        </p>
                    </form>
                </div>
            )}

            {/* FAST PORTAL TRANSITION */}
            {portalActive && (
                <div className="portal-transition">
                    <img
                        className="portal-transition-image"
                        src="/oo.jfif"
                        alt="Portal transition"
                        draggable="false"
                    />
                    <div className="portal-white-flash" />
                </div>
            )}
        </section>
    );
}
