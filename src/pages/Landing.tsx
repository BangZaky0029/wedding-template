import { Link } from 'react-router-dom';
import { ArrowRight, Palette, Download, Sparkles, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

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
        <section className="relative overflow-hidden bg-gradient-romantic py-20 lg:py-32">
          {/* Decorative background pattern - fallback if image doesn't load */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--primary)) 0%, transparent 50%), 
                               radial-gradient(circle at 75% 75%, hsl(var(--wedding-gold)) 0%, transparent 50%)`,
            }}
          />
          
          <div className="container relative mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              {/* Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 backdrop-blur-sm">
                <Heart className="h-4 w-4 text-primary" fill="currentColor" />
                <span className="font-sans text-sm font-medium text-primary">
                  Wedding Invitation Editor
                </span>
              </div>
              
              {/* Main Heading */}
              <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
                Design Your Perfect{' '}
                <span className="text-gradient-gold inline-block">
                  Wedding Invitation
                </span>
              </h1>
              
              {/* Subtitle */}
              <p className="mb-8 font-sans text-lg text-muted-foreground md:text-xl">
                Create stunning, personalized wedding invitations in minutes. 
                No design skills needed — just your love story.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link to="/templates">
                  <Button size="lg" className="btn-wedding gap-2 text-base shadow-lg">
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
          <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full opacity-50 blur-3xl"
               style={{ backgroundColor: 'hsl(var(--wedding-gold) / 0.1)' }} />
        </section>

        {/* Features Section */}
        <section className="bg-background py-20 lg:py-28">
          <div className="container mx-auto px-4">
            {/* Section Header */}
            <div className="mb-16 text-center">
              <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
                Everything You Need
              </h2>
              <p className="mx-auto max-w-2xl font-sans text-lg text-muted-foreground">
                Our intuitive editor makes it easy to create beautiful invitations that reflect your unique style.
              </p>
            </div>
            
            {/* Feature Cards */}
            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div 
                    key={index}
                    className="card-wedding group p-8 text-center animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                      <Icon className="h-7 w-7 text-primary transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="font-sans leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-secondary/30 py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
                Simple Process
              </h2>
              <p className="mx-auto max-w-2xl font-sans text-lg text-muted-foreground">
                Create your perfect invitation in three easy steps
              </p>
            </div>

            <div className="grid gap-12 md:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Choose a Template',
                  description: 'Browse our collection and select the design that matches your wedding style.'
                },
                {
                  step: '02',
                  title: 'Customize',
                  description: 'Personalize every detail with our easy-to-use editor. Add your text, photos, and colors.'
                },
                {
                  step: '03',
                  title: 'Download & Share',
                  description: 'Export your invitation as high-quality PNG or print-ready PDF files.'
                }
              ].map((item, index) => (
                <div key={index} className="relative text-center animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                  <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    {item.step}
                  </div>
                  <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="font-sans text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-romantic py-20 lg:py-28">
          <div className="container mx-auto px-4 text-center">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                Ready to Create Your Invitation?
              </h2>
              <p className="mx-auto mb-8 max-w-xl font-sans text-lg text-muted-foreground">
                Join thousands of couples who have created their perfect wedding invitations with us.
              </p>
              <Link to="/templates">
                <Button size="lg" className="btn-wedding gap-2 text-base shadow-xl">
                  Get Started Free
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Landing;