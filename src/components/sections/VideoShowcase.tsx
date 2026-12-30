"use client";

import { Block, SectionIntro, VideoPlayer } from "@shohojdhara/atomix";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "@/sanity/lib/image";

export interface VideoShowcaseData {
  title?: string | null;
  text?: string | null;
  videoUrl?: string | null;
  youtubeId?: string | null;
  poster?: SanityImageSource | null;
}

interface VideoShowcaseSectionProps {
  data?: VideoShowcaseData | null;
}

export function VideoShowcaseSection({ data }: VideoShowcaseSectionProps) {
  const title = data?.title;
  const text = data?.text;
  const youtubeId = data?.youtubeId;
  const src = youtubeId ? youtubeId : (data?.videoUrl ?? "");
  const type = youtubeId ? "youtube" : "video";
  const poster = data?.poster
    ? urlFor(data.poster).width(1280).height(720).fit("crop").url()
    : undefined;

  return (
    <Block
      id="video-showcase"
      background="secondary"
      className="video-showcase"
      spacing='lg'
    >
      <SectionIntro title={title} text={text} alignment="center" />
      <div className="video-showcase__player u-mt-10">
        {src && (
          <VideoPlayer
            src={src}
            type={type}
            poster={poster}
            controls
            aspectRatio="16:9"
          />
        )}
      </div>
    </Block>
  );
}
