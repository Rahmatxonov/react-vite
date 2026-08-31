import React from 'react';
import { useTranslation } from 'react-i18next';
import { t } from 'i18next';
import i18n from '../translate/i18n';

const HomePage = () => {
  const { t, i18n } = useTranslation();
  a;

  return (
    <>
      <button onClick={() => i18n.changeLanguage('uz')}>UZ</button>
      <br />
      <button onClick={() => i18n.changeLanguage('ru')}>RU</button>
      <br />
      <button onClick={() => i18n.changeLanguage('en')}>ENG</button>
      <div className="bg-yellow-400 w-[150px]">
        <h2>
          {t('name')} {t('userName')}
        </h2>
        <h3>{t('age')} 15</h3>
        <div>
          <button className="bg-blue-600">{t('edit')}</button>
          <br />
          <button className="bg-green-600">{t('delete')}</button>
        </div>
      </div>
    </>
  );
};

export default HomePage;
