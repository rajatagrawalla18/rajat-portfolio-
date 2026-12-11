import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingContext";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../utils/loadingProgress";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading } = useLoading();
  const [sceneError, setSceneError] = useState(false);

  useEffect(() => {
    const canvas = canvasDiv.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const container = { width: rect.width, height: rect.height };
    const scene = sceneRef.current;
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });
    renderer.setSize(container.width, container.height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    canvas.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(
      14.5,
      container.width / container.height,
      0.1,
      1000
    );
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    camera.updateProjectionMatrix();

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Mesh | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    let character: THREE.Object3D | null = null;
    let touchTarget: HTMLElement | null = null;
    let touchTimeout: number | undefined;
    let introTimeout: number | undefined;
    let animationFrame = 0;
    let isDisposed = false;
    let removeHoverListeners = () => {};

    const light = setLighting(scene);
    const progress = setProgress(setLoading);
    const { loadCharacter } = setCharacter(renderer, scene, camera);
    const mouse = { x: 0, y: 0 };
    const interpolation = { x: 0.1, y: 0.2 };
    const clock = new THREE.Clock();

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => {
        mouse.x = x;
        mouse.y = y;
      });
    };
    const onTouchMove = (event: TouchEvent) => {
      handleTouchMove(event, (x, y) => {
        mouse.x = x;
        mouse.y = y;
      });
    };
    const onTouchStart = (event: TouchEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      touchTarget = event.target;
      touchTimeout = window.setTimeout(() => {
        touchTarget?.addEventListener("touchmove", onTouchMove, {
          passive: true,
        });
      }, 200);
    };
    const onTouchEnd = () => {
      if (touchTimeout !== undefined) clearTimeout(touchTimeout);
      touchTarget?.removeEventListener("touchmove", onTouchMove);
      touchTarget = null;
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse.x = x;
        mouse.y = y;
        interpolation.x = interpolationX;
        interpolation.y = interpolationY;
      });
    };
    const landingDiv = document.getElementById("landingDiv");
    const onResize = () => {
      if (character) {
        handleResize(renderer, camera, canvasDiv, character);
      }
    };
    const animate = () => {
      animationFrame = window.requestAnimationFrame(animate);
      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
      }
      light.setPointLight(screenLight);
      mixer?.update(clock.getDelta());
      renderer.render(scene, camera);
    };

    document.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);
    landingDiv?.addEventListener("touchstart", onTouchStart);
    landingDiv?.addEventListener("touchend", onTouchEnd);
    animate();

    void loadCharacter()
      .then((gltf) => {
        if (isDisposed) return;

        const animations = setAnimations(gltf);
        character = gltf.scene;
        mixer = animations.mixer;
        const hoverElement = hoverDivRef.current;
        if (hoverElement) {
          removeHoverListeners = animations.hover(gltf, hoverElement) ?? (() => {});
        }
        scene.add(character);
        headBone = character.getObjectByName("spine006") ?? null;
        const screenLightObject = character.getObjectByName("screenlight");
        screenLight =
          screenLightObject instanceof THREE.Mesh ? screenLightObject : null;

        void progress.loaded().then(() => {
          if (isDisposed) return;
          introTimeout = window.setTimeout(() => {
            light.turnOnLights();
            animations.startIntro();
          }, 2500);
        });
      })
      .catch((error: unknown) => {
        if (isDisposed) return;
        console.error("Failed to load the 3D character.", error);
        setSceneError(true);
        progress.clear();
      });

    return () => {
      isDisposed = true;
      progress.stop();
      if (touchTimeout !== undefined) clearTimeout(touchTimeout);
      if (introTimeout !== undefined) clearTimeout(introTimeout);
      window.cancelAnimationFrame(animationFrame);
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      landingDiv?.removeEventListener("touchstart", onTouchStart);
      landingDiv?.removeEventListener("touchend", onTouchEnd);
      touchTarget?.removeEventListener("touchmove", onTouchMove);
      removeHoverListeners();
      scene.clear();
      renderer.dispose();
      if (canvas.contains(renderer.domElement)) {
        canvas.removeChild(renderer.domElement);
      }
    };
  }, [setLoading]);

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
      {sceneError && (
        <p role="alert">The 3D character could not be loaded.</p>
      )}
    </>
  );
};

export default Scene;
