import {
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
  TVMovieIcon,
  ThrillerIcon,
  WarIcon,
  WesternIcon,
} from '@/icons';
import React from 'react';

export const GENRE_CONFIG: Record<
  number,
  {
    icon: React.ElementType;
    gradient: string;
  }
> = {
  28: { icon: ActionIcon, gradient: 'from-red-600 to-orange-500' }, // Action
  12: { icon: AdventureIcon, gradient: 'from-emerald-600 to-teal-500' }, // Adventure
  16: { icon: AnimationIcon, gradient: 'from-pink-500 to-rose-500' }, // Animation
  35: { icon: ComedyIcon, gradient: 'from-yellow-500 to-amber-500' }, // Comedy
  80: { icon: CrimeIcon, gradient: 'from-slate-700 to-slate-600' }, // Crime
  99: { icon: DocumentaryIcon, gradient: 'from-blue-600 to-cyan-500' }, // Documentary
  18: { icon: DramaIcon, gradient: 'from-purple-600 to-violet-500' }, // Drama
  10751: { icon: FamilyIcon, gradient: 'from-green-500 to-emerald-400' }, // Family
  14: { icon: FantasyIcon, gradient: 'from-indigo-600 to-purple-500' }, // Fantasy
  36: { icon: HistoryIcon, gradient: 'from-amber-700 to-yellow-600' }, // History
  27: { icon: HorrorIcon, gradient: 'from-red-800 to-red-600' }, // Horror
  10402: { icon: MusicIcon, gradient: 'from-fuchsia-600 to-pink-500' }, // Music
  9648: { icon: MysteryIcon, gradient: 'from-slate-800 to-slate-700' }, // Mystery
  10749: { icon: RomanceIcon, gradient: 'from-rose-500 to-pink-400' }, // Romance
  878: { icon: ScienceFictionIcon, gradient: 'from-cyan-600 to-blue-500' }, // Science Fiction
  10770: { icon: TVMovieIcon, gradient: 'from-orange-500 to-amber-400' }, // TV Movie
  53: { icon: ThrillerIcon, gradient: 'from-gray-700 to-gray-600' }, // Thriller
  10752: { icon: WarIcon, gradient: 'from-green-700 to-green-600' }, // War
  37: { icon: WesternIcon, gradient: 'from-amber-600 to-orange-500' }, // Western
};
