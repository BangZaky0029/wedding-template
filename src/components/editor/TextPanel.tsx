import { useEffect, useState } from 'react';
import { Textbox } from 'fabric';
import { 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  Bold, 
  Italic,
  Type,
} from 'lucide-react';
import { useEditorStore } from '@/store/editorStore';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const fonts = [
  { value: 'Cormorant Garamond', label: 'Cormorant Garamond' },
  { value: 'Lora', label: 'Lora' },
  { value: 'Montserrat', label: 'Montserrat' },
  { value: 'Georgia', label: 'Georgia' },
  { value: 'Times New Roman', label: 'Times New Roman' },
  { value: 'Arial', label: 'Arial' },
];

const TextPanel = () => {
  const { canvas, selectedObject } = useEditorStore();
  const [textProps, setTextProps] = useState({
    fontFamily: 'Cormorant Garamond',
    fontSize: 24,
    fill: '#4a4a4a',
    textAlign: 'center',
    fontWeight: 'normal',
    fontStyle: 'normal',
    charSpacing: 0,
  });

  const isTextObject = selectedObject?.type === 'textbox' || selectedObject?.type === 'text';

  useEffect(() => {
    if (selectedObject && isTextObject) {
      const obj = selectedObject as Textbox;
      setTextProps({
        fontFamily: obj.fontFamily || 'Cormorant Garamond',
        fontSize: obj.fontSize || 24,
        fill: (obj.fill as string) || '#4a4a4a',
        textAlign: obj.textAlign || 'center',
        fontWeight: obj.fontWeight as string || 'normal',
        fontStyle: obj.fontStyle || 'normal',
        charSpacing: obj.charSpacing || 0,
      });
    }
  }, [selectedObject, isTextObject]);

  const updateProperty = (prop: string, value: any) => {
    if (selectedObject && canvas) {
      selectedObject.set(prop as keyof typeof selectedObject, value);
      canvas.renderAll();
      setTextProps((prev) => ({ ...prev, [prop]: value }));
    }
  };

  if (!isTextObject) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 p-6 text-center">
        <Type className="h-10 w-10 text-muted-foreground/50" />
        <p className="font-sans text-sm text-muted-foreground">
          Select a text element to edit its properties
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 p-4">
      <h3 className="font-serif text-lg font-semibold text-foreground">Text Properties</h3>
      
      {/* Font Family */}
      <div className="space-y-2">
        <Label className="font-sans text-xs text-muted-foreground">Font Family</Label>
        <Select
          value={textProps.fontFamily}
          onValueChange={(value) => updateProperty('fontFamily', value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {fonts.map((font) => (
              <SelectItem 
                key={font.value} 
                value={font.value}
                style={{ fontFamily: font.value }}
              >
                {font.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Font Size */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="font-sans text-xs text-muted-foreground">Font Size</Label>
          <span className="font-sans text-xs text-foreground">{textProps.fontSize}px</span>
        </div>
        <Slider
          value={[textProps.fontSize]}
          onValueChange={([value]) => updateProperty('fontSize', value)}
          min={8}
          max={120}
          step={1}
        />
      </div>

      {/* Color */}
      <div className="space-y-2">
        <Label className="font-sans text-xs text-muted-foreground">Color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={textProps.fill}
            onChange={(e) => updateProperty('fill', e.target.value)}
            className="h-10 w-14 cursor-pointer p-1"
          />
          <Input
            type="text"
            value={textProps.fill}
            onChange={(e) => updateProperty('fill', e.target.value)}
            className="flex-1 font-mono text-sm"
          />
        </div>
      </div>

      {/* Alignment */}
      <div className="space-y-2">
        <Label className="font-sans text-xs text-muted-foreground">Alignment</Label>
        <div className="flex gap-1">
          {[
            { value: 'left', icon: AlignLeft },
            { value: 'center', icon: AlignCenter },
            { value: 'right', icon: AlignRight },
          ].map(({ value, icon: Icon }) => (
            <Button
              key={value}
              variant={textProps.textAlign === value ? 'default' : 'outline'}
              size="icon"
              onClick={() => updateProperty('textAlign', value)}
              className="h-9 w-9"
            >
              <Icon className="h-4 w-4" />
            </Button>
          ))}
        </div>
      </div>

      {/* Bold & Italic */}
      <div className="space-y-2">
        <Label className="font-sans text-xs text-muted-foreground">Style</Label>
        <div className="flex gap-1">
          <Button
            variant={textProps.fontWeight === 'bold' ? 'default' : 'outline'}
            size="icon"
            onClick={() => updateProperty('fontWeight', textProps.fontWeight === 'bold' ? 'normal' : 'bold')}
            className="h-9 w-9"
          >
            <Bold className="h-4 w-4" />
          </Button>
          <Button
            variant={textProps.fontStyle === 'italic' ? 'default' : 'outline'}
            size="icon"
            onClick={() => updateProperty('fontStyle', textProps.fontStyle === 'italic' ? 'normal' : 'italic')}
            className="h-9 w-9"
          >
            <Italic className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Letter Spacing */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="font-sans text-xs text-muted-foreground">Letter Spacing</Label>
          <span className="font-sans text-xs text-foreground">{textProps.charSpacing}</span>
        </div>
        <Slider
          value={[textProps.charSpacing]}
          onValueChange={([value]) => updateProperty('charSpacing', value)}
          min={-100}
          max={1000}
          step={10}
        />
      </div>
    </div>
  );
};

export default TextPanel;
