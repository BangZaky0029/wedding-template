import {
  Type,
  Square,
  Circle,
  Minus,
  Image,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useEditorStore } from '@/store/editorStore';
import {
  addTextToCanvas,
  addShapeToCanvas,
  deleteSelectedObject,
  duplicateSelectedObject,
  bringForward,
  sendBackward,
} from './CanvasEditor';

interface ToolbarProps {
  onImageUpload: () => void;
}

const Toolbar = ({ onImageUpload }: ToolbarProps) => {
  const { 
    canvas, 
    selectedObject, 
    undo, 
    redo, 
    canUndo, 
    canRedo,
    zoom,
    setZoom,
  } = useEditorStore();

  const handleAddText = () => {
    if (canvas) {
      addTextToCanvas(canvas, 'Your Text Here');
    }
  };

  const handleAddShape = (type: 'rect' | 'circle' | 'line') => {
    if (canvas) {
      addShapeToCanvas(canvas, type);
    }
  };

  const handleDelete = () => {
    if (canvas) {
      deleteSelectedObject(canvas);
    }
  };

  const handleDuplicate = () => {
    if (canvas) {
      duplicateSelectedObject(canvas);
    }
  };

  const handleBringForward = () => {
    if (canvas) {
      bringForward(canvas);
    }
  };

  const handleSendBackward = () => {
    if (canvas) {
      sendBackward(canvas);
    }
  };

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 0.1, 2));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 0.1, 0.5));
  };

  const ToolButton = ({ 
    icon: Icon, 
    label, 
    onClick, 
    disabled = false 
  }: { 
    icon: React.ElementType; 
    label: string; 
    onClick: () => void;
    disabled?: boolean;
  }) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClick}
          disabled={disabled}
          className="h-9 w-9 text-foreground hover:bg-secondary hover:text-primary disabled:opacity-40"
        >
          <Icon className="h-4 w-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );

  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-2 shadow-sm">
      {/* Add Elements */}
      <ToolButton icon={Type} label="Add Text" onClick={handleAddText} />
      <ToolButton icon={Square} label="Add Rectangle" onClick={() => handleAddShape('rect')} />
      <ToolButton icon={Circle} label="Add Circle" onClick={() => handleAddShape('circle')} />
      <ToolButton icon={Minus} label="Add Line" onClick={() => handleAddShape('line')} />
      <ToolButton icon={Image} label="Upload Image" onClick={onImageUpload} />
      
      <Separator orientation="vertical" className="mx-2 h-6" />
      
      {/* Object Actions */}
      <ToolButton 
        icon={Copy} 
        label="Duplicate" 
        onClick={handleDuplicate}
        disabled={!selectedObject}
      />
      <ToolButton 
        icon={Trash2} 
        label="Delete" 
        onClick={handleDelete}
        disabled={!selectedObject}
      />
      <ToolButton 
        icon={ArrowUp} 
        label="Bring Forward" 
        onClick={handleBringForward}
        disabled={!selectedObject}
      />
      <ToolButton 
        icon={ArrowDown} 
        label="Send Backward" 
        onClick={handleSendBackward}
        disabled={!selectedObject}
      />
      
      <Separator orientation="vertical" className="mx-2 h-6" />
      
      {/* History */}
      <ToolButton 
        icon={Undo2} 
        label="Undo" 
        onClick={undo}
        disabled={!canUndo()}
      />
      <ToolButton 
        icon={Redo2} 
        label="Redo" 
        onClick={redo}
        disabled={!canRedo()}
      />
      
      <Separator orientation="vertical" className="mx-2 h-6" />
      
      {/* Zoom */}
      <ToolButton icon={ZoomOut} label="Zoom Out" onClick={handleZoomOut} />
      <span className="min-w-[3rem] text-center font-sans text-sm text-muted-foreground">
        {Math.round(zoom * 100)}%
      </span>
      <ToolButton icon={ZoomIn} label="Zoom In" onClick={handleZoomIn} />
    </div>
  );
};

export default Toolbar;
