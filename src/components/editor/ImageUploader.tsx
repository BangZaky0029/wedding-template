import { FabricImage } from 'fabric';
import { Upload, ImageIcon } from 'lucide-react';
import { useEditorStore } from '@/store/editorStore';
import { toast } from 'sonner';

interface ImageUploaderProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
}

const ImageUploader = ({ inputRef }: ImageUploaderProps) => {
  const { canvas } = useEditorStore();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !canvas) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target?.result as string;
      
      try {
        const img = await FabricImage.fromURL(dataUrl);
        
        // Scale image to fit canvas
        const maxWidth = canvas.getWidth() * 0.5;
        const maxHeight = canvas.getHeight() * 0.5;
        const scale = Math.min(maxWidth / img.width!, maxHeight / img.height!);
        
        img.scale(scale);
        img.set({
          left: 100,
          top: 100,
        });
        
        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.renderAll();
        
        toast.success('Image added successfully');
      } catch (error) {
        toast.error('Failed to load image');
      }
    };
    
    reader.readAsDataURL(file);
    
    // Reset input
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const triggerUpload = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex flex-col gap-4 p-4">
      <h3 className="font-serif text-lg font-semibold text-foreground">Add Image</h3>
      
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      
      <div
        onClick={triggerUpload}
        className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border bg-muted/30 p-8 transition-colors hover:border-primary hover:bg-muted/50"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Upload className="h-6 w-6 text-primary" />
        </div>
        <div className="text-center">
          <p className="font-sans text-sm font-medium text-foreground">
            Click to upload
          </p>
          <p className="font-sans text-xs text-muted-foreground">
            PNG, JPG up to 10MB
          </p>
        </div>
      </div>

      <div className="mt-4">
        <p className="mb-3 font-sans text-xs text-muted-foreground">
          Tips for best results:
        </p>
        <ul className="space-y-1 font-sans text-xs text-muted-foreground">
          <li className="flex items-start gap-2">
            <ImageIcon className="mt-0.5 h-3 w-3 flex-shrink-0" />
            Use high-resolution photos
          </li>
          <li className="flex items-start gap-2">
            <ImageIcon className="mt-0.5 h-3 w-3 flex-shrink-0" />
            PNG for transparency support
          </li>
          <li className="flex items-start gap-2">
            <ImageIcon className="mt-0.5 h-3 w-3 flex-shrink-0" />
            Crop images before uploading
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ImageUploader;
