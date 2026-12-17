import { BookOpen, Globe, Users, Laptop, Megaphone, Scale, Trophy, type LucideIcon } from 'lucide-react';
import type { PillarIconKey, TrackIconKey } from '@/types';

export const TRACK_ICONS: Record<TrackIconKey, LucideIcon> = { laptop: Laptop, megaphone: Megaphone, scale: Scale };
export const PILLAR_ICONS: Record<PillarIconKey, LucideIcon> = { book: BookOpen, users: Users, globe: Globe, trophy: Trophy };
