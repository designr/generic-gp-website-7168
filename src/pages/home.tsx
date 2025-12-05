import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const announcements = [
  {
    en: 'New Community Center Inauguration - March 15, 2024',
    hi: 'नया सामुदायिक केंद्र उद्घाटन - 15 मार्च, 2024',
  },
  {
    en: 'Road Construction Project Completed Successfully',
    hi: 'सड़क निर्माण परियोजना सफलतापूर्वक पूरी हुई',
  },
  {
    en: 'Water Supply Enhancement Initiative Launched',
    hi: 'जल आपूर्ति संवर्धन पहल शुरू की गई',
  },
  {
    en: 'Digital Literacy Program for Residents',
    hi: 'निवासियों के लिए डिजिटल साक्षरता कार्यक्रम',
  },
];

const stakeholders = [
  {
    name: { en: 'Rajesh Kumar', hi: 'राजेश कुमार' },
    role: { en: 'Sarpanch', hi: 'सरपंच' },
    image: '/stakeholder-one-SkQxv.png',
  },
  {
    name: { en: 'Priya Sharma', hi: 'प्रिया शर्मा' },
    role: { en: 'Deputy Sarpanch', hi: 'उप सरपंच' },
    image: '/stakeholder-two-aexA3.png',
  },
  {
    name: { en: 'Anil Verma', hi: 'अनिल वर्मा' },
    role: { en: 'Secretary', hi: 'सचिव' },
    image: '/stakeholder-three-PYEVA.png',
  },
  {
    name: { en: 'Meena Patel', hi: 'मीना पटेल' },
    role: { en: 'Panchayat Member', hi: 'पंचायत सदस्य' },
    image: '/stakeholder-four-Zq78N.png',
  },
  {
    name: { en: 'Suresh Singh', hi: 'सुरेश सिंह' },
    role: { en: 'Panchayat Member', hi: 'पंचायत सदस्य' },
    image: '/stakeholder-five-3uRd1.png',
  },
];

const projects = [
  {
    name: { en: 'Community Center', hi: 'सामुदायिक केंद्र' },
    description: { en: 'Modern facility for community gatherings', hi: 'सामुदायिक सभाओं के लिए आधुनिक सुविधा' },
    image: '/project-community-center-wGkg5.png',
  },
  {
    name: { en: 'Road Construction', hi: 'सड़क निर्माण' },
    description: { en: 'Improved connectivity within village', hi: 'गांव के भीतर बेहतर कनेक्टिविटी' },
    image: '/project-road-WxPJ0.png',
  },
  {
    name: { en: 'Water Supply', hi: 'जल आपूर्ति' },
    description: { en: 'Clean water access for all households', hi: 'सभी घरों के लिए स्वच्छ जल' },
    image: '/project-water-j3FIB.png',
  },
  {
    name: { en: 'School Renovation', hi: 'स्कूल नवीनीकरण' },
    description: { en: 'Enhanced education infrastructure', hi: 'बेहतर शिक्षा बुनियादी ढांचा' },
    image: '/project-school-y3Tn7.png',
  },
  {
    name: { en: 'Street Lighting', hi: 'गली की रोशनी' },
    description: { en: 'LED lights for safer streets', hi: 'सुरक्षित सड़कों के लिए LED लाइट' },
    image: '/project-lights-WP1gD.png',
  },
  {
    name: { en: 'Village Park', hi: 'गांव पार्क' },
    description: { en: 'Green space for recreation', hi: 'मनोरंजन के लिए हरित स्थान' },
    image: '/project-park-RyOEn.png',
  },
];

export default function Home() {
  const { language, t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % announcements.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + announcements.length) % announcements.length);
  };

  return (
    <Layout>
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-12">
              {t('hero.subtitle')}
            </p>

            <div className="relative bg-card border border-border rounded-lg p-6 md:p-8 shadow-lg">
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={prevSlide}
                  className="shrink-0"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>

                <div className="flex-1 px-4">
                  <p className="text-base md:text-lg font-medium text-foreground">
                    {announcements[currentSlide][language]}
                  </p>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={nextSlide}
                  className="shrink-0"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>

              <div className="flex justify-center gap-2 mt-4">
                {announcements.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentSlide
                        ? 'w-8 bg-primary'
                        : 'w-2 bg-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              {t('stakeholders.title')}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t('stakeholders.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {stakeholders.map((stakeholder, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative w-32 h-32 mb-4 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary transition-colors">
                  <img
                    src={stakeholder.image}
                    alt={stakeholder.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg text-foreground">
                  {stakeholder.name[language]}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {stakeholder.role[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              {t('projects.title')}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t('projects.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name[language]}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2 text-foreground">
                    {project.name[language]}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {project.description[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
