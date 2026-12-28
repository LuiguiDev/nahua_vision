import React from 'react';

interface Wallpaper {
  id: string;
  name: string;
  label: string;
  preview: string;
  fullRes: string;
  fileName: string;
}

const WALLPAPERS: Wallpaper[] = [
  {
    id: 'tonatiuh-labeled',
    name: 'Tonatiuh',
    label: 'Tonatiuh con etiqueta',
    preview: 'https://i.ibb.co/fz0VdN6q/Tonatiuh-labeled.webp',
    fullRes: '/img/tonatiuh_labeled.png',
    fileName: 'Tonatiuh_NahuaVision_Wallpaper.png'
  },
  {
    id: 'tonatiuh',
    name: 'Tonatiuh',
    label: 'Tonatiuh sin etiqueta',
    preview: '/img/tonatiuh.webp',
    fullRes: '/img/tonatiuh.webp',
    fileName: 'Tonatiuh_sin_etiqueta_NahuaVision_Wallpaper.webp'
  },
  {
    id: 'meztli-labeled',
    name: 'Meztli',
    label: 'Meztli',
    preview: 'https://i.ibb.co/KcK1k5TP/Meztli-labeled.webp',
    fullRes: '/img/meztli_labeled.png',
    fileName: 'Meztli_NahuaVision_Wallpaper.png'
  },
  {
    id: 'venus-labeled',
    name: 'Xolotl · Quetzalcóatl',
    label: 'Xolotl y Quetzalcóatl',
    preview: 'https://i.ibb.co/QFGFRghx/Venus-labeled.webp',
    fullRes: '/img/venus_labeled.png',
    fileName: 'Xolotl_Quetzalcoatl_NahuaVision_Wallpaper.png'
  }
];

const WallpaperCard: React.FC<Wallpaper> = ({ name, label, preview, fullRes, fileName }) => (
  <figure className="flex flex-col gap-2">
    <div className="relative aspect-[164/292] rounded-[10px] overflow-hidden">
      <img
        src={preview}
        alt={`Fondo ${label}`}
        className="h-full object-cover object-bottom"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgba(0,0,0,0.95),rgba(0,0,0,0))]" />
      <a
        href={fullRes}
        download={fileName}
        aria-label={`Descargar ${label}`}
        className="absolute right-0.5 bottom-0.5 size-11 flex items-center justify-center"
      >
        <span className="size-9 rounded-full bg-white text-black flex items-center justify-center">
          <svg
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
          </svg>
        </span>
      </a>
    </div>
    <figcaption className="font-semibold leading-tight">{name}</figcaption>
  </figure>
);

const Gallery: React.FC = () => (
  <main className="page_container">
    <div className="w-full pt-4 flex flex-col gap-6">
      <h2 className="text-base font-normal leading-tight">Descarga tu fondo de pantalla</h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-5 items-start">
        {WALLPAPERS.map((wallpaper) => (
          <WallpaperCard key={wallpaper.id} {...wallpaper} />
        ))}
      </div>
    </div>
  </main>
);

export default Gallery;
