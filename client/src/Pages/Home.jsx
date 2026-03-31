import { useNavigate } from "react-router-dom";
import Info from "../components/feature/home/Info";
import Opinions from "../components/feature/home/Opinions";
import Hero from "../components/UI/Hero";
import { openWhatsApp } from "../feature/chat/whatsappAction";
import { BRANCH_PHONES } from "../utils/constants/branchPhones";
import CTASection from "../components/UI/CTASection";
import ImageTextSection from "../components/UI/ImageTextSection";
import { Helmet } from "react-helmet-async";

const heroData = {
  title: (
    <>
      <span className="text-brand-accent-hover">
        {" "}
        El envase PET que tu producto necesita
      </span>
      , fabricados y entregados en todo México
    </>
  ),
  description:
    "Con 5 sucursales estratégicas y una amplia variedad de presentaciones, llevamos el envase exacto que necesitas, rápido y sin intermediarios",
  srcImg: {
    desktop: "/assets/bg_img/bg2.webp",
    mobile: "/assets/bg_img/bg-mobile.webp",
  },
  alt: "Imagen de envases de alta calidad para negocios",
};

// Schemas para SEO
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Envases La Merced",
  url: "https://envaseslamerced.mx",
  logo: "https://envaseslamerced.mx/logo.png",
  description: "Distribuidor de envases PET al mayoreo en México",
  image: "https://envaseslamerced.mx/assets/og-image.jpg",
  telephone: "+521234567890",
  email: "contacto@envaseslamerced.mx",
  foundingDate: "2000",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ciudad de México",
    addressCountry: "MX",
  },
  sameAs: [
    "https://www.facebook.com/envaseslamerced",
    "https://www.instagram.com/envaseslamerced",
    "https://www.whatsapp.com/business/envaseslamerced",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+521234567890",
      contactType: "Customer Service",
      availableLanguage: ["es-MX"],
    },
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Envases La Merced",
  image: "https://envaseslamerced.mx/assets/og-image.jpg",
  description:
    "Distribuidor de envases PET al mayoreo con 5 sucursales en México",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tu dirección",
    addressLocality: "Ciudad de México",
    postalCode: "06500",
    addressCountry: "MX",
  },
  telephone: "+521234567890",
  url: "https://envaseslamerced.mx",
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Inicio",
      item: "https://envaseslamerced.mx",
    },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Envases PET al Mayoreo",
  description:
    "Distribuidor de botellas, frascos y tapas PET para alimentos, cosméticos y limpieza",
  provider: {
    "@type": "Organization",
    name: "Envases La Merced",
    url: "https://envaseslamerced.mx",
  },
  areaServed: {
    "@type": "Country",
    name: "Mexico",
  },
  serviceType: "Wholesale Distribution",
};

