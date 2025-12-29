import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Type, Palette, Image, Layers, Download, Settings } from 'lucide-react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useEditorStore, CANVAS_SIZES} from '@/store/editorStore';
import type { CanvasSize } from '@/store/editorStore';
import { getTemplateById } from '@/data/templates';
import CanvasEditor from '@/components/editor/CanvasEditor';
import Toolbar from '@/components/editor/Toolbar';
import TextPanel from '@/components/editor/TextPanel';
import ShapePanel from '@/components/editor/ShapePanel';
import ImageUploader from '@/components/editor/ImageUploader';
import ExportPanel from '@/components/editor/ExportPanel';

const Editor = () => {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [activePanel, setActivePanel] = useState('text');
  
  const { canvasSize, setCanvasSize, setCurrentTemplateId } = useEditorStore();

  useEffect(() => {
    if (templateId) {
      const template = getTemplateById(templateId);
      if (!template) {
        navigate('/templates');
        return;
      }
      setCurrentTemplateId(templateId);
    }
  }, [templateId, navigate, setCurrentTemplateId]);

  const handleImageUpload = () => {
    imageInputRef.current?.click();
  };

  if (!templateId) {
    return null;
  }

  const template = getTemplateById(templateId);

  return (
    <TooltipProvider>
      <div className="flex h-screen flex-col bg-background">
        {/* Top Bar */}
        <header className="flex h-14 items-center justify-between border-b border-border bg-card px-4">
          <div className="flex items-center gap-4">
            <Link 
              to="/templates"
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="font-sans text-sm">Back</span>
            </Link>
            <div className="h-4 w-px bg-border" />
            <h1 className="font-serif text-lg font-semibold text-foreground">
              {template?.name || 'Editor'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Canvas Size Selector */}
            <Select
              value={canvasSize}
              onValueChange={(value: CanvasSize) => setCanvasSize(value)}
            >

              <SelectTrigger className="w-44">
                <Settings className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(CANVAS_SIZES).map(([key, value]) => (
                  <SelectItem key={key} value={key}>
                    {value.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Link to={`/preview/${templateId}`}>
              <Button variant="outline">
                Preview
              </Button>
            </Link>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar - Panels */}
          <aside className="w-72 flex-shrink-0 overflow-y-auto border-r border-border bg-card">
            <Tabs value={activePanel} onValueChange={setActivePanel} className="h-full">
              <TabsList className="grid w-full grid-cols-4 rounded-none border-b border-border bg-transparent p-0">
                <TabsTrigger 
                  value="text"
                  className="flex flex-col gap-1 rounded-none border-b-2 border-transparent py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <Type className="h-4 w-4" />
                  <span className="text-[10px]">Text</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="shape"
                  className="flex flex-col gap-1 rounded-none border-b-2 border-transparent py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <Palette className="h-4 w-4" />
                  <span className="text-[10px]">Shape</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="image"
                  className="flex flex-col gap-1 rounded-none border-b-2 border-transparent py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <Image className="h-4 w-4" />
                  <span className="text-[10px]">Image</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="export"
                  className="flex flex-col gap-1 rounded-none border-b-2 border-transparent py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <Download className="h-4 w-4" />
                  <span className="text-[10px]">Export</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="text" className="m-0">
                <TextPanel />
              </TabsContent>
              <TabsContent value="shape" className="m-0">
                <ShapePanel />
              </TabsContent>
              <TabsContent value="image" className="m-0">
                <ImageUploader inputRef={imageInputRef} />
              </TabsContent>
              <TabsContent value="export" className="m-0">
                <ExportPanel />
              </TabsContent>
            </Tabs>
          </aside>

          {/* Main Canvas Area */}
          <main className="flex flex-1 flex-col overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-center border-b border-border bg-muted/30 p-3">
              <Toolbar onImageUpload={handleImageUpload} />
            </div>

            {/* Canvas */}
            <CanvasEditor templateId={templateId} />
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default Editor;
