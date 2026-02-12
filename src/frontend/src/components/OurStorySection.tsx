import { Card, CardContent } from '@/components/ui/card';
import { Heart, Shield, Sparkles } from 'lucide-react';

export function OurStorySection() {
  return (
    <section id="our-story" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            We're Not Just Selling Stuff – We're Offering a Lifestyle Upgrade
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            In today's fast-paced world, spending time on home stuff can be a hassle, but our 'shop the look' section is a lifesaver. Our designers do the work for you, so no need to stress over matching designs or colors.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="border-2 hover:border-primary/50 transition-all duration-300">
            <CardContent className="pt-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Curated with Love</h3>
              <p className="text-muted-foreground">
                Every product is handpicked and tells its own unique story from rural India to your urban home.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all duration-300">
            <CardContent className="pt-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Quality Assured</h3>
              <p className="text-muted-foreground">
                Sourced from certified manufacturers with strict quality testing to ensure excellence in every piece.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all duration-300">
            <CardContent className="pt-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Effortless Style</h3>
              <p className="text-muted-foreground">
                Our designers create perfectly matched collections so you can upgrade your space without the stress.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xl md:text-2xl font-medium text-foreground/90 leading-relaxed">
            Honestly, your house deserves it. Take a breath, Urban Desi is here to steal your heart. Yeah, we're a bit extra, but that's how we roll.
          </p>
        </div>
      </div>
    </section>
  );
}