const aggregateOfferSchema = {
  "@context": "https://schema.org",
  "@type": "AggregateOffer",
  priceCurrency: "MXN",
  lowPrice: "0",
  highPrice: "10000",
  offerCount: "500+",
};

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        {/* Meta Tags Básicos */}
        <title>
          Envases PET al Mayoreo en México — Botellas, Frascos y Tapas | Envases
          La Merced
        </title>
        <meta
          name="description"
          content="Distribuidor líder de envases PET al mayoreo en México. Botellas, frascos y tapas para alimentos, cosméticos y limpieza. 5 sucursales, stock inmediato y precios competitivos. ¡Cotiza ahora!"
        />
        <meta
          name="keywords"
          content="envases PET, botellas PET mayoreo, frascos PET, tapas PET, envases México, distribuidor envases, botellas plásticas, empaques PET, envases cosméticos, envases alimentos"
        />
        <meta name="author" content="Envases La Merced" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="language" content="Spanish" />
        <meta name="country" content="Mexico" />
        <meta name="revisit-after" content="7 days" />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta name="theme-color" content="#172C48" />

        {/* Canonical */}
        <link rel="canonical" href="https://envaseslamerced.mx/" />

        {/* Open Graph - Facebook, LinkedIn */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Envases PET al Mayoreo en México | Envases La Merced"
        />
        <meta
          property="og:description"
          content="Distribuidor de envases PET con stock real, precio justo y atención técnica. Botellas, frascos y tapas para toda industria."
        />
        <meta property="og:url" content="https://envaseslamerced.mx/" />
        <meta property="og:site_name" content="Envases La Merced" />
        <meta
          property="og:image"
          content="https://envaseslamerced.mx/assets/og-image.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="es_MX" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Envases PET al Mayoreo en México | Envases La Merced"
        />
        <meta
          name="twitter:description"
          content="Distribuidor líder de envases PET. Stock inmediato, precios competitivos y atención personalizada en todo México."
        />
        <meta
          name="twitter:image"
          content="https://envaseslamerced.mx/assets/og-image.jpg"
        />
        <meta name="twitter:site" content="@envaseslamerced" />
        <meta name="twitter:creator" content="@envaseslamerced" />

        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(aggregateOfferSchema)}
        </script>

        {/* Alternativas de idioma */}
        <link
          rel="alternate"
          hrefLang="es-MX"
          href="https://envaseslamerced.mx/"
        />
        <link
          rel="alternate"
          hrefLang="x-default"
          href="https://envaseslamerced.mx/"
        />

        {/* Preconnect a recursos externos */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

        {/* Preload de imágenes críticas */}
        <link
          rel="preload"
          as="image"
          href="/assets/bg_img/bg2.webp"
          media="(min-width: 769px)"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/bg_img/bg-mobile.webp"
          media="(max-width: 768px)"
        />
      </Helmet>

      <main>
        {/* HERO SECTION CON H1 */}
        <section role="banner" itemScope itemType="https://schema.org/WebPage">
          <Hero
            onButtonClick={() =>
              openWhatsApp({
                phone: BRANCH_PHONES.CDMX.whatsapp,
                message: "Estoy interesado en sus productos.",
              })
            }
            onButtonClickSecond={() => {
              navigate("/catalogo");
            }}
            type="primary"
            title={heroData.title}
            description={heroData.description}
            srcImg={heroData.srcImg}
            buttonTextSecond="Ver Catalogo"
            textPosition="left"
            size="half"
          />
        </section>

        {/* PROBLEMA SECTION */}
        <section
          itemScope
          itemType="https://schema.org/Thing"
          aria-labelledby="problema-title"
        >
          <ImageTextSection
            title={
              "Sabemos lo frustrante que es quedarte sin envases PET justo cuando más los necesitas"
            }
            description={
              "Desabasto, precios variables y cero orientación técnica. Tres problemas que frenan tu operación y que, en la industria del envase PET en México, se repiten más de lo que deberían. Cada pedido perdido es tiempo, dinero y clientes que no regresan."
            }
            imageAlt={"Problemática de desabasto de envases PET en México"}
            imageSrc={"/assets/section_img/imagen_problema.webp"}
          />
        </section>

        {/* SOLUCIÓN SECTION */}
        <section
          itemScope
          itemType="https://schema.org/Thing"
          aria-labelledby="solucion-title"
        >
          <ImageTextSection
            title={
              "Somos un proveedor de envases PET con stock real, precio justo y respaldo técnico"
            }
            imagePosition="right"
            description={
              "Con fabricación propia y 5 puntos de distribución en todo México, garantizamos disponibilidad inmediata y precios competitivos sin letra chica. Nuestro equipo técnico te ayuda a elegir el envase ideal para tu producto, ya seas PYME o empresa consolidada."
            }
            imageAlt={"Solución integral de envases PET de Envases La Merced"}
            imageSrc={"/assets/section_img/imagen_solution.webp"}
          />
        </section>

        {/* INFO SECTION */}
        <section aria-labelledby="info-title">
          <Info />
        </section>

        {/* TESTIMONIOS SECTION */}
        <section aria-labelledby="opiniones-title">
          <Opinions />
        </section>

        {/* CTA FINAL SECTION */}
        <section aria-labelledby="cta-title">
          <CTASection
            title={"Encuentra el envase ideal para tu producto"}
            description={
              "Cotiza fácilmente con nuestro equipo y recibe soluciones en envases PET con calidad garantizada, entrega rápida y atención personalizada en todo México."
            }
            onButtonClick={() => {
              openWhatsApp({
                phone: BRANCH_PHONES.CDMX.whatsapp,
                message: "Estoy interesado en sus productos.",
              });
            }}
          />
        </section>
      </main>
    </>
  );
}
