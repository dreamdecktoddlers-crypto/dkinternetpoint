import Image from "next/image";
import { ArrowUpRight, Calendar } from "lucide-react";
import { siteConfig } from "@/lib/config";

const demoFacebookPosts = [
  {
    id: "demo-1",
    image: "/images/printing-service.jpg",
    caption:
      "Colour & Black-and-White document printing, scanning, and passport-size photos available daily at DK Internet Point.",
    publishedAt: "Demo Post",
    permalink: siteConfig.social.facebookPageUrl,
  },
  {
    id: "demo-2",
    image: "/images/document-lamination.jpg",
    caption:
      "Keep your important certificates, mark sheets, and ID cards protected with neat thermal lamination.",
    publishedAt: "Demo Post",
    permalink: siteConfig.social.facebookPageUrl,
  },
];

export default function LatestUpdates({ posts = demoFacebookPosts, isDemo = true }) {
  return (
    <section className="bg-[#F5F2EA] py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D98D4C] mb-3">
              Community Updates
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#101F33]">
              Latest Updates from DK Internet Point
            </h2>
          </div>
          {isDemo && (
            <span className="text-xs font-medium text-[#858B93] border border-[#101F33]/15 bg-white px-3 py-1.5 self-start sm:self-auto">
              Demonstration Content &bull; Ready for Facebook Page Sync
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-[#101F33]/12 flex flex-col overflow-hidden"
            >
              {/* Social Feed Card Header */}
              <div className="px-5 py-4 border-b border-[#101F33]/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#101F33] text-[#D98D4C] flex items-center justify-center font-heading font-extrabold text-xs">
                    DK
                  </div>
                  <div>
                    <p className="font-heading font-bold text-xs text-[#101F33]">
                      {siteConfig.name}
                    </p>
                    <p className="text-[11px] text-[#858B93] flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#D98D4C]" aria-hidden="true" />
                      {post.publishedAt}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#858B93]">
                  Facebook
                </span>
              </div>

              {/* Post Image */}
              <div className="relative w-full aspect-16/10 bg-[#101F33]">
                <Image
                  src={post.image}
                  alt={post.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Caption & Link */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                <p className="text-sm text-[#202936] leading-relaxed">
                  {post.caption}
                </p>

                <div className="mt-5 pt-4 border-t border-[#101F33]/10">
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#101F33] hover:text-[#D98D4C] transition-colors"
                  >
                    View on Facebook
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
