
import { useCallback, useEffect, useRef, useState } from "react";

import EntranceScene from "./components/EntranceScene";
import CodingWorld from "./components/CodingWorld";
import AICore from "./components/AICore";
import BirthdayFinale from "./components/BirthdayFinale";

import "./App.css";

const TOTAL_SCENES = 4;
const TRANSITION_DURATION = 1350;
const SWIPE_THRESHOLD = 35;

export default function App() {
    const [scene, setScene] = useState(0);
    const [outgoingScene, setOutgoingScene] = useState(null);
    const [direction, setDirection] = useState("forward");
    const [manualVideoScroll, setManualVideoScroll] = useState(0);

    const sceneRef = useRef(0);
    const accessRef = useRef(false);
    const lockedRef = useRef(false);
    const touchStartY = useRef(null);
    const transitionTimer = useRef(null);

    // Keep scene ref updated.
    useEffect(() => {
        sceneRef.current = scene;
    }, [scene]);

    // Entrance access granted.
    const handleAccessGranted = useCallback(() => {
        accessRef.current = true;
    }, []);

    // Change between main scenes.
    const changeScene = useCallback((nextScene, travelDirection) => {
        if (lockedRef.current || nextScene === sceneRef.current) return;

        lockedRef.current = true;

        const previousScene = sceneRef.current;

        setDirection(travelDirection);
        setOutgoingScene(previousScene);

        sceneRef.current = nextScene;
        setScene(nextScene);

        clearTimeout(transitionTimer.current);

        transitionTimer.current = setTimeout(() => {
            setOutgoingScene(null);
            lockedRef.current = false;
            transitionTimer.current = null;
        }, TRANSITION_DURATION);
    }, []);

    // Entrance complete: move to CodingWorld.
    const handleEntranceComplete = useCallback(() => {
        if (sceneRef.current !== 0 || lockedRef.current) return;

        changeScene(1, "forward");
    }, [changeScene]);

    // Main scene navigation.
    const moveScene = useCallback((step) => {
        const current = sceneRef.current;

        // Entrance is controlled separately.
        if (current === 0) return;

        const next = Math.max(
            1,
            Math.min(TOTAL_SCENES - 1, current + step)
        );

        if (next === current) return;

        changeScene(next, step > 0 ? "forward" : "backward");
    }, [changeScene]);

    // AICore button navigation.
    const handleCoreEnter = useCallback(() => {
        moveScene(1);
    }, [moveScene]);
    const handleFinaleBack = useCallback(() => {
        if (sceneRef.current !== 3 || lockedRef.current) return;

        changeScene(2, "backward");
    }, [changeScene]);

    const handleScrollInput = useCallback((deltaY) => {
        if (lockedRef.current) return;

        // Finale handles its own navigation.
        if (sceneRef.current === 3) return;

        // Entrance video — existing working logic unchanged.
        if (sceneRef.current === 0) {
            if (!accessRef.current) return;

            setManualVideoScroll((value) => value + deltaY * 0.006);
            return;
        }

        if (Math.abs(deltaY) < 12) return;

        // SAME DIRECTION MAPPING AS ENTRANCE
        // Positive deltaY = next scene
        // Negative deltaY = previous scene
        moveScene(deltaY > 0 ? 1 : -1);

    }, [moveScene]);

    // Mouse wheel navigation.
    useEffect(() => {
        const shell = document.querySelector(".app-shell");
        if (!shell) return;

        const handleWheel = (event) => {
            event.preventDefault();
            handleScrollInput(event.deltaY);
        };

        shell.addEventListener("wheel", handleWheel, {
            passive: false,
        });

        return () => {
            shell.removeEventListener("wheel", handleWheel);
        };
    }, [handleScrollInput]);

    // Touch start.
    const handleTouchStart = useCallback((event) => {
        touchStartY.current = event.touches[0].clientY;
    }, []);

    const handleTouchEnd = useCallback((event) => {
        if (touchStartY.current === null) return;

        const endY = event.changedTouches[0].clientY;
        const difference = touchStartY.current - endY;

        touchStartY.current = null;

        if (Math.abs(difference) < SWIPE_THRESHOLD) return;

        handleScrollInput(difference);

    }, [handleScrollInput]);

    // Keyboard navigation.
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (
                event.target instanceof HTMLInputElement ||
                event.target instanceof HTMLTextAreaElement
            ) {
                return;
            }

            if (event.key === "ArrowUp") {
                event.preventDefault();
                handleScrollInput(100);
            }

            if (event.key === "ArrowDown") {
                event.preventDefault();
                handleScrollInput(-100);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [handleScrollInput]);

    // Clear transition timer on unmount.
    useEffect(() => {
        return () => clearTimeout(transitionTimer.current);
    }, []);

    // Scene animation classes.
    const getSceneClass = (sceneNumber) => {
        if (sceneNumber === scene) {
            return `scene-panel scene-current scene-enter-${direction}`;
        }

        if (sceneNumber === outgoingScene) {
            return `scene-panel scene-outgoing scene-exit-${direction}`;
        }

        return "scene-panel scene-hidden";
    };

    return (
        <main
            className="app-shell"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <div className="space-background">
                <div className="stars" />
                <div className="stars stars-two" />
                <div className="nebula" />
            </div>

            <div className="camera-world">

                {/* SCENE 0 — ENTRANCE */}
                <section className={getSceneClass(0)}>
                    <EntranceScene
                        active={scene === 0 || outgoingScene === 0}
                        onAccessGranted={handleAccessGranted}
                        onComplete={handleEntranceComplete}
                        manualVideoScroll={manualVideoScroll}
                    />
                </section>

                {/* SCENE 1 — CODING WORLD */}
                <section className={getSceneClass(1)}>
                    <CodingWorld
                        active={scene === 1}
                        onCoreEnter={handleCoreEnter}
                    />
                </section>

                {/* SCENE 2 — AI CORE */}
                <section className={getSceneClass(2)}>
                    <AICore active={scene === 2}
                        onFinaleEnter={() => changeScene(3, "forward")} />
                </section>

                {/* SCENE 3 — BIRTHDAY FINALE */}
                <section className={getSceneClass(3)}>
                    <BirthdayFinale
                        active={scene === 3}
                        onBack={handleFinaleBack}
                    />
                </section>

            </div>

            {/* Scene indicators */}
            {scene > 0 && (
                <>
                    <div className="scene-indicator">
                        <span>0{scene}</span>
                        <i />
                        <span>0{TOTAL_SCENES - 1}</span>
                    </div>

                    
                </>
            )}
        </main>
    );
}
