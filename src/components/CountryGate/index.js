import React, {useEffect, useState} from 'react';
import Translate from '@docusaurus/Translate';
import {useHistory} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import styles from './styles.module.css';

// Same key as CountrySelector / useCountry / countryFromUrl
const STORAGE_KEY = 'docusaurus.tab.country';

const COUNTRIES = [
  {value: 'au', label: 'AU', name: 'Australia', flag: '\u{1F1E6}\u{1F1FA}'},
  {value: 'us', label: 'US', name: 'United States', flag: '\u{1F1FA}\u{1F1F8}'},
  {value: 'ca', label: 'CA', name: 'Canada', flag: '\u{1F1E8}\u{1F1E6}'},
  {value: 'kr', label: 'KR', name: 'Korea', flag: '\u{1F1F0}\u{1F1F7}'},
  {value: 'jp', label: 'JP', name: 'Japan', flag: '\u{1F1EF}\u{1F1F5}'},
];

function storedCountry() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// Full-screen country picker shown every time the home page opens; the saved country is
// highlighted. After picking, go to the country's first doc (JP → IPOS, others → Common);
// DocItem's country redirect then opens the country variant of that doc.
export default function CountryGate() {
  const [show, setShow] = useState(true);
  const [saved, setSaved] = useState(null);
  const history = useHistory();
  const homeUrl = useBaseUrl('/');
  const logoUrl = useBaseUrl('/img/logo-transparent.png');
  const sidebars = useLatestVersion(undefined).sidebars ?? {};

  useEffect(() => {
    setSaved(storedCountry());
  }, []);

  useEffect(() => {
    if (!show) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [show]);

  if (!show) return null;

  function handleSelect(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
      window.dispatchEvent(new StorageEvent('storage', {key: STORAGE_KEY, newValue: value}));
      window.dispatchEvent(new CustomEvent('country-change', {detail: value}));
    } catch {
      // ignore
    }
    document.documentElement.dataset.country = value;
    setShow(false);
    const sidebarId = value === 'jp' ? 'iposSidebar' : 'commonSidebar';
    history.push(sidebars[sidebarId]?.link?.path ?? homeUrl);
  }

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="country-gate-title">
      <div className={styles.panel}>
        <img src={logoUrl} alt="IIC BO" className={styles.logo} />
        <h1 id="country-gate-title" className={styles.title}>IIC BO : User Manual</h1>
        <p className={styles.subtitle}>
          <Translate id="home.countryGate.title">Select your country to start</Translate>
        </p>
        <div className={styles.cards}>
          {COUNTRIES.map((c) => (
            <button key={c.value} type="button" className={c.value === saved ? `${styles.card} ${styles.cardActive}` : styles.card} onClick={() => handleSelect(c.value)}>
              <span className={styles.flag}>{c.flag}</span>
              <span className={styles.code}>{c.label}</span>
              <span className={styles.name}>{c.name}</span>
            </button>
          ))}
        </div>
        <p className={styles.note}>
          <Translate id="home.countryGate.note">You can change the country anytime from the Country menu at the top.</Translate>
        </p>
      </div>
    </div>
  );
}
