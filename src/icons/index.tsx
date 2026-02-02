import { ActionIcon } from './ActionIcon';
import { AdventureIcon } from './AdventureIcon';
import { AnimationIcon } from './AnimationIcon';
import { ComedyIcon } from './ComedyIcon';
import { CrimeIcon } from './CrimeIcon';
import { DocumentaryIcon } from './DocumentaryIcon';
import { DramaIcon } from './DramaIcon';
import { FamilyIcon } from './FamilyIcon';
import { FantasyIcon } from './FantasyIcon';
import { HistoryIcon } from './HistoryIcon';
import { HorrorIcon } from './HorrorIcon';
import { MusicIcon } from './MusicIcon';
import { MysteryIcon } from './MysteryIcon';
import { RomanceIcon } from './RomanceIcon';
import { ScienceFictionIcon } from './ScienceFictionIcon';
import { TVMovieIcon } from './TVMovieIcon';
import { ThrillerIcon } from './ThrillerIcon';
import { WarIcon } from './WarIcon';
import { WesternIcon } from './WesternIcon';

export {
  ActionIcon,
  AdventureIcon,
  AnimationIcon,
  ComedyIcon,
  CrimeIcon,
  DocumentaryIcon,
  DramaIcon,
  FamilyIcon,
  FantasyIcon,
  HistoryIcon,
  HorrorIcon,
  MusicIcon,
  MysteryIcon,
  RomanceIcon,
  ScienceFictionIcon,
  ThrillerIcon,
  TVMovieIcon,
  WarIcon,
  WesternIcon,
};

export const GENRE_ICONS: Record<number, React.FC<{ className?: string }>> = {
  28: ActionIcon,
  12: AdventureIcon,
  16: AnimationIcon,
  35: ComedyIcon,
  80: CrimeIcon,
  99: DocumentaryIcon,
  18: DramaIcon,
  10751: FamilyIcon,
  14: FantasyIcon,
  36: HistoryIcon,
  27: HorrorIcon,
  10402: MusicIcon,
  9648: MysteryIcon,
  10749: RomanceIcon,
  878: ScienceFictionIcon,
  10770: TVMovieIcon,
  53: ThrillerIcon,
  10752: WarIcon,
  37: WesternIcon,
};

export const getGenreIcon = (id: number) => {
  return GENRE_ICONS[id] || ActionIcon;
};
