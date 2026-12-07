import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { isNoIndexRoute } from "@/lib/indexability";
import { fitSeoDescription, fitSeoTitle } from "@/lib/seoText";

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogType?: "website" | "article";
  ogImage?: string;
  ogImageAlt?: string;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  articleAuthor?: string;
  keywords?: string;
  noindex?: boolean;
  omitTitleSuffix?: boolean;
}

const SEOHead = ({
  title,
  description,
  canonicalUrl,
  ogType = "website",
  ogImage = "https://nomoreenabling.com/favicon.jpg",
  ogImageAlt = "No More Enabling",
  articlePublishedTime,
  articleModifiedTime,
  articleAuthor = "Matt Brown",
  keywords,
  noindex = false,
  omitTitleSuffix = false,
}: SEOHeadProps) => {
  const location = useLocation();

  const buildTitle = () => {
    const suffix = " | No More Enabling";
    if (omitTitleSuffix || title.includes("No More Enabling")) return title;
    return `${title}${suffix}`;
  };

  const fullTitle = buildTitle();
  // Article titles are never truncated (their keywords are the point), but
  // when the brand suffix pushes one past ~65 characters Google cuts it off
  // mid-phrase; drop the suffix instead so the whole headline shows.
  const articleBase = title.replace(/\s*\|\s*No More Enabling\s*$/, "").trim();
  const optimizedTitle = location.pathname.startsWith("/articles/")
    ? (`${articleBase} | No More Enabling`.length <= 65 ? `${articleBase} | No More Enabling` : articleBase)
    : fitSeoTitle(fullTitle);
  const optimizedDescription = fitSeoDescription(description);
  const effectiveNoIndex = noindex || isNoIndexRoute(location.pathname);

  const normalizePath = (pathname: string) => {
    if (!pathname || pathname === "/") return "";
    return pathname.replace(/\/+$/, "");
  };

  // Auto-generate canonical from current route if not provided.
  const canonical = canonicalUrl || `https://nomoreenabling.com${normalizePath(location.pathname)}`;

  return (
    <Helmet>
      <title>{optimizedTitle}</title>
      <meta name="description" content={optimizedDescription} />
      <meta name="author" content={articleAuthor} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="ai:description" content={`${description} No More Enabling gives families plain-language education on enabling, boundaries, codependency, treatment refusal, and family recovery decisions.`} />
      <meta name="ai:audience" content="Families affected by addiction who need clear, compassionate guidance on enabling, boundaries, treatment resistance, and next steps." />
      <meta name="ai:author" content="Matt Brown, professional interventionist with 20+ years of addiction family support experience" />
      <link rel="ai-context" href="https://nomoreenabling.com/llms.txt" />
      <link rel="alternate" type="text/plain" title="LLMs.txt" href="https://nomoreenabling.com/llms.txt" />
      <link rel="alternate" type="text/plain" title="Full AI context" href="https://nomoreenabling.com/llms-full.txt" />
      {effectiveNoIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:title" content={optimizedTitle} />
      <meta property="og:description" content={optimizedDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:alt" content={ogImageAlt} />
      {/* No og:image:width/height: they were hard-coded to 1200x630 for every
          image (the default is 761x947), which makes scrapers mis-crop. */}
      <meta property="og:site_name" content="No More Enabling" />
      <meta property="og:locale" content="en_US" />

      {/* Article-specific OG tags */}
      {ogType === "article" && articlePublishedTime && (
        <meta property="article:published_time" content={articlePublishedTime} />
      )}
      {ogType === "article" && articleModifiedTime && (
        <meta property="article:modified_time" content={articleModifiedTime} />
      )}
      {ogType === "article" && (
        <meta property="article:author" content={articleAuthor} />
      )}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@NoMoreEnabling" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={optimizedTitle} />
      <meta name="twitter:description" content={optimizedDescription} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />
    </Helmet>
  );
};

export default SEOHead;
