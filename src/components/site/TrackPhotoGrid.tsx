import { Camera } from 'lucide-react';
import { GALLERY_SLIDES } from '@/data/school';
import GalleryImage from './GalleryImage';

const PHOTOS = GALLERY_SLIDES.slice(0, 4);

export default function TrackPhotoGrid() {
    return (
        <div className="p-4 sm:p-5 rounded-2xl bg-white/80 border border-[#271953]/10 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#271953] flex items-center gap-2"><Camera className="w-4 h-4 text-[#0096C7]" />Животот во САБА</h4>
            <div className="grid grid-cols-2 gap-3">
                {PHOTOS.map((photo) => (
                    <figure key={photo.image} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#271953]/5 group">
                        <GalleryImage fallback="placeholder" src={photo.image} alt={photo.badge} sizes="(min-width:1024px) 20vw, 45vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#271953]/80 via-transparent to-transparent" />
                        <figcaption className="absolute bottom-2 left-2 right-2 text-[10px] sm:text-[11px] font-extrabold text-white leading-tight drop-shadow">{photo.badge}</figcaption>
                    </figure>
                ))}
            </div>
        </div>
    );
}