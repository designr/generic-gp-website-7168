import Layout from '@/components/Layout';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Schemes() {
  const { t } = useLanguage();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            {t('schemes.title')}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t('schemes.content')}
          </p>
        </div>
      </div>
    </Layout>
  );
}
