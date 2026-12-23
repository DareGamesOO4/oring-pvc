import { published } from "@/lib/server";
import { tel } from "@/lib/content";
import Showcase from "./showcase";

export const dynamic = "force-dynamic";

export default async function Home() {
  const site = await published();
  const products = site.sections
    .filter((s) => s.type === "products")
    .flatMap((s) => s.items);
  const business = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "ORING d.o.o. Niš",
    telephone: tel(site.phone).slice(4),
    email: site.email || undefined,
    address: site.location || undefined,
    foundingDate: "2001",
    makesOffer: products.map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: item.title,
        description: item.tag,
      },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(business).replace(/</g, "\\u003c"),
        }}
      />
      <Showcase site={site} />
    </>
  );
}
