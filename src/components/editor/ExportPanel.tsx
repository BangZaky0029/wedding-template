import { useState } from 'react';
import { Download, FileImage, FileText, Loader2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useEditorStore, CANVAS_SIZES } from '@/store/editorStore';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';

const ExportPanel = () => {
  const { canvas, canvasSize } = useEditorStore();
  const [exportFormat, setExportFormat] = useState<'png' | 'pdf'>('png');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!canvas) {
      toast.error('Canvas not ready');
      return;
    }

    setIsExporting(true);

    try {
      // Deselect all objects for clean export
      canvas.discardActiveObject();
      canvas.renderAll();

      const size = CANVAS_SIZES[canvasSize];
      const multiplier = 3; // For high resolution (300 DPI)

      if (exportFormat === 'png') {
        const dataUrl = canvas.toDataURL({
          format: 'png',
          quality: 1,
          multiplier,
        });

        const link = document.createElement('a');
        link.download = `wedding-invitation-${Date.now()}.png`;
        link.href = dataUrl;
        link.click();

        toast.success('PNG downloaded successfully!');
      } else if (exportFormat === 'pdf') {
        const dataUrl = canvas.toDataURL({
          format: 'png',
          quality: 1,
          multiplier,
        });

        // Create PDF with correct dimensions (in mm)
        const pdfWidth = size.width * 0.264583; // pixels to mm
        const pdfHeight = size.height * 0.264583;

        const pdf = new jsPDF({
          orientation: pdfHeight > pdfWidth ? 'portrait' : 'landscape',
          unit: 'mm',
          format: [pdfWidth, pdfHeight],
        });

        pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`wedding-invitation-${Date.now()}.pdf`);

        toast.success('PDF downloaded successfully!');
      }
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleSaveDesign = () => {
    if (!canvas) return;

    const json = JSON.stringify(canvas.toJSON());
    localStorage.setItem('wedding-design-autosave', json);
    toast.success('Design saved to browser storage');
  };

  return (
    <div className="flex flex-col gap-5 p-4">
      <h3 className="font-serif text-lg font-semibold text-foreground">Export</h3>

      {/* Format Selection */}
      <div className="space-y-3">
        <Label className="font-sans text-xs text-muted-foreground">Export Format</Label>
        <RadioGroup
          value={exportFormat}
          onValueChange={(value: 'png' | 'pdf') => setExportFormat(value)}
          className="space-y-2"
        >
          <div className="flex items-center space-x-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50">
            <RadioGroupItem value="png" id="png" />
            <Label htmlFor="png" className="flex flex-1 cursor-pointer items-center gap-3">
              <FileImage className="h-5 w-5 text-primary" />
              <div>
                <p className="font-sans text-sm font-medium text-foreground">PNG Image</p>
                <p className="font-sans text-xs text-muted-foreground">High-res image for digital use</p>
              </div>
            </Label>
          </div>
          <div className="flex items-center space-x-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50">
            <RadioGroupItem value="pdf" id="pdf" />
            <Label htmlFor="pdf" className="flex flex-1 cursor-pointer items-center gap-3">
              <FileText className="h-5 w-5 text-primary" />
              <div>
                <p className="font-sans text-sm font-medium text-foreground">PDF Document</p>
                <p className="font-sans text-xs text-muted-foreground">Print-ready format (300 DPI)</p>
              </div>
            </Label>
          </div>
        </RadioGroup>
      </div>

      {/* Export Button */}
      <Button
        onClick={handleExport}
        disabled={isExporting}
        className="btn-wedding w-full gap-2"
      >
        {isExporting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Exporting...
          </>
        ) : (
          <>
            <Download className="h-4 w-4" />
            Download {exportFormat.toUpperCase()}
          </>
        )}
      </Button>

      {/* Save Design */}
      <div className="border-t border-border pt-4">
        <Button
          onClick={handleSaveDesign}
          variant="outline"
          className="w-full"
        >
          Save Design to Browser
        </Button>
        <p className="mt-2 font-sans text-xs text-muted-foreground">
          Your design will be saved locally and restored automatically.
        </p>
      </div>
    </div>
  );
};

export default ExportPanel;
