import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF> => {
    let encryptedBlob: ArrayBuffer;
    try {
      encryptedBlob = await decryptFile(
        "/models/character.enc?v=2",
        "MyCharacter12"
      );
    } catch (error) {
      dracoLoader.dispose();
      throw error;
    }
    const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

    return new Promise<GLTF>((resolve, reject) => {
      loader.load(
        blobUrl,
        (gltf) => {
          void (async () => {
            try {
              const character = gltf.scene;
              await renderer.compileAsync(character, camera, scene);
              character.traverse((child) => {
                if (!(child instanceof THREE.Mesh)) return;

                if (child.name === "BODY.SHIRT") {
                  child.material = recolorMaterial(child.material, "#8B4513");
                } else if (child.name === "Pant") {
                  child.material = recolorMaterial(child.material, "#000000");
                }

                child.castShadow = true;
                child.receiveShadow = true;
                child.frustumCulled = true;
              });

              setCharTimeline(character, camera);
              setAllTimeline();
              character.getObjectByName("footR")?.position.setY(3.36);
              character.getObjectByName("footL")?.position.setY(3.36);
              resolve(gltf);
            } catch (error) {
              reject(error);
            } finally {
              URL.revokeObjectURL(blobUrl);
              dracoLoader.dispose();
            }
          })();
        },
        undefined,
        (error) => {
          URL.revokeObjectURL(blobUrl);
          dracoLoader.dispose();
          reject(error);
        }
      );
    });
  };

  return { loadCharacter };
};

const recolorMaterial = (
  material: THREE.Material | THREE.Material[],
  color: string
): THREE.Material | THREE.Material[] => {
  const recolor = (item: THREE.Material) => {
    if (!(item instanceof THREE.MeshStandardMaterial)) return item;
    const clone = item.clone();
    clone.color.set(color);
    return clone;
  };

  return Array.isArray(material) ? material.map(recolor) : recolor(material);
};

export default setCharacter;
