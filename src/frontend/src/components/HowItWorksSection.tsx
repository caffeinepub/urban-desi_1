import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Factory, Truck, Store, Users } from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      icon: Users,
      title: 'Rural Artisans',
      description: 'We partner with skilled artisans across rural India, preserving traditional crafts and supporting local communities.'
    },
    {
      icon: Factory,
      title: 'Direct from Manufacturers',
      description: 'We source directly from certified manufacturers nationwide, ensuring authenticity and fair pricing through bulk buying.'
    },
    {
      icon: Truck,
      title: 'Quality Testing',
      description: 'Every product undergoes strict quality testing to meet our high standards before reaching our marketplace.'
    },
    {
      icon: Store,
      title: 'To Urban Stores',
      description: 'We supply offline stores and retailers in urban cities, bringing handmade treasures to modern Indian homes.'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            How We Bridge Rural Crafts to Urban Cities
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Founded in 2023 and based in Mumbai, India, Urban Desi operates as a curated, direct-from-factory marketplace for home furnishings and decor.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full" />
                <CardHeader>
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We're creating an offline marketplace platform that connects rural handmade artisans to urban cities of India, ensuring traditional crafts thrive in modern homes while supporting local communities.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
