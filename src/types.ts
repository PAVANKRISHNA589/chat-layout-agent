export interface LayoutData {
  fit?: string;
  assetId?: string;
  sourceUrl?: string;
  content?: string;
  shapeType?: string;
  preset?: string;
  showLabel?: boolean;
  backgroundColor?: string;
}

export interface LayoutStyle {
  layout: Record<string, unknown>;
  visual: {
    borderRadius?: number;
    fill?: {
      type: string;
      value?: string;
    };
    color?: {
      type: string;
      value?: string;
    };
    fontSize?: number;
    fontFamily?: string;
    fontWeight?: number;
    fontStyle?: string;
    stroke?: {
      type: string;
      value?: string;
    };
    strokeWidth?: number;
  };
}

export interface LayoutNode {
  x: number;
  y: number;
  id: string;
  nh?: number;
  nw?: number;
  nx?: number;
  ny?: number;
  data?: LayoutData;
  name: string;
  type: 'image' | 'text' | 'shape' | 'artboard';
  style?: LayoutStyle;
  width: number;
  height: number;
  parentId?: string;
  fontSizeRatio?: number;
  children?: string[];
}

export interface LayoutJSON {
  rootNodes: string[];
  imageUrl?: string;
  nodes: Record<string, LayoutNode>;
}
