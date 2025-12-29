import { useEffect, useRef, useCallback } from 'react';
import { Canvas as FabricCanvas, FabricObject, Textbox, Rect, Circle, Line } from 'fabric';
import { useEditorStore, CANVAS_SIZES } from '@/store/editorStore';
import { getTemplateById } from '@/data/templates';

interface CanvasEditorProps {
  templateId: string;
}

const CanvasEditor = ({ templateId }: CanvasEditorProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { 
    canvas, 
    setCanvas, 
    setSelectedObject, 
    canvasSize, 
    zoom,
    pushHistory 
  } = useEditorStore();

  const saveHistory = useCallback(() => {
    if (canvas) {
      const json = JSON.stringify(canvas.toJSON());
      pushHistory({ json });
    }
  }, [canvas, pushHistory]);

  // Initialize canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const size = CANVAS_SIZES[canvasSize];
    const fabricCanvas = new FabricCanvas(canvasRef.current, {
      width: size.width,
      height: size.height,
      backgroundColor: '#ffffff',
      preserveObjectStacking: true,
    });

    // Load template
    const template = getTemplateById(templateId);
    if (template) {
      fabricCanvas.loadFromJSON(template.canvasJson).then(() => {
        fabricCanvas.renderAll();
        // Save initial state
        const json = JSON.stringify(fabricCanvas.toJSON());
        pushHistory({ json });
      });
    }

    // Event handlers
    fabricCanvas.on('selection:created', (e) => {
      setSelectedObject(e.selected?.[0] || null);
    });

    fabricCanvas.on('selection:updated', (e) => {
      setSelectedObject(e.selected?.[0] || null);
    });

    fabricCanvas.on('selection:cleared', () => {
      setSelectedObject(null);
    });

    fabricCanvas.on('object:modified', () => {
      saveHistory();
    });

    fabricCanvas.on('object:added', () => {
      saveHistory();
    });

    setCanvas(fabricCanvas);

    return () => {
      fabricCanvas.dispose();
      setCanvas(null);
    };
  }, [templateId, canvasSize]);

  // Apply zoom
  useEffect(() => {
    if (canvas && containerRef.current) {
      canvas.setZoom(zoom);
      const size = CANVAS_SIZES[canvasSize];
      canvas.setDimensions({
        width: size.width * zoom,
        height: size.height * zoom,
      });
    }
  }, [zoom, canvas, canvasSize]);

  return (
    <div 
      ref={containerRef}
      className="flex flex-1 items-center justify-center overflow-auto bg-muted/30 p-8"
    >
      <div 
        className="wedding-shadow-lg rounded-lg"
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        }}
      >
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
};

export default CanvasEditor;

// Utility functions for canvas manipulation
export const addTextToCanvas = (canvas: FabricCanvas, text: string, options = {}) => {
  const textbox = new Textbox(text, {
    left: 100,
    top: 100,
    fontSize: 24,
    fontFamily: 'Cormorant Garamond',
    fill: '#4a4a4a',
    width: 200,
    textAlign: 'center',
    ...options,
  });
  canvas.add(textbox);
  canvas.setActiveObject(textbox);
  canvas.renderAll();
};

export const addShapeToCanvas = (canvas: FabricCanvas, type: 'rect' | 'circle' | 'line') => {
  let shape: FabricObject;
  
  switch (type) {
    case 'rect':
      shape = new Rect({
        left: 100,
        top: 100,
        width: 100,
        height: 100,
        fill: '#d4a5a5',
        rx: 8,
        ry: 8,
      });
      break;
    case 'circle':
      shape = new Circle({
        left: 100,
        top: 100,
        radius: 50,
        fill: '#d4a5a5',
      });
      break;
    case 'line':
      shape = new Line([0, 0, 150, 0], {
        left: 100,
        top: 100,
        stroke: '#c9a96e',
        strokeWidth: 2,
      });
      break;
    default:
      return;
  }
  
  canvas.add(shape);
  canvas.setActiveObject(shape);
  canvas.renderAll();
};

export const deleteSelectedObject = (canvas: FabricCanvas) => {
  const activeObject = canvas.getActiveObject();
  if (activeObject) {
    canvas.remove(activeObject);
    canvas.renderAll();
  }
};

export const duplicateSelectedObject = (canvas: FabricCanvas) => {
  const activeObject = canvas.getActiveObject();
  if (activeObject) {
    activeObject.clone().then((cloned: FabricObject) => {
      cloned.set({
        left: (cloned.left || 0) + 20,
        top: (cloned.top || 0) + 20,
      });
      canvas.add(cloned);
      canvas.setActiveObject(cloned);
      canvas.renderAll();
    });
  }
};

export const bringForward = (canvas: FabricCanvas) => {
  const activeObject = canvas.getActiveObject();
  if (activeObject) {
    canvas.bringObjectForward(activeObject);
    canvas.renderAll();
  }
};

export const sendBackward = (canvas: FabricCanvas) => {
  const activeObject = canvas.getActiveObject();
  if (activeObject) {
    canvas.sendObjectBackwards(activeObject);
    canvas.renderAll();
  }
};
