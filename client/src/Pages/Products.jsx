import { useContext, useEffect, useMemo, useState } from "react";
import FilterSidebar from "../components/feature/catalogo/FilterSidebar";
import ProductGrid from "../components/feature/catalogo/ProductGrid";
import Pagination from "../components/UI/Pagination";
import { CartContext } from "../Providers/CartProvider";
import { CatalogoProductos } from "../utils/constants/products/listProducts";
import { Helmet } from "react-helmet-async";

const ITEMS_PER_PAGE = 12;

export default function Products() {
  const { addToCart } = useContext(CartContext);
  const [currentPage, setCurrentPage] = useState(1);

  const [filters, setFilters] = useState({
    categorias: [],
    colores: [],
    etiquetas: [],
    roscas: [],
    search: "",
  });

  /* ================== SCROLL ================== */
  useEffect(() => {
    window.scrollTo({
      top: 300,
      behavior: "smooth",
    });
  }, [currentPage]);

  /* ================== RESET PAGINA AL FILTRAR ================== */
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const handleFilterChange = (type, value) => {
    setFilters((prev) => {
      const current = prev[type];

      if (Array.isArray(current)) {
        return {
          ...prev,
          [type]: current.includes(value)
            ? current.filter((v) => v !== value)
            : [...current, value],
        };
      }

      return { ...prev, [type]: value };
    });
  };

  const handleClearAll = () => {
    setFilters({
      categorias: [],
      colores: [],
      etiquetas: [],
      roscas: [],
      search: "",
    });
  };

  /* ================== FILTRADO ================== */
  const filteredProducts = useMemo(() => {
    return CatalogoProductos.productos.filter((product) => {
      if (
        filters.categorias.length &&
        !filters.categorias.some((c) => product.categorias.includes(c))
      )
        return false;

      if (filters.colores.length && !filters.colores.includes(product.color))
        return false;

      if (
        filters.roscas.length &&
        !filters.roscas.includes(product.rosca.diametro)
      )
        return false;

      if (
        filters.etiquetas.length &&
        !filters.etiquetas.some((e) => product.etiquetas.includes(e))
      )
        return false;

      if (filters.search) {
        const search = filters.search.toLowerCase().trim();
        if (
          !`${product.nombre.toLowerCase()} ${product.volumen}`.includes(search)
        )
          return false;
      }

      return true;
    });
  }, [filters]);

  /* ================== PAGINACIÓN SEGURA ================== */
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = useMemo(() => {
    if (filteredProducts.length === 0) return [];

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  /* ================== GENERAR TÍTULO Y DESCRIPCIÓN DINÁMICOS ================== */
  const getPageTitle = () => {
    let title = "Catálogo de Botellas y Frascos PET";

    if (filters.categorias.length > 0) {
      title = `${filters.categorias.join(", ")} - ${title}`;
    }
    if (filters.colores.length > 0 && filters.colores.length === 1) {
      title = `${title} ${filters.colores[0]}`;
    }
    if (filters.search) {
      title = `${filters.search} - ${title}`;
    }

    return `${title} | Envases La Merced`;
  };

  const getPageDescription = () => {
    let description =
      "Explora nuestro catálogo de botellas, frascos y tapas PET de alta calidad.";

    if (filters.categorias.length > 0) {
      description = `Botellas y frascos PET ${filters.categorias.join(", ")} de calidad premium. ${description}`;
    }
    if (filters.colores.length > 0) {
      description = `Disponibles en color ${filters.colores.join(", ")}. ${description}`;
    }

    return description.substring(0, 160);
  };

  /* ================== STRUCTURED DATA - JSON-LD ================== */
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
      {
        "@type": "ListItem",
        position: 2,
        name: "Catálogo",
        item: "https://envaseslamerced.mx/catalogo",
      },
    ],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Envases La Merced",
    url: "https://envaseslamerced.mx",
    logo: "https://envaseslamerced.mx/logo.png",
    description:
      "Venta al mayoreo de botellas, frascos y tapas PET para alimentos, cosméticos y limpieza.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      availableLanguage: ["es-MX"],
    },
    sameAs: [
      "https://www.facebook.com/envaseslamerced",
      "https://www.instagram.com/envaseslamerced",
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Catálogo de Envases PET",
    description: getPageDescription(),
    url: "https://envaseslamerced.mx/catalogo",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: filteredProducts.length,
      itemListElement: paginatedProducts.slice(0, 5).map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://envaseslamerced.mx/producto/${product.id}`,
        name: `${product.nombre} ${product.volumen}`,
        image: product.imagen,
      })),
    },
  };

  return (
    <>
      <Helmet>
        {/* Meta Tags Básicos */}
        <title>{getPageTitle()}</title>
        <meta name="description" content={getPageDescription()} />
        <meta
          name="keywords"
          content="botellas PET, frascos PET, tapas PET, envases mayoreo, botellas plasticas, empaques cosméticos, envases alimentos, botellas limpieza, PET transparente, envases México"
        />
        <meta name="author" content="Envases La Merced" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="language" content="Spanish" />
        <meta name="revisit-after" content="7 days" />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />

        {/* Canonical URL */}
        <link
          rel="canonical"
          href={
            filters.search
              ? `https://envaseslamerced.mx/catalogo?search=${encodeURIComponent(filters.search)}`
              : "https://envaseslamerced.mx/catalogo"
          }
        />

        {/* Open Graph - Facebook y LinkedIn */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Catálogo de Botellas y Frascos PET | Envases La Merced"
        />
        <meta property="og:description" content={getPageDescription()} />
        <meta property="og:url" content="https://envaseslamerced.mx/catalogo" />
        <meta property="og:site_name" content="Envases La Merced" />
        <meta
          property="og:image"
          content="https://envaseslamerced.mx/og-catalogo.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="es_MX" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Catálogo de Botellas y Frascos PET | Envases La Merced"
        />
        <meta name="twitter:description" content={getPageDescription()} />
        <meta
          name="twitter:image"
          content="https://envaseslamerced.mx/og-catalogo.jpg"
        />
        <meta name="twitter:site" content="@envaseslamerced" />

        {/* Structured Data - JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(collectionSchema)}
        </script>

        {/* Alternativas de idioma */}
        <link
          rel="alternate"
          hrefLang="es-MX"
          href="https://envaseslamerced.mx/catalogo"
        />
        <link
          rel="alternate"
          hrefLang="x-default"
          href="https://envaseslamerced.mx/catalogo"
        />

        {/* Preload de recursos críticos */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://cdn.example.com" />
      </Helmet>

      {/* SECCIÓN 1: HEADER CON H1 OPTIMIZADO */}
      <section className="bg-bgligth-tertiary dark:bg-bgdark-tertiary py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center w-full">
          <h1 className="text-txtligth-primary dark:text-txtdark-primary tracking-light text-3xl font-bold leading-tight sm:text-4xl max-w-2xl">
            Catálogo Completo de{" "}
            <span className="text-brand-accent">Envases PET</span> para Mayoreo
          </h1>

          <p className="mt-4 text-txtligth-secondary dark:text-txtdark-secondary max-w-xl text-lg">
            Descubre nuestra amplia gama de botellas, frascos y tapas PET de
            alta calidad para alimentos, cosméticos y productos de limpieza.
            Venta al mayoreo con envío a toda la República Mexicana.
          </p>

          {/* Agregamos información de cantidad de productos */}
          <p className="mt-2 text-sm text-txtligth-secondary dark:text-txtdark-secondary">
            {filteredProducts.length} productos disponibles
          </p>
        </div>
      </section>

      {/* SECCIÓN 2: FILTROS Y PRODUCTOS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Breadcrumbs visibles para SEO */}
          <nav
            className="text-sm text-txtligth-secondary dark:text-txtdark-secondary mb-8"
            aria-label="Breadcrumb"
          >
            <ol className="flex flex-wrap gap-2">
              <li>
                <a
                  href="/"
                  className="hover:text-brand-primary transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li className="before:content-['/'] before:mr-2">
                <span className="font-semibold">Catálogo</span>
              </li>
              {filters.categorias.length > 0 && (
                <li className="before:content-['/'] before:mr-2">
                  <span>{filters.categorias.join(", ")}</span>
                </li>
              )}
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row gap-12">
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearAll}
            />

            <div className="w-full lg:w-3/4">
              {/* Información del resultado de búsqueda */}
              {filteredProducts.length === 0 ? (
                <div
                  className="text-center py-12"
                  role="status"
                  aria-live="polite"
                >
                  <h2 className="text-2xl font-bold text-txtligth-primary dark:text-txtdark-primary mb-4">
                    No hay productos que coincidan con tu búsqueda
                  </h2>
                  <p className="text-txtligth-secondary dark:text-txtdark-secondary">
                    Intenta ajustar tus filtros o prueba una nueva búsqueda.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-6 text-sm text-txtligth-secondary dark:text-txtdark-secondary">
                    Mostrando{" "}
                    <strong>
                      {(currentPage - 1) * ITEMS_PER_PAGE + 1}-
                      {Math.min(
                        currentPage * ITEMS_PER_PAGE,
                        filteredProducts.length,
                      )}
                    </strong>{" "}
                    de <strong>{filteredProducts.length}</strong> productos
                  </div>

                  <ProductGrid
                    products={paginatedProducts}
                    onQuote={addToCart}
                    role="region"
                    aria-label="Lista de productos"
                  />

                  {filteredProducts.length > 0 && totalPages > 1 && (
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                      aria-label="Paginación de productos"
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
