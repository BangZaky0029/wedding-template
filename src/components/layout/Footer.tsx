import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" fill="currentColor" />
            <span className="font-serif text-lg font-semibold text-foreground">
              Edit Your Wedding
            </span>
          </div>
          <p className="max-w-md font-sans text-sm text-muted-foreground">
            Create beautiful, personalized wedding invitations in minutes. No design skills required.
          </p>
          <p className="font-sans text-xs text-muted-foreground">
            © {new Date().getFullYear()} Edit Your Wedding. Made with love.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
