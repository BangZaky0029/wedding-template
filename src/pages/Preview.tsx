import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Smartphone, Monitor, Download, ZoomIn, ZoomOut } from 'lucide-react';
import { Canvas as FabricCanvas } from 'fabric';
import { jsPDF } from 'jspdf';
import { Button } from '@/components/ui/button';
import { useEditorStore, CANVAS_SIZES } from '@/store/editorStore';
import { getTemplateById } from '@/data/templates';
import { toast } from 'sonner';

const Preview = () => {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [previewCanvas, setPreviewCanvas] = useState<FabricCanvas | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [zoom, setZoom] = useState(1);

  const { canvas: editorCanvas, canvasSize } = useEditorStore();

  useEffect(() => {
    if (!templateId) {
      navigate('/templates');
      return;
    }

    const template = getTemplateById(templateId);
    if (!template) {
      navigate('/templates');
      return;
    }
  }, [templateId, navigate]);

  useEffect(() => {
    if (!canvasRef.current || !editorCanvas) return;

    const size = CANVAS_SIZES[canvasSize];
    const preview = new FabricCanvas(canvasRef.current, {
      width: size.width,
      height: size.height,
      backgroundColor: '#ffffff',
      selection: false,
    });

    // Load current editor state
    const json = editorCanvas.toJSON();
    preview.loadFromJSON(json).then(() => {
      // Make all objects non-selectable
      preview.getObjects().forEach((obj) => {
        obj.set({
          selectable: false,
          evented: false,
        });
      });
      preview.renderAll();
    });

    setPreviewCanvas(preview);

    return () => {
      preview.dispose();
    };
  }, [editorCanvas, canvasSize]);

  const handleDownloadPNG = async () => {
    if (!previewCanvas) return;

    try {
      const dataUrl = previewCanvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 3,
      });

      const link = document.createElement('a');
      link.download = `wedding-invitation-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      toast.success('PNG downloaded successfully!');
    } catch (error) {
      toast.error('Failed to download');
    }
  };

  const handleDownloadPDF = async () => {
    if (!previewCanvas) return;

    try {
      const size = CANVAS_SIZES[canvasSize];
      const dataUrl = previewCanvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 3,
      });

      const pdfWidth = size.width * 0.264583;
      const pdfHeight = size.height * 0.264583;

      const pdf = new jsPDF({
        orientation: pdfHeight > pdfWidth ? 'portrait' : 'landscape',
        unit: 'mm',
        format: [pdfWidth, pdfHeight],
      });

      pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`wedding-invitation-${Date.now()}.pdf`);

      toast.success('PDF downloaded successfully!');
    } catch (error) {
      toast.error('Failed to download');
    }
  };

  const handleZoomIn = () => setZoom(Math.min(zoom + 0.1, 2));
  const handleZoomOut = () => setZoom(Math.max(zoom - 0.1, 0.3));

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      {/* Header */}
      <header className="flex h-14 items-center justify-between border-b border-border bg-card px-4">
        <div className="flex items-center gap-4">
          <Link 
            to={`/editor/${templateId}`}
            className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="font-sans text-sm">Back to Editor</span>
          </Link>
          <div className="h-4 w-px bg-border" />
          <h1 className="font-serif text-lg font-semibold text-foreground">Preview</h1>
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode */}
          <div className="flex rounded-lg border border-border bg-background p-1">
            <button
              onClick={() => setViewMode('desktop')}
              className={`rounded-md p-2 transition-colors ${
                viewMode === 'desktop' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Monitor className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`rounded-md p-2 transition-colors ${
                viewMode === 'mobile' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Smartphone className="h-4 w-4" />
            </button>
          </div>

          {/* Zoom */}
          <div className="flex items-center gap-1 rounded-lg border border-border bg-background p-1">
            <button
              onClick={handleZoomOut}
              className="rounded-md p-2 text-muted-foreground hover:text-foreground"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[3rem] text-center font-sans text-sm text-foreground">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              className="rounded-md p-2 text-muted-foreground hover:text-foreground"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>

          {/* Download Buttons */}
          <Button variant="outline" onClick={handleDownloadPNG}>
            <Download className="mr-2 h-4 w-4" />
            PNG
          </Button>
          <Button className="btn-wedding" onClick={handleDownloadPDF}>
            <Download className="mr-2 h-4 w-4" />
            PDF
          </Button>
        </div>
      </header>

      {/* Preview Area */}
      <main className="flex flex-1 items-center justify-center p-8">
        <div 
          className={`transition-all duration-300 ${
            viewMode === 'mobile' ? 'max-w-sm' : ''
          }`}
          style={{ transform: `scale(${zoom})` }}
        >
          <div 
            className="overflow-hidden rounded-lg bg-card"
            style={{
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.2)',
            }}
          >
            <canvas ref={canvasRef} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Preview;
