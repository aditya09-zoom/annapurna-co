import { getImageProps } from "next/image";
import Breadcrumbs from "./Breadcrumbs";
import WaveDivider from "./WaveDivider";

/**
 * Full-width photo banner matching the homepage HeroCarousel's exact dimensions,
 * responsive desktop/mobile composition, border-beam frame, and bottom wave curve.
 */
export default function PageBanner({ image, mobileImage, alt, title, intro, crumbs, objectPosition = "object-center" }) {
  const common = { alt, sizes: "100vw", quality: 80, priority: true };
  const { props: d } = getImageProps({ ...common, src: image, width: 1920, height: 1080 });
  const { props: m } = getImageProps({ ...common, src: mobileImage || image, width: 960, height: 1280 });
  const { srcSet: dSet, ...rest } = d;

  return (
    <>
      <section className="relative bg-navy">
        <div className="relative aspect-[3/4] max-h-[80svh] w-full overflow-hidden sm:aspect-[4/3] md:aspect-[16/9] md:max-h-[86vh]">
          <div className="absolute inset-0">
            <picture className="block h-full w-full">
              <source media="(min-width: 768px)" srcSet={dSet} />
              <source media="(max-width: 767px)" srcSet={m.srcSet} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...rest} alt={alt} className={`h-full w-full object-cover ${objectPosition}`} />
            </picture>
          </div>
          <div className="beam beam-hero pointer-events-none absolute inset-2.5 z-10 rounded-2xl md:inset-4 md:rounded-3xl" aria-hidden />
          <WaveDivider className="absolute inset-x-0 bottom-[-1px] z-10" />
        </div>
      </section>
      <div className="container-x pb-4 pt-6 text-center md:pt-8">
        <Breadcrumbs items={crumbs} />
        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">{title}</h1>
        <span className="mx-auto mt-4 block h-0.5 w-14 bg-gold" aria-hidden />
        {intro && <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">{intro}</p>}
      </div>
    </>
  );
}
