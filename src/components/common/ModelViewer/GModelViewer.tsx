// components/ModelViewer.tsx
import React, { useEffect } from 'react';
import '@google/model-viewer';

interface ModelViewerProps {
  src: string;
  alt?: string;
  autoRotate?: boolean;
  cameraControls?: boolean;
}

const ModelViewer: React.FC<ModelViewerProps> = ({
  src,
  alt = '3D model',
  autoRotate = true,
  cameraControls = true,
}) => {
  useEffect(() => {
    // Optionally perform any additional setup here
  }, []);

  return (
    <model-viewer
      src={src}
      alt={alt}
      auto-rotate={autoRotate}
      camera-controls={cameraControls}
      style={{ width: '100%', height: '100%' }}
    ></model-viewer>
  );
};

export default ModelViewer;
