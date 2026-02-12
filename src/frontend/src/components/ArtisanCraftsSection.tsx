import { Card, CardContent } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';

export function ArtisanCraftsSection() {
  const crafts = [
    {
      image: '/assets/images (23).jpeg',
      title: 'Bastar Terracotta',
      description: 'Deeply connected to the forest, these raw and unglazed figures are handcrafted by tribal artisans to serve as spirit-guardians for their village boundaries.',
      region: 'Chhattisgarh'
    },
    {
      image: '/assets/images (24).jpeg',
      title: 'Molela Terracotta',
      description: 'These aren\'t just tiles; they are "votive plaques" that hold the prayers of entire villages, hand-molded into 3D stories of gods and tribal legends.',
      region: 'Rajasthan'
    },
    {
      image: '/assets/images (22).jpeg',
      title: 'Bankura Terracotta',
      description: 'With their iconic pointed ears and majestic necks, these terracotta horses were born as "sacred sacrifices" to guard the ancient groves of West Bengal.',
      region: 'West Bengal'
    },
    {
      image: '/assets/images (26).jpeg',
      title: 'Karnataka Embroidery',
      description: 'The Nomadic Vibe - An explosion of color, mirrors, and shells created by the nomadic Banjara tribe. Originally worn as armor for travel, it\'s now the ultimate statement of bohemian luxury.',
      region: 'Karnataka'
    },
    {
      image: '/assets/images (21).jpeg',
      title: 'Khavada Pottery',
      description: 'While the men shape the clay, the women of Kutch breathe life into it with mesmerizing geometric patterns painted using nothing but bamboo twigs & natural stones.',
      region: 'Gujarat'
    },
    {
      image: '/assets/handicrafts.jpg.jpg',
      title: 'Traditional Handicrafts',
      description: 'Skilled artisan hands creating intricate patterns and designs, preserving centuries-old techniques passed down through generations.',
      region: 'India'
    },
    {
      image: '/assets/A9924-Handicraft-industry-of-Maharashtra-Image-4.jpg',
      title: 'Maharashtra Crafts',
      description: 'Artisan at work creating detailed pottery with traditional tools, showcasing the dedication and precision of Maharashtra\'s handicraft industry.',
      region: 'Maharashtra'
    },
    {
      image: '/assets/premium_photo-1679811672048-9d4b810a7588.jpeg',
      title: 'Decorative Pottery',
      description: 'Vibrant hand-painted pottery featuring intricate floral and geometric designs, bringing color and tradition to modern homes.',
      region: 'India'
    }
  ];

  return (
    <section id="artisan-crafts" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Discover India's Artisan Treasures
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Each piece tells a story of heritage, craftsmanship, and the skilled hands that bring tradition to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {crafts.map((craft, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
              <AspectRatio ratio={4/3}>
                <img
                  src={craft.image}
                  alt={craft.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </AspectRatio>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold">{craft.title}</h3>
                  <span className="text-sm text-primary font-medium">{craft.region}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{craft.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
