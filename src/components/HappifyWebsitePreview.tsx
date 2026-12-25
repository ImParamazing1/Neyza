import WebsitePreview, { type WebsitePreviewScreenshot } from './WebsitePreview';

export const HAPPIFY_PREVIEW_SCREENSHOTS: readonly WebsitePreviewScreenshot[] = [
  {
    src: '/images/projects/happify/happify-01-hero.webp',
    alt: 'Happify.me website screenshot preview section 1: Hero and webinar introduction',
    width: 1920,
    height: 1814,
  },
  {
    src: '/images/projects/happify/happify-02-benefits.webp',
    alt: 'Happify.me website screenshot preview section 2: Wellness benefits overview',
    width: 1920,
    height: 706,
  },
  {
    src: '/images/projects/happify/happify-03-webinar.webp',
    alt: 'Happify.me website screenshot preview section 3: About the webinar section',
    width: 1920,
    height: 1252,
  },
  {
    src: '/images/projects/happify/happify-04-instructor.webp',
    alt: 'Happify.me website screenshot preview section 4: About the instructor section',
    width: 1920,
    height: 1195,
  },
  {
    src: '/images/projects/happify/happify-05-testimonials.webp',
    alt: 'Happify.me website screenshot preview section 5: Participant experiences and testimonials',
    width: 1920,
    height: 1641,
  },
  {
    src: '/images/projects/happify/happify-06-faq.webp',
    alt: 'Happify.me website screenshot preview section 6: Frequently asked questions',
    width: 1920,
    height: 1138,
  },
  {
    src: '/images/projects/happify/happify-07-video.webp',
    alt: 'Happify.me website screenshot preview section 7: Video feature and call to action',
    width: 1920,
    height: 820,
  },
  {
    src: '/images/projects/happify/happify-08-registration.webp',
    alt: 'Happify.me website screenshot preview section 8: Webinar registration form',
    width: 1920,
    height: 1116,
  },
  {
    src: '/images/projects/happify/happify-09-footer.webp',
    alt: 'Happify.me website screenshot preview section 9: Footer and navigation links',
    width: 1920,
    height: 1116,
  },
] as const;

export default function HappifyWebsitePreview() {
  return (
    <WebsitePreview
      projectName="Happify.me"
      screenshots={HAPPIFY_PREVIEW_SCREENSHOTS}
      viewportBgClassName="bg-[#212121]"
      eagerAll={true}
      desktopAriaLabel="Happify.me website screenshot preview. Scroll with mouse wheel, trackpad, or keyboard arrow keys."
      mobileDialogAriaLabel="Happify.me website screenshot preview"
      mobileScrollAriaLabel="Scrollable Happify.me screenshot preview"
    />
  );
}
