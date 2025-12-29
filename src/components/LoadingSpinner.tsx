import { Heart } from 'lucide-react';

export const LoadingSpinner = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-romantic">
      <div className="text-center">
        <div className="mb-4 inline-flex h-16 w-16 animate-pulse items-center justify-center rounded-full bg-primary/20">
          <Heart className="h-8 w-8 text-primary" fill="currentColor" />
        </div>
        <p className="font-sans text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
};

export const PageLoadingOverlay = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="text-center">
        <div className="mb-4 inline-flex h-12 w-12 animate-spin items-center justify-center">
          <div className="h-12 w-12 rounded-full border-4 border-primary/30 border-t-primary"></div>
        </div>
        <p className="font-sans text-sm text-muted-foreground">Processing...</p>
      </div>
    </div>
  );
};