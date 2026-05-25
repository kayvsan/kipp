import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import InformasiTerbaru from '../components/InformasiTerbaru';
import PublikasiUnggulan from '../components/PublikasiUnggulan';
import Pemantauan from '../components/Pemantauan';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <InformasiTerbaru />
      <PublikasiUnggulan />
      <Pemantauan />
      <CTA />
    </>
  );
}
