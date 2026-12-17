import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import hi from './locales/hi/common.json';
import en from './locales/en/common.json';
void i18n.use(initReactI18next).init({resources:{hi:{translation:hi},en:{translation:en}},lng:'hi',fallbackLng:'hi',interpolation:{escapeValue:false},react:{useSuspense:false}});
export default i18n;
