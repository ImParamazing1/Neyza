import WebsitePreview from './WebsitePreview';

export const PROPIFY_PREVIEW_SCREENSHOTS = [
  {
    src: '/images/projects/propify/propify-01-hero.webp',
    alt: 'Propify website screenshot preview section 1: Hero and platform introduction',
  },
  {
    src: '/images/projects/propify/propify-02-results-and-problems.webp',
    alt: 'Propify website screenshot preview section 2: Real estate results and industry pain points',
  },
  {
    src: '/images/projects/propify/propify-03-features-and-walkthrough.webp',
    alt: 'Propify website screenshot preview section 3: Platform features and product walkthrough',
  },
  {
    src: '/images/projects/propify/propify-04-templates-and-benefits.webp',
    alt: 'Propify website screenshot preview section 4: Customizable templates, benefits, and integrations',
  },
  {
    src: '/images/projects/propify/propify-05-recognition-faq-and-contact.webp',
    alt: 'Propify website screenshot preview section 5: Recognition, FAQs, and contact footer',
  },
] as const;

export default function PropifyWebsitePreview() {
  return (
    <WebsitePreview
      projectName="propify"
      screenshots={PROPIFY_PREVIEW_SCREENSHOTS}
      desktopAriaLabel="Propify website screenshot preview. Scroll with mouse wheel, trackpad, or keyboard arrow keys."
      mobileDialogAriaLabel="Propify website screenshot preview"
      mobileScrollAriaLabel="Scrollable Propify screenshot preview"
    />
  );
}
