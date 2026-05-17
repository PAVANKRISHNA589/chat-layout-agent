import React from 'react';
import type { LayoutJSON } from '../types';

interface JsonViewerProps {
  data: LayoutJSON;
}

const JsonViewer: React.FC<JsonViewerProps> = ({ data }) => {
  return (
    <div className="json-viewer">
      <pre>
        <code>{JSON.stringify(data, null, 2)}</code>
      </pre>
    </div>
  );
};

export default JsonViewer;
