import { siteConfig } from '../config/site';

function toEmbedUrl(url: string) {
  if (url.includes('youtube.com/watch?v=')) {
    return url.replace('watch?v=', 'embed/');
  }
  if (url.includes('youtu.be/')) {
    const id = url.split('youtu.be/')[1]?.split('?')[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  if (url.includes('vimeo.com/')) {
    const id = url.split('vimeo.com/')[1]?.split('?')[0];
    return `https://player.vimeo.com/video/${id}`;
  }
  return url;
}

export function VideoIntro() {
  const hasVideo = Boolean(siteConfig.videoIntroUrl?.trim());

  if (!hasVideo) {
    return null;
  }

  const embedUrl = toEmbedUrl(siteConfig.videoIntroUrl);

  return (
    <section id="video" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-center text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Video Intro
        </h2>
        <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
          <iframe title="Video Intro" src={embedUrl} className="h-[460px] w-full" allowFullScreen loading="lazy" />
        </div>
      </div>
    </section>
  );
}
