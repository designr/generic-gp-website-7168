import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.schemes': 'Schemes',
    'nav.downloads': 'Downloads',
    'nav.contact': 'Contact',
    'hero.title': 'Welcome to Gram Panchayat',
    'hero.subtitle': 'Working together for a better tomorrow',
    'stakeholders.title': 'Our Leadership',
    'stakeholders.subtitle': 'Meet the officials serving our community',
    'projects.title': 'Recent Projects',
    'projects.subtitle': 'Infrastructure and development initiatives completed',
    'contact.title': 'Contact Us',
    'contact.subtitle': 'We are here to serve you',
    'contact.name': 'Full Name',
    'contact.email': 'Email Address',
    'contact.phone': 'Phone Number',
    'contact.message': 'Your Message',
    'contact.submit': 'Send Message',
    'footer.quickLinks': 'Quick Links',
    'footer.about': 'About Gram Panchayat',
    'footer.aboutText': 'The Gram Panchayat serves as the cornerstone of rural governance, working tirelessly to improve infrastructure, provide essential services, and enhance the quality of life for all residents.',
    'footer.rights': 'All rights reserved.',
    'services.title': 'Services',
    'services.content': 'Information about services will be available here soon.',
    'schemes.title': 'Government Schemes',
    'schemes.content': 'Details about various government schemes and programs will be available here.',
    'downloads.title': 'Downloads',
    'downloads.content': 'Important documents and forms will be available for download here.',
  },
  hi: {
    'nav.home': 'मुख्य पृष्ठ',
    'nav.services': 'सेवाएं',
    'nav.schemes': 'योजनाएं',
    'nav.downloads': 'डाउनलोड',
    'nav.contact': 'संपर्क करें',
    'hero.title': 'ग्राम पंचायत में आपका स्वागत है',
    'hero.subtitle': 'बेहतर कल के लिए मिलकर काम करना',
    'stakeholders.title': 'हमारे नेतृत्व',
    'stakeholders.subtitle': 'हमारे समुदाय की सेवा करने वाले अधिकारियों से मिलें',
    'projects.title': 'हाल की परियोजनाएं',
    'projects.subtitle': 'पूर्ण की गई बुनियादी ढांचा और विकास पहल',
    'contact.title': 'संपर्क करें',
    'contact.subtitle': 'हम आपकी सेवा के लिए यहां हैं',
    'contact.name': 'पूरा नाम',
    'contact.email': 'ईमेल पता',
    'contact.phone': 'फोन नंबर',
    'contact.message': 'आपका संदेश',
    'contact.submit': 'संदेश भेजें',
    'footer.quickLinks': 'त्वरित लिंक',
    'footer.about': 'ग्राम पंचायत के बारे में',
    'footer.aboutText': 'ग्राम पंचायत ग्रामीण प्रशासन की आधारशिला के रूप में कार्य करती है, बुनियादी ढांचे में सुधार, आवश्यक सेवाएं प्रदान करने और सभी निवासियों के जीवन की गुणवत्ता बढ़ाने के लिए अथक प्रयास करती है।',
    'footer.rights': 'सर्वाधिकार सुरक्षित।',
    'services.title': 'सेवाएं',
    'services.content': 'सेवाओं के बारे में जानकारी जल्द ही यहां उपलब्ध होगी।',
    'schemes.title': 'सरकारी योजनाएं',
    'schemes.content': 'विभिन्न सरकारी योजनाओं और कार्यक्रमों के बारे में विवरण यहां उपलब्ध होगा।',
    'downloads.title': 'डाउनलोड',
    'downloads.content': 'महत्वपूर्ण दस्तावेज और फॉर्म यहां डाउनलोड के लिए उपलब्ध होंगे।',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem('language');
    return (stored === 'en' || stored === 'hi') ? stored : 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
