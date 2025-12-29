import { create } from 'zustand';
import { Canvas as FabricCanvas, FabricObject } from 'fabric';

export type CanvasSize = 'A5' | 'A6' | 'INSTAGRAM';

export const CANVAS_SIZES: Record<CanvasSize, { width: number; height: number; label: string }> = {
  A5: { width: 420, height: 595, label: 'A5 (148×210mm)' },
  A6: { width: 297, height: 420, label: 'A6 (105×148mm)' },
  INSTAGRAM: { width: 540, height: 960, label: 'Instagram Story' },
};

export interface HistoryState {
  json: string;
}

interface EditorState {
  canvas: FabricCanvas | null;
  setCanvas: (canvas: FabricCanvas | null) => void;
  
  selectedObject: FabricObject | null;
  setSelectedObject: (obj: FabricObject | null) => void;
  
  canvasSize: CanvasSize;
  setCanvasSize: (size: CanvasSize) => void;
  
  currentTemplateId: string | null;
  setCurrentTemplateId: (id: string | null) => void;
  
  // History for undo/redo
  history: HistoryState[];
  historyIndex: number;
  pushHistory: (state: HistoryState) => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  
  // Zoom
  zoom: number;
  setZoom: (zoom: number) => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  canvas: null,
  setCanvas: (canvas) => set({ canvas }),
  
  selectedObject: null,
  setSelectedObject: (obj) => set({ selectedObject: obj }),
  
  canvasSize: 'A5',
  setCanvasSize: (size) => set({ canvasSize: size }),
  
  currentTemplateId: null,
  setCurrentTemplateId: (id) => set({ currentTemplateId: id }),
  
  history: [],
  historyIndex: -1,
  
  pushHistory: (state) => {
    const { history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(state);
    // Keep last 50 states
    if (newHistory.length > 50) {
      newHistory.shift();
    }
    set({ history: newHistory, historyIndex: newHistory.length - 1 });
  },
  
  undo: () => {
    const { canvas, history, historyIndex } = get();
    if (historyIndex > 0 && canvas) {
      const newIndex = historyIndex - 1;
      const state = history[newIndex];
      canvas.loadFromJSON(JSON.parse(state.json)).then(() => {
        canvas.renderAll();
        set({ historyIndex: newIndex });
      });
    }
  },
  
  redo: () => {
    const { canvas, history, historyIndex } = get();
    if (historyIndex < history.length - 1 && canvas) {
      const newIndex = historyIndex + 1;
      const state = history[newIndex];
      canvas.loadFromJSON(JSON.parse(state.json)).then(() => {
        canvas.renderAll();
        set({ historyIndex: newIndex });
      });
    }
  },
  
  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,
  
  zoom: 1,
  setZoom: (zoom) => set({ zoom }),
}));

