import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  uz: {
    translation: {
      name: 'Ism',
      age: 'Yosh',
      edit: 'Tahrirlash',
      delete: "O'chirish",
      userName: 'Ali',
    },
  },
  ru: {
    translation: {
      name: 'Имя',
      age: 'Возраст',
      edit: 'Редактирование',
      delete: 'Удалить',
      userName: 'Али',
    },
  },
  en: {
    translation: {
      name: 'Name',
      age: 'Age',
      edit: 'Edit',
      delete: 'Delete',
      userName: 'Ali',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'uz',
  fallbackLng: 'uz',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
