import React from 'react';
import { Metadata } from 'next';
import ThankYouPage from '../../components/pages/ThankYouPage';

export const metadata: Metadata = {
  title: 'Thank You | SlingVerse',
  description: 'Thank you for reaching out to SlingVerse. Your request has been successfully submitted.',
  alternates: {
    canonical: '/thank-you',
  },
  robots: {
    index: false,
    follow: false,
  }
};

export default function ThankYouRoute() {
  return <ThankYouPage />;
}
