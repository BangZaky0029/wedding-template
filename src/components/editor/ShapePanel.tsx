import { useEffect, useState } from 'react';
import { Palette, Square } from 'lucide-react';
import { useEditorStore } from '@/store/editorStore';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';

const ShapePanel = () => {
  const { canvas, selectedObject } = useEditorStore();
  const [shapeProps, setShapeProps] = useState({
    fill: '#d4a5a5',
    stroke: '',
    strokeWidth: 0,
    opacity: 1,
  });

  const isShapeObject = selectedObject?.type === 'rect' || 
                        selectedObject?.type === 'circle' || 
                        selectedObject?.type === 'line';

  useEffect(() => {
    if (selectedObject && isShapeObject) {
      setShapeProps({
        fill: (selectedObject.fill as string) || '#d4a5a5',
        stroke: (selectedObject.stroke as string) || '',
        strokeWidth: selectedObject.strokeWidth || 0,
        opacity: selectedObject.opacity || 1,
      });
    }
  }, [selectedObject, isShapeObject]);

  const updateProperty = (prop: string, value: any) => {
    if (selectedObject && canvas) {
      selectedObject.set(prop as keyof typeof selectedObject, value);
      canvas.renderAll();
      setShapeProps((prev) => ({ ...prev, [prop]: value }));
    }
  };

  if (!isShapeObject) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 p-6 text-center">
        <Square className="h-10 w-10 text-muted-foreground/50" />
        <p className="font-sans text-sm text-muted-foreground">
          Select a shape element to edit its properties
        </p>
      </div>
    );
  }

  const presetColors = [
    '#d4a5a5', // Rose
    '#c9a96e', // Gold
    '#8ba88b', // Sage
    '#b8927e', // Copper
    '#5a4a4a', // Charcoal
    '#ffffff', // White
    '#f4f7f4', // Off White
    '#3a3a3a', // Dark
  ];

  return (
    <div className="flex flex-col gap-5 p-4">
      <h3 className="font-serif text-lg font-semibold text-foreground">Shape Properties</h3>
      
      {/* Fill Color */}
      <div className="space-y-2">
        <Label className="font-sans text-xs text-muted-foreground">Fill Color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={shapeProps.fill || '#ffffff'}
            onChange={(e) => updateProperty('fill', e.target.value)}
            className="h-10 w-14 cursor-pointer p-1"
          />
          <Input
            type="text"
            value={shapeProps.fill}
            onChange={(e) => updateProperty('fill', e.target.value)}
            className="flex-1 font-mono text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-1 pt-1">
          {presetColors.map((color) => (
            <button
              key={color}
              onClick={() => updateProperty('fill', color)}
              className="h-6 w-6 rounded border border-border transition-transform hover:scale-110"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Stroke Color */}
      <div className="space-y-2">
        <Label className="font-sans text-xs text-muted-foreground">Stroke Color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={shapeProps.stroke || '#000000'}
            onChange={(e) => updateProperty('stroke', e.target.value)}
            className="h-10 w-14 cursor-pointer p-1"
          />
          <Input
            type="text"
            value={shapeProps.stroke}
            onChange={(e) => updateProperty('stroke', e.target.value)}
            className="flex-1 font-mono text-sm"
            placeholder="No stroke"
          />
        </div>
      </div>

      {/* Stroke Width */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="font-sans text-xs text-muted-foreground">Stroke Width</Label>
          <span className="font-sans text-xs text-foreground">{shapeProps.strokeWidth}px</span>
        </div>
        <Slider
          value={[shapeProps.strokeWidth]}
          onValueChange={([value]) => updateProperty('strokeWidth', value)}
          min={0}
          max={20}
          step={1}
        />
      </div>

      {/* Opacity */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="font-sans text-xs text-muted-foreground">Opacity</Label>
          <span className="font-sans text-xs text-foreground">{Math.round(shapeProps.opacity * 100)}%</span>
        </div>
        <Slider
          value={[shapeProps.opacity]}
          onValueChange={([value]) => updateProperty('opacity', value)}
          min={0}
          max={1}
          step={0.05}
        />
      </div>
    </div>
  );
};

export default ShapePanel;
