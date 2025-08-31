import { useEffect } from 'react';

export const checkUserConsent = () => {
  // Check if the user has given consent for data collection
  const consent = localStorage.getItem('userConsent');
  return consent === 'true';
};

export const requestUserConsent = () => {
  // Request user consent for data collection
  const consent = window.confirm('We value your privacy. Do you allow us to collect data to improve your experience?');
  localStorage.setItem('userConsent', consent ? 'true' : 'false');
};

export const handlePrivacyPolicy = () => {
  // Redirect to privacy policy page or display modal
  window.open('/privacy-policy', '_blank');
};

export const usePrivacyProtection = () => {
  useEffect(() => {
    if (!checkUserConsent()) {
      requestUserConsent();
    }
  }, []);
};