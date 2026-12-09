import type { SiteDesign } from "@/lib/site-designs";
import { SereneHome, type SereneHomeProps } from "@/components/site-serene-home";
import { AtelierHome } from "@/components/site-atelier-home";
import { GlossHome } from "@/components/site-gloss-home";
import { BarberHome } from "@/components/site-barber-home";
import { ZenHome } from "@/components/site-zen-home";
import { OrientHome } from "@/components/site-orient-home";
import { StudioHome } from "@/components/site-studio-home";
import { PlayfulHome } from "@/components/site-playful-home";
import { ShopHome } from "@/components/site-shop-home";
import { ClinicHome } from "@/components/site-clinic-home";
import { ProHome } from "@/components/site-pro-home";
import { SportHome } from "@/components/site-sport-home";
import { MagazineHome } from "@/components/site-magazine-home";
import { BrutalHome } from "@/components/site-brutal-home";
import { NeonHome } from "@/components/site-neon-home";
import { BentoHome } from "@/components/site-bento-home";
import { WaveHome } from "@/components/site-wave-home";
import { SplitHome } from "@/components/site-split-home";
import { CollageHome } from "@/components/site-collage-home";

/** The home page of each non-classic design. */
export const HOME_DESIGNS: Record<Exclude<SiteDesign, "CLASSIC">, (p: SereneHomeProps) => React.ReactNode> = {
  SERENE: SereneHome,
  ATELIER: AtelierHome,
  GLOSS: GlossHome,
  BARBER: BarberHome,
  ZEN: ZenHome,
  ORIENT: OrientHome,
  STUDIO: StudioHome,
  PLAYFUL: PlayfulHome,
  SHOP: ShopHome,
  CLINIC: ClinicHome,
  PRO: ProHome,
  SPORT: SportHome,
  MAGAZINE: MagazineHome,
  BRUTAL: BrutalHome,
  NEON: NeonHome,
  BENTO: BentoHome,
  WAVE: WaveHome,
  SPLIT: SplitHome,
  COLLAGE: CollageHome,
};
