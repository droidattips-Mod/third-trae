"use client";

import { SITE } from "@/app/lib/site";
import { MessageCircle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const FALLBACK_IMAGE = "/images/placeholders/equipment-card.svg";

type CatalogCardProps = {
  title: string;
  image: string;
  actionText: string;
};

export default function CatalogCard({ title, image, actionText }: CatalogCardProps) {
  const [imageSrc, setImageSrc] = useState(image || FALLBACK_IMAGE);

  return (
    <article className="rounded-xl overflow-hidden border border-emerald-100 bg-white shadow-sm transition-all hover:shadow-md">
      <div className="relative h-28 sm:h-32 w-full bg-gray-100">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 359px) 100vw, (max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw"
          className="object-cover"
          onError={() => {
            setImageSrc((current) => (current === FALLBACK_IMAGE ? current : FALLBACK_IMAGE));
          }}
        />
      </div>

      <div className="p-2.5 text-start sm:p-3">
        <h3 className="mb-2 line-clamp-2 text-[11px] font-semibold leading-5 text-slate-800 sm:text-sm">
          {title}
        </h3>

        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label={`${actionText} ${title}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 sm:text-xs"
        >
          <MessageCircle size={13} />
          <span>{actionText}</span>
        </a>
      </div>
    </article>
  );
}
