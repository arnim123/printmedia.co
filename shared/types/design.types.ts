// ============================================================
// PrintCraft Studio — Shared Design Types
// ============================================================

export type ObjectType = 'text' | 'image' | 'shape' | 'qrcode' | 'barcode' | 'group' | 'svg';

export type ShapeType = 
  | 'rectangle' | 'circle' | 'triangle' | 'polygon' 
  | 'arrow' | 'star' | 'heart' | 'line' | 'ellipse';

export type BlendMode = 
  | 'normal' | 'multiply' | 'screen' | 'overlay' 
  | 'darken' | 'lighten' | 'color-dodge' | 'color-burn'
  | 'hard-light' | 'soft-light' | 'difference' | 'exclusion';

export type TextAlign = 'left' | 'center' | 'right' | 'justify';
export type FontStyle = 'normal' | 'italic';
export type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
export type TextDecoration = 'none' | 'underline' | 'line-through';
export type TextTransform = 'none' | 'uppercase' | 'lowercase' | 'capitalize';

export interface GradientStop {
  offset: number;
  color: string;
}

export interface GradientFill {
  type: 'linear' | 'radial';
  angle?: number;
  stops: GradientStop[];
}

export interface ShadowConfig {
  enabled: boolean;
  color: string;
  blur: number;
  offsetX: number;
  offsetY: number;
}

export interface StrokeConfig {
  enabled: boolean;
  color: string;
  width: number;
  dashArray?: number[];
}

export interface BaseObject {
  id: string;
  type: ObjectType;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  visible: boolean;
  locked: boolean;
  blendMode: BlendMode;
  shadow: ShadowConfig;
  stroke: StrokeConfig;
  filters?: ObjectFilter[];
}

export interface TextObject extends BaseObject {
  type: 'text';
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: FontWeight;
  fontStyle: FontStyle;
  textDecoration: TextDecoration;
  textTransform: TextTransform;
  textAlign: TextAlign;
  lineHeight: number;
  letterSpacing: number;
  fill: string;
  gradientFill?: GradientFill;
  padding: number;
}

export interface ImageObject extends BaseObject {
  type: 'image';
  src: string;
  originalSrc: string;
  cropX?: number;
  cropY?: number;
  cropWidth?: number;
  cropHeight?: number;
  flipX: boolean;
  flipY: boolean;
  brightness: number;
  contrast: number;
  saturation: number;
  hue: number;
  blur: number;
}

export interface ShapeObject extends BaseObject {
  type: 'shape';
  shapeType: ShapeType;
  fill: string;
  gradientFill?: GradientFill;
  cornerRadius?: number;
  sides?: number; // for polygon
  innerRadius?: number; // for star
  outerRadius?: number; // for star
  numPoints?: number; // for star
  points?: number[]; // for line/arrow
}

export interface QRCodeObject extends BaseObject {
  type: 'qrcode';
  data: string;
  fgColor: string;
  bgColor: string;
  includeMargin: boolean;
  level: 'L' | 'M' | 'Q' | 'H';
  imageUrl?: string; // logo in center
}

export interface BarcodeObject extends BaseObject {
  type: 'barcode';
  data: string;
  format: 'CODE128' | 'CODE39' | 'EAN13' | 'EAN8' | 'UPC' | 'ITF14';
  lineColor: string;
  background: string;
  displayValue: boolean;
  fontSize: number;
}

export interface GroupObject extends BaseObject {
  type: 'group';
  children: CanvasObject[];
}

export type CanvasObject = TextObject | ImageObject | ShapeObject | QRCodeObject | BarcodeObject | GroupObject;

export interface ObjectFilter {
  type: 'blur' | 'brightness' | 'contrast' | 'grayscale' | 'sepia' | 'hue' | 'saturation' | 'sharpen';
  value: number;
}

export interface PageBackground {
  type: 'color' | 'gradient' | 'image' | 'pattern';
  color?: string;
  gradient?: GradientFill;
  imageSrc?: string;
  patternSrc?: string;
}

export interface Page {
  id: string;
  name: string;
  objects: CanvasObject[];
  background: PageBackground;
  width: number;
  height: number;
}

export interface DesignData {
  pages: Page[];
  activePage: number;
  productType: string;
  productSize: string;
  unit: 'mm' | 'in' | 'px';
  dpi: number;
}

export interface GuidelineConfig {
  bleed: number;     // in mm
  safeMargin: number; // in mm
  showBleed: boolean;
  showSafeArea: boolean;
  showCropMarks: boolean;
  showGrid: boolean;
  gridSize: number;
  snapEnabled: boolean;
  snapThreshold: number;
  showRulers: boolean;
  showSmartGuides: boolean;
}
