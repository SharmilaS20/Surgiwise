'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface SurgiWiseLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  subtitle?: string;
  className?: string;
  href?: string;
}

export function SurgiWiseLogo({
  size = 'md',
  showSubtitle = true,
  subtitle,
  className = '',
  href = '/'
}: SurgiWiseLogoProps) {
  const dimensions = {
    sm: { width: 36, height: 36, imgBox: 'w-9 h-9', text: 'text-sm' },
    md: { width: 44, height: 44, imgBox: 'w-11 h-11', text: 'text-base' },
    lg: { width: 56, height: 56, imgBox: 'w-14 h-14', text: 'text-lg' },
    xl: { width: 96, height: 96, imgBox: 'w-24 h-24', text: 'text-2xl' }
  };

  const dim = dimensions[size];
  const subText = subtitle || 'Care Continuity Platform';

  const content = (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Official Uploaded Logo Image with preserved 1:1 aspect ratio */}
      <div className={`relative shrink-0 flex items-center justify-center rounded-xl bg-white p-1 border border-slate-200/80 shadow-xs ${dim.imgBox}`}>
        <Image
          src="/surgiwise-logo.png"
          alt="SurgiWise Official Logo"
          width={dim.width}
          height={dim.height}
          priority
          className="aspect-square object-contain"
        />
      </div>

      {showSubtitle && size !== 'xl' && (
        <div className="flex flex-col min-w-0">
          <span className={`font-extrabold tracking-tight text-slate-900 leading-tight ${dim.text}`}>
            Surgi<span className="text-teal-600">Wise</span>
          </span>
          <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase truncate">
            {subText}
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="group transition-opacity hover:opacity-95 inline-flex items-center">
        {content}
      </Link>
    );
  }

  return content;
}

