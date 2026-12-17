'use client';

import { Camera } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80';

interface Props {
    src: string;
    alt: string;
    sizes: string;
    priority?: boolean;
    className?: string;
    fallback?: 'photo' | 'placeholder';
}

export default function GalleryImage({ src, alt, sizes, priority, className = 'object-cover', fallback = 'photo' }: Props) {
    const [failed, setFailed] = useState(false);

    if (failed && fallback === 'placeholder') {
        return (
            <div role="img" aria-label={alt} className="absolute inset-0 bg-gradient-to-br from-[#271953] to-[#0096C7] flex items-center justify-center">
                <Camera className="w-8 h-8 text-white/35" />
            </div>
        );
    }
    return <Image src={failed ? FALLBACK_IMAGE : src} alt={alt} fill sizes={sizes} priority={priority} onError={() => setFailed(true)} className={className} />;
}