import { Card, CardContent } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { MapPin, Clock, Phone } from 'lucide-react';

export function OurStoreSection() {
  return (
    <section id="our-store" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Visit Our Store
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the beauty of handcrafted home decor in person. Our curated collection brings together the finest artisan crafts from across India.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <Card className="overflow-hidden shadow-lg">
                <AspectRatio ratio={16/10}>
                  <img
                    src="/assets/Image 2 Urban Desi Store.png"
                    alt="Urban Desi Store - Craft Pottery Gifts showcasing handmade home decor and artisan products"
                    className="w-full h-full object-cover"
                  />
                </AspectRatio>
              </Card>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Location</h3>
                      <p className="text-muted-foreground">
                        Mumbai, India
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Serving urban cities across India since 2023
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">What We Offer</h3>
                      <p className="text-muted-foreground">
                        Curated home furnishings, decor, pottery, textiles, and handcrafted treasures sourced directly from certified manufacturers and rural artisans.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">For Retailers</h3>
                      <p className="text-muted-foreground">
                        We supply offline stores and retailers with bulk orders direct from manufacturers. Partner with us to bring authentic Indian crafts to your customers.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
