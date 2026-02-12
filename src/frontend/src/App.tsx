import { UrbanDesiHeader } from './components/UrbanDesiHeader';
import { HeroSection } from './components/HeroSection';
import { OurStorySection } from './components/OurStorySection';
import { OurStoreSection } from './components/OurStoreSection';
import { ArtisanCraftsSection } from './components/ArtisanCraftsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { UrbanDesiFooter } from './components/UrbanDesiFooter';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <UrbanDesiHeader />
      <main>
        <HeroSection />
        <OurStorySection />
        <HowItWorksSection />
        <ArtisanCraftsSection />
        <OurStoreSection />
      </main>
      <UrbanDesiFooter />
    </div>
  );
}

export default App;
