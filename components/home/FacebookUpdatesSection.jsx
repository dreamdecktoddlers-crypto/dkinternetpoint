import Image from "next/image";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { siteConfig } from "@/lib/config";

/**
 * Demonstration Facebook posts.
 * Architecture note: In production, fetch posts server-side via Meta Graph API
 * (using an environment-stored Page Access Token, never exposed to client code)
 * and pass them as props to this component.
 */
const demoPosts = [
  {
    id: "post-1",
    type: "single-image",
    typeLabel: "Photo Post",
    date: "2 days ago (Demo)",
    content:
      "Scholarship & state e-District portals are open this week. Bring your Aadhaar, income proof, and passport photo for same-day verified filing.",
    images: ["/images/hero-centre.jpg"],
    alt: "DK Internet Point service counter ready for scholarship and certificate applications",
    permalink: siteConfig.social.facebookPageUrl,
  },
  {
    id: "post-2",
    type: "multi-image",
    typeLabel: "3 Photos",
    date: "5 days ago (Demo)",
    content:
      "Upgraded our print & travel desk: high-speed colour laser prints, A4/Legal lamination, and instant IRCTC & flight ticket printouts.",
    images: [
      "/images/printing-service.jpg",
      "/images/document-lamination.jpg",
      "/images/customer-assistance.jpg",
    ],
    alt: "Colour laser printer and lamination desk",
    permalink: siteConfig.social.facebookPageUrl,
  },
  {
    id: "post-3",
    type: "video",
    typeLabel: "Video · 0:45",
    date: "1 week ago (Demo)",
    content:
      "Quick walkthrough: What documents you need for a new PAN Card or Aadhaar address update before visiting our centre.",
    images: ["/images/customer-assistance.jpg"],
    alt: "Video walkthrough of PAN and Aadhaar document checklist",
    permalink: siteConfig.social.facebookPageUrl,
  },
];

export function FacebookPostCard({ post }) {
  return (
    <article className="bg-white border border-[#DCE6F2] rounded-sm p-6 flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-4">
        <header className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#0052CC] text-white rounded-xs flex items-center justify-center font-heading font-bold text-xs relative shrink-0">
              <span>DK</span>
              <span
                className="w-1.5 h-1.5 bg-[#F59E0B] absolute top-1 right-1"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-sm font-semibold text-[#0F172A] leading-tight">
                {siteConfig.name}
              </span>
              <span className="font-sans text-xs text-[#475569]">
                {post.date}
              </span>
            </div>
          </div>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0052CC]">
            {post.typeLabel}
          </span>
        </header>

        <p className="font-sans text-sm text-[#0F172A] leading-relaxed">
          {post.content}
        </p>

        {post.type === "single-image" && post.images?.[0] && (
          <div className="relative w-full h-48 overflow-hidden rounded-xs border border-[#DCE6F2]">
            <Image
              src={post.images[0]}
              alt={post.alt || post.content}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        )}

        {post.type === "multi-image" && post.images?.length >= 3 && (
          <div className="grid grid-cols-2 gap-1">
            <div className="relative w-full h-48 overflow-hidden rounded-xs border border-[#DCE6F2]">
              <Image
                src={post.images[0]}
                alt={post.alt || "Service desk"}
                fill
                sizes="(max-width: 768px) 50vw, 16vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-rows-2 gap-1 h-48">
              <div className="relative w-full h-full overflow-hidden rounded-xs border border-[#DCE6F2]">
                <Image
                  src={post.images[1]}
                  alt="Document lamination"
                  fill
                  sizes="(max-width: 768px) 50vw, 16vw"
                  className="object-cover"
                />
              </div>
              <div className="relative w-full h-full overflow-hidden rounded-xs border border-[#DCE6F2]">
                <Image
                  src={post.images[2]}
                  alt="Customer assistance"
                  fill
                  sizes="(max-width: 768px) 50vw, 16vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {post.type === "video" && post.images?.[0] && (
          <div className="relative w-full h-48 rounded-xs overflow-hidden border border-[#DCE6F2]">
            <Image
              src={post.images[0]}
              alt={post.alt || "Video preview"}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#003B99]/35 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white text-[#0052CC] flex items-center justify-center border border-[#DCE6F2]">
                <Play className="w-5 h-5 fill-[#0052CC]" aria-hidden="true" />
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="pt-4 border-t border-[#DCE6F2]">
        <a
          href={post.permalink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-between w-full font-sans text-sm font-semibold text-[#0052CC] hover:text-[#003B99] transition-colors duration-150"
        >
          <span>View on Facebook</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}

export default function FacebookUpdatesSection({ posts = demoPosts }) {
  return (
    <section className="bg-[#EFF6FF]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[#835500]">
              COMMUNITY ANNOUNCEMENTS &bull; DEMO FEED
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#0052CC]">
              Latest Updates from Facebook
            </h2>
          </div>
          <a
            href={siteConfig.social.facebookPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#0052CC] border border-[#C1C7D2] px-6 py-2.5 rounded-sm font-sans text-sm font-semibold hover:border-[#0052CC] transition-colors duration-150 shrink-0 self-start md:self-auto"
          >
            <span>Follow DK Internet Point</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {posts.map((post) => (
            <FacebookPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
