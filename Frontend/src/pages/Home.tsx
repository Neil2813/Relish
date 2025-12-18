import React from 'react';
import { Hero } from '@/components/Home/Hero';
import { Highlights } from '@/components/Home/Highlights';
import { SignatureDishes } from '@/components/Home/SignatureDishes';
import AboutPreview from '@/components/Home/AboutPreview';

export function Home() {
  return (
    <div>
      <Hero />
      <Highlights />
      <SignatureDishes />
      <AboutPreview />
    </div>
  );
}