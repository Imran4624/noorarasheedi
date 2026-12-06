import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { site } from "../../config/site";
import { toLang } from "../../lib/language";

export function Seo() {
  const { t, i18n } = useTranslation();
  const lang = toLang(i18n.language);
  const title = t("meta.title");
  const description = t("meta.description");
  const url = `${site.siteUrl}/`;
  const image = `${site.siteUrl}/og-image.png`;

  return (
    <Helmet htmlAttributes={{ lang, dir: lang === "ar" ? "rtl" : "ltr" }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={t("meta.keywords")} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name.en} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={t("meta.ogAlt")} />
      <meta property="og:locale" content={lang === "ar" ? "ar_SA" : "en_US"} />
      <meta property="og:locale:alternate" content={lang === "ar" ? "en_US" : "ar_SA"} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={t("meta.ogAlt")} />
      <meta name="theme-color" content="#F7FBFF" />
    </Helmet>
  );
}
