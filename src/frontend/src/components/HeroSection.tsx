import { Button } from '@/components/ui/button';

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Hero Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/Image 3.jpg"
          alt="The Crafts of India - Rural artisans creating handmade home decor"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/80" />
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Your Go-To Curated Marketplace for Home Products
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-foreground/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            We source from certified manufacturers nationwide, ensuring each product has its own tale and passes strict testing for quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => scrollToSection('our-story')}
              className="text-lg px-8 py-6"
            >
              Discover Our Story
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('artisan-crafts')}
              className="text-lg px-8 py-6 bg-background/80 backdrop-blur-sm"
            >
              Explore Crafts
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
