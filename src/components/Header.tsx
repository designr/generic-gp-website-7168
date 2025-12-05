import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Languages } from 'lucide-react';

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
              GP
            </div>
            <span className="font-semibold text-lg hidden sm:inline-block">
              Gram Panchayat
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/') ? 'text-primary' : 'text-foreground'
              }`}
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/services"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/services') ? 'text-primary' : 'text-foreground'
              }`}
            >
              {t('nav.services')}
            </Link>
            <Link
              to="/schemes"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/schemes') ? 'text-primary' : 'text-foreground'
              }`}
            >
              {t('nav.schemes')}
            </Link>
            <Link
              to="/downloads"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/downloads') ? 'text-primary' : 'text-foreground'
              }`}
            >
              {t('nav.downloads')}
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/contact') ? 'text-primary' : 'text-foreground'
              }`}
            >
              {t('nav.contact')}
            </Link>
          </nav>

          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="flex items-center space-x-2"
          >
            <Languages className="h-4 w-4" />
            <span className="font-medium">{language === 'en' ? 'हिंदी' : 'English'}</span>
          </Button>
        </div>

        <nav className="md:hidden flex items-center space-x-4 pb-3 overflow-x-auto">
          <Link
            to="/"
            className={`text-sm font-medium whitespace-nowrap transition-colors hover:text-primary ${
              isActive('/') ? 'text-primary' : 'text-foreground'
            }`}
          >
            {t('nav.home')}
          </Link>
          <Link
            to="/services"
            className={`text-sm font-medium whitespace-nowrap transition-colors hover:text-primary ${
              isActive('/services') ? 'text-primary' : 'text-foreground'
            }`}
          >
            {t('nav.services')}
          </Link>
          <Link
            to="/schemes"
            className={`text-sm font-medium whitespace-nowrap transition-colors hover:text-primary ${
              isActive('/schemes') ? 'text-primary' : 'text-foreground'
            }`}
          >
            {t('nav.schemes')}
          </Link>
          <Link
            to="/downloads"
            className={`text-sm font-medium whitespace-nowrap transition-colors hover:text-primary ${
              isActive('/downloads') ? 'text-primary' : 'text-foreground'
            }`}
          >
            {t('nav.downloads')}
          </Link>
          <Link
            to="/contact"
            className={`text-sm font-medium whitespace-nowrap transition-colors hover:text-primary ${
              isActive('/contact') ? 'text-primary' : 'text-foreground'
            }`}
          >
            {t('nav.contact')}
          </Link>
        </nav>
      </div>
    </header>
  );
}
