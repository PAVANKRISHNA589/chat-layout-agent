import React, { useMemo } from 'react';
import type { LayoutJSON } from '../types';

interface WireframePreviewProps {
  layout: LayoutJSON;
}

const WireframePreview: React.FC<WireframePreviewProps> = ({ layout }) => {
  const artboardId = layout.rootNodes[0];
  const artboard = layout.nodes[artboardId];

  // Calculate scaling so the artboard fits nicely in the preview container.
  // The preview container will be relative, and the artboard will be scaled.
  const previewStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#f1f5f9'
  };

  const scale = useMemo(() => {
    if (!artboard) return 1;
    // Assuming a max preview area of 600x600 for now, scale down the artboard
    const maxDimension = 500;
    const largestSide = Math.max(artboard.width, artboard.height);
    return maxDimension / largestSide;
  }, [artboard]);

  if (!artboard) {
    return <div className="wireframe-error">No valid artboard found.</div>;
  }

  const renderNode = (nodeId: string) => {
    const node = layout.nodes[nodeId];
    if (!node) return null;

    // Use absolute sizing and positioning relative to the artboard
    const nodeStyle: React.CSSProperties = {
      position: 'absolute',
      left: `${(node.x / artboard.width) * 100}%`,
      top: `${(node.y / artboard.height) * 100}%`,
      width: `${(node.width / artboard.width) * 100}%`,
      height: `${(node.height / artboard.height) * 100}%`,
      border: '1px solid rgba(0,0,0,0.2)',
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      pointerEvents: 'none',
    };

    if (node.type === 'image') {
      nodeStyle.backgroundColor = 'rgba(59, 130, 246, 0.15)'; // Deep subtle blue
      nodeStyle.border = '1px solid rgba(59, 130, 246, 0.5)';
      nodeStyle.boxShadow = 'inset 0 0 20px rgba(59, 130, 246, 0.1)';
      nodeStyle.backdropFilter = 'blur(4px)';
      return (
        <div key={node.id} style={nodeStyle} title={node.name}>
          <span className="node-label" style={{ color: '#60a5fa' }}>IMG</span>
        </div>
      );
    } else if (node.type === 'shape') {
      nodeStyle.backgroundColor = 'rgba(234, 179, 8, 0.15)'; // Gold/Yellow
      nodeStyle.border = '1px solid rgba(234, 179, 8, 0.5)';
      nodeStyle.boxShadow = 'inset 0 0 20px rgba(234, 179, 8, 0.1)';
      nodeStyle.backdropFilter = 'blur(4px)';
      if (node.data?.shapeType === 'circle') {
        nodeStyle.borderRadius = '50%';
      }
      return (
        <div key={node.id} style={nodeStyle} title={node.name}>
          <span className="node-label" style={{ color: '#facc15' }}>SHAPE</span>
        </div>
      );
    } else if (node.type === 'text') {
      nodeStyle.border = '1px solid rgba(239, 68, 68, 0.4)'; // Subtle Red
      nodeStyle.backgroundColor = 'rgba(239, 68, 68, 0.05)';
      nodeStyle.color = '#f87171';
      nodeStyle.fontSize = '9px';
      nodeStyle.textAlign = 'center';
      nodeStyle.fontWeight = '500';
      return (
        <div key={node.id} style={nodeStyle} title={node.name}>
          <div className="text-node-content">{node.data?.content || 'TXT'}</div>
        </div>
      );
    }

    return null;
  };

  return (
    <div style={previewStyle}>
      <div 
        className="artboard-canvas"
        style={{
          width: artboard.width * scale,
          height: artboard.height * scale,
          backgroundColor: '#ffffff',
          position: 'relative',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1)',
          borderRadius: '8px',
          overflow: 'hidden'
        }}
      >
        {artboard.children?.map(childId => renderNode(childId))}
      </div>
    </div>
  );
};

export default WireframePreview;
