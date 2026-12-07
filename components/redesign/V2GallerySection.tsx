import React, { useMemo } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { STUDIO_MOMENTS } from '../../data/studioMoments';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import DomeGallery from './DomeGallery';

export const V2GallerySection: React.FC = () => {
  const { language } = useLanguage();
  const copy = redesignCopy[language].gallery;

  const images = useMemo(
    () =>
      STUDIO_MOMENTS.map((item) => ({
        src: item.image,
        alt: item.alt,
        studio: item.studio,
        logo: item.logo,
        invertLogo: item.invertLogo,
      })),
    []
  );

  return (
    <section
      id="v2-gallery"
      aria-labelledby="v2-gallery-title"
      className="bg-transparent py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <V2Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="v2-gallery-title"
              className="text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl"
            >
              {copy.heading}
            </h2>
          </div>
        </V2Reveal>
      </div>

      <div className="mx-auto mt-8 h-[440px] w-full max-w-[1440px] sm:mt-10 sm:h-[580px] lg:mt-12 lg:h-[700px]">
        <DomeGallery
          images={images}
          fit={0.55}
          minRadius={360}
          overlayBlurColor="#09090B"
          grayscale={false}
          imageBorderRadius="16px"
          openedImageBorderRadius="20px"
          openedImageWidth="min(84vw, 460px)"
          openedImageHeight="min(62vh, 500px)"
        />
      </div>
    </section>
  );
};
