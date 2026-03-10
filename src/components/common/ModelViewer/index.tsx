import React, { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  PerspectiveCamera,
  useGLTF,
  Environment,
  Html,
} from '@react-three/drei';
import * as THREE from 'three';
import '@google/model-viewer';

type ModelViewerProps = {
  modelPath: string;
  iosModelPath: string;
  isMobile: boolean;
};

// declare global {
//   // eslint-disable-next-line @typescript-eslint/no-namespace
//   namespace JSX {
//     interface IntrinsicElements {
//       'model-viewer': React.DetailedHTMLProps<
//         React.AllHTMLAttributes<
//           Partial<globalThis.HTMLElementTagNameMap['model-viewer']>
//         >,
//         Partial<globalThis.HTMLElementTagNameMap['model-viewer']>
//       >;
//     }
//   }
// }

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<
        React.AllHTMLAttributes<
          Partial<{
            src: string;
            'ios-src': string;
            ar: boolean;
            'auto-rotate': boolean;
            'camera-controls': boolean;
            'shadow-intensity': string;
            alt: string;
            // Add any other relevant properties here
          }>
        >,
        Partial<globalThis.HTMLElementTagNameMap['model-viewer']>
      >;
    }
  }
}

const Loader: React.FC = () => {
  return (
    <Html center>
      <div style={{ color: 'black', fontSize: '24px' }}>Loading model...</div>
    </Html>
  );
};

const ARModelViewer: React.FC<ModelViewerProps> = ({
  modelPath,
  isMobile,
  iosModelPath,
}) => {
  const Model = () => {
    const gltf = useGLTF(modelPath);

    useEffect(() => {
      const box = new THREE.Box3().setFromObject(gltf.scene);
      const center = new THREE.Vector3();
      box.getCenter(center);
      gltf.scene.position.sub(center); // Center the model
      // Adjust materials to ensure they properly handle lighting and color encoding
      gltf.scene.traverse((child: THREE.Object3D) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          if (mesh.material && 'map' in mesh.material) {
            // const material = mesh.material as THREE.MeshStandardMaterial;

            let material: THREE.MeshStandardMaterial;

            if (Array.isArray(mesh.material)) {
              // If it's an array, access the first material or whichever index you need
              material = mesh.material[0] as THREE.MeshStandardMaterial;
            } else {
              // If it's a single material, cast it directly
              material = mesh.material as THREE.MeshStandardMaterial;
            }

            // if (material.map) {
            //   material.map.encoding = THREE.sRGBEncoding; // Ensure correct encoding
            // }
            material.envMapIntensity = 1; // Adjust environment map intensity if applicable
            material.needsUpdate = true;
          }
        }
      });
    }, [gltf]);

    return <primitive object={gltf.scene} />;
  };

  const defaultProps = {
    glbLink: modelPath,
    usdzLink: iosModelPath,
    loading: 'eager',
    reveal: 'auto',
    autoRotate: false,
    cameraControls: true,
    shadowIntensity: '0',
    shadowSoftness: '0',
    exposure: '2',
    ar: true,
    arModes: 'webxr scene-viewer quick-look',
    arScale: 'auto',
    arPlacement: 'wall',
    alt: 'A 3D model',
  };

  /* Model Viewer Code */

  return (
    <>
      {isMobile && (
        <model-viewer
          // ref={modelViewerRef}
          // poster={defaultProps.img}
          // src={'https://modelviewer.dev/shared-assets/models/NeilArmstrong.glb'}
          // src={'https://ws-mycloset.s3.ap-south-1.amazonaws.com/ar/models/24833.glb'}
          // src='/images/ar/Astronaut.glb'
          src={modelPath}
          ios-src={iosModelPath}
          // ar={true}
          touch-action="pan-y"
          ar-modes={defaultProps.arModes}
          // ar
          auto-rotate
          camera-controls
          shadow-intensity={defaultProps.shadowIntensity}
          alt={defaultProps.alt}
          camera-orbit="40deg 80deg"
          ar-scale="fixed"
          quick-look-browsers="safari chrome"
          data-js-focus-visible
          ar-status="not-presenting"
          style={{
            display: 'block',
            backgroundColor: '#f0f5f5',
            width: '100%',
            minHeight: '80vh',
          }}
        >
          <div className="ar-controls"></div>
        </model-viewer>
      )}

      {!isMobile && (
        <Canvas style={{ width: '100%', height: '100%' }}>
          <PerspectiveCamera
            makeDefault
            position={isMobile ? [0, 0, 6] : [0, 0, 4]}
            fov={35}
          />
          <Suspense fallback={<Loader />}>
            <ambientLight intensity={1.2} />{' '}
            <directionalLight position={[10, 10, 5]} intensity={1.5} />
            <Model />
            <OrbitControls
              enableZoom={true}
              autoRotate={true} // Enable auto rotation
              autoRotateSpeed={1.5} // Set the rotation speed (adjust as needed)
              maxPolarAngle={Math.PI}
              minPolarAngle={0}
            />
            <Environment preset="sunset" />{' '}
          </Suspense>
        </Canvas>
      )}
    </>
  );
};

export default ARModelViewer;
