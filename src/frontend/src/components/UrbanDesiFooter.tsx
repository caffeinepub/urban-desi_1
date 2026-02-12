import { Heart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function UrbanDesiFooter() {
  const currentYear = new Date().getFullYear();
  
  const getAppIdentifier = () => {
    if (typeof window !== 'undefined') {
      return encodeURIComponent(window.location.hostname);
    }
    return 'urban-desi';
  };

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <img
              src="/assets/Image 1.png"
              alt="Urban Desi"
              className="h-12 w-auto mb-4"
            />
            <p className="text-muted-foreground leading-relaxed">
              Your go-to curated marketplace for home products, connecting rural artisans to urban India since 2023.
            </p>
          </div>

          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">About Urban Desi</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>Founded: 2023</li>
              <li>Based in: Mumbai, India</li>
              <li>Focus: Home Furnishings & Decor</li>
              <li>Mission: Rural Artisans to Urban Cities</li>
            </ul>
          </div>

          {/* What We Do */}
          <div>
            <h3 className="font-bold text-lg mb-4">What We Do</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>Direct-from-factory marketplace</li>
              <li>Bulk buying from manufacturers</li>
              <li>Supply to offline stores & retailers</li>
              <li>Quality-tested artisan products</li>
            </ul>
          </div>
        </div>

        <Separator className="mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Urban Desi. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Built with <Heart className="w-4 h-4 text-primary fill-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${getAppIdentifier()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
