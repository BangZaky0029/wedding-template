import { Link } from 'react-router-dom';
import { ArrowRight, Palette, Download, Sparkles, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import heroBg from '@/assets/mylogo-01.png';

const Landing = () => {
  const features = [
    {
      icon: Palette,
      title: 'Beautiful Templates',
      description: 'Choose from our curated collection of elegant, floral, minimal, and traditional designs.',
    },
    {
      icon: Sparkles,
      title: 'Easy Customization',
      description: 'Edit text, colors, fonts, and images with our intuitive drag-and-drop editor.',
    },
    {
      icon: Download,
      title: 'High-Quality Export',
      description: 'Download your invitation as PNG or print-ready PDF in stunning resolution.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-romantic py-20 lg:py-32">
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url(${heroBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="container relative mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
                <Heart className="h-4 w-4 text-primary" fill="currentColor" />
                <span className="font-sans text-sm font-medium text-primary">
                  Wedding Invitation Editor
                </span>
              </div>
              
              <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
                Design Your Perfect{' '}
                <span className="text-gradient-gold">Wedding Invitation</span>
              </h1>
              
              <p className="mb-8 font-sans text-lg text-muted-foreground md:text-xl">
                Create stunning, personalized wedding invitations in minutes. 
                No design skills needed — just your love story.
              </p>
              
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link to="/templates">
                  <Button size="lg" className="btn-wedding gap-2 text-base">
                    Start Designing
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/templates">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="btn-wedding-outline text-base"
                  >
                    Browse Templates
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-wedding-gold/10 blur-3xl" />
        </section>

        {/* Features Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
                Everything You Need
              </h2>
              <p className="mx-auto max-w-2xl font-sans text-lg text-muted-foreground">
                Our intuitive editor makes it easy to create beautiful invitations that reflect your unique style.
              </p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="card-wedding group p-8 text-center"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="font-sans text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-secondary/50 py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
              Ready to Create Your Invitation?
            </h2>
            <p className="mx-auto mb-8 max-w-xl font-sans text-lg text-muted-foreground">
              Join thousands of couples who have created their perfect wedding invitations with us.
            </p>
            <Link to="/templates">
              <Button size="lg" className="btn-wedding gap-2 text-base">
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Landing;
