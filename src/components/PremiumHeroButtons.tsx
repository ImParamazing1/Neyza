import { HeroCtaGroup } from './LiquidMetalButton';

interface HeroCTAProps {
  onStartProject?: () => void;
  onExploreWork?: () => void;
}

export default function PremiumHeroButtons({ onStartProject, onExploreWork }: HeroCTAProps) {
  return <HeroCtaGroup onStartProject={onStartProject} onExploreWork={onExploreWork} />;
}
