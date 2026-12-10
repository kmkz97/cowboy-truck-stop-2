import { site } from "@/lib/site";

export function JsonLd() {
  const address = {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  };

  const geo = {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  };

  const truckStop = {
    "@context": "https://schema.org",
    "@type": ["GasStation", "AutomotiveBusiness"],
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone.raw,
    address,
    geo,
    hasMap: site.maps.directions,
    openingHours: "Mo-Su 00:00-23:59",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Mobil fuel", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Restrooms", value: true },
      { "@type": "LocationFeatureSpecification", name: "Truck parking", value: true },
    ],
  };

  const restaurant = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.restaurant.name,
    description:
      "Halal Pakistani and Indian restaurant inside Cowboy Truck Stop 2 in Marshall, Texas.",
    url: site.restaurant.menuUrl,
    menu: site.restaurant.menuUrl,
    telephone: site.restaurant.phone.raw,
    servesCuisine: ["Pakistani", "Indian"],
    suitableForDiet: "https://schema.org/HalalDiet",
    address,
    geo,
    openingHours: "Mo-Su 10:00-22:00",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "22:00",
    },
    containedInPlace: {
      "@type": "GasStation",
      name: site.name,
      url: site.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(truckStop) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurant) }}
      />
    </>
  );
}
