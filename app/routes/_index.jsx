import {Await, useLoaderData, Link} from 'react-router';
import {Suspense} from 'react';
import {Image} from '@shopify/hydrogen';
import {ProductCard} from '~/components/ProductCard';

export const meta = () => {
  return [{title: 'Ana Sayfa | Shopify Hydrogen Store'}];
};

export async function loader(args) {
  const deferredData = loadDeferredData(args);
  const criticalData = await loadCriticalData(args);
  return {...deferredData, ...criticalData};
}

async function loadCriticalData({context}) {
  const [{collections}] = await Promise.all([
    context.storefront.query(FEATURED_COLLECTION_QUERY),
  ]);

  return {
    featuredCollection: collections?.nodes?.[0] || null,
    collections: collections?.nodes || [],
  };
}

function loadDeferredData({context}) {
  const recommendedProducts = context.storefront
    .query(RECOMMENDED_PRODUCTS_QUERY)
    .catch((error) => {
      console.error(error);
      return null;
    });

  return {
    recommendedProducts,
  };
}

export default function Homepage() {
  const data = useLoaderData();

  return (
    <div className="space-y-16 py-6">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-slate-900 to-purple-950 px-6 py-20 text-white shadow-2xl sm:px-12 lg:px-16">
        <div className="relative z-10 max-w-2xl space-y-6">
          <span className="inline-block rounded-full bg-indigo-500/20 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-300 backdrop-blur-md uppercase">
            Yeni Sezon İndirimleri
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Geleceğin Alışveriş Deneyimi Burada.
          </h1>
          <p className="text-lg text-slate-300 sm:text-xl">
            Shopify Hydrogen & Storefront API ile güçlendirilmiş yıldırım hızında koleksiyonlarımızı keşfedin.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              to="/collections"
              className="rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-indigo-500 hover:shadow-indigo-500/30"
            >
              Koleksiyonları Keşfet
            </Link>
            <Link
              to="/about"
              className="rounded-xl border border-white/20 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
            >
              Hakkımızda
            </Link>
          </div>
        </div>

        {/* Decorative Background Glow */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
      </section>

      {/* Featured / Campaign Section */}
      {data.featuredCollection && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            {data.featuredCollection.image && (
              <div className="w-full md:w-1/2 aspect-video overflow-hidden rounded-xl">
                <Image
                  data={data.featuredCollection.image}
                  sizes="(min-width: 45em) 50vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="w-full md:w-1/2 space-y-4">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                Öne Çıkan Koleksiyon
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                {data.featuredCollection.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-300">
                En popüler ürünlerimizi inceleyin ve dönemsel indirim avantajlarından hemen faydalanın.
              </p>
              <Link
                to={`/collections/${data.featuredCollection.handle}`}
                className="inline-flex items-center text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline gap-1"
              >
                Koleksiyona Git &rarr;
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Recommended / Featured Products Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Öne Çıkan Ürünler
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Mağazamızın en çok tercih edilen ürünleri
            </p>
          </div>
          <Link
            to="/collections"
            className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Tümünü Gör &rarr;
          </Link>
        </div>

        <Suspense fallback={
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
            ))}
          </div>
        }>
          <Await resolve={data.recommendedProducts}>
            {(response) => (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {response?.products?.nodes ? (
                  response.products.nodes.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))
                ) : (
                  <p className="col-span-full text-slate-500">Ürün bulunamadı.</p>
                )}
              </div>
            )}
          </Await>
        </Suspense>
      </section>

      {/* Campaign Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-amber-500 via-orange-600 to-red-600 p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase">Fırsat Kampanyası</span>
            <h3 className="text-2xl font-bold sm:text-3xl">Tüm Ürünlerde %20 İndirim Fırsatı!</h3>
            <p className="text-amber-100 text-sm sm:text-base">Shopify Storefront API ile sepette anında indirim uygulayın.</p>
          </div>
          <Link
            to="/collections"
            className="shrink-0 rounded-xl bg-white px-6 py-3 text-sm font-bold text-orange-600 shadow-md hover:bg-slate-100 transition-colors"
          >
            Fırsatları Yakala
          </Link>
        </div>
      </section>

      {/* Categories Showcase Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Kategoriler</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {data.collections.map((col) => (
            <Link
              key={col.id}
              to={`/collections/${col.handle}`}
              className="group relative overflow-hidden rounded-2xl bg-slate-900 aspect-video shadow-md hover:shadow-xl transition-all"
            >
              {col.image && (
                <Image
                  data={col.image}
                  aspectRatio="16/9"
                  className="h-full w-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 p-4 text-center">
                <h3 className="text-xl font-bold text-white group-hover:scale-110 transition-transform">
                  {col.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

const FEATURED_COLLECTION_QUERY = `#graphql
  fragment FeaturedCollection on Collection {
    id
    title
    image {
      id
      url
      altText
      width
      height
    }
    handle
  }
  query FeaturedCollection($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    collections(first: 6, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...FeaturedCollection
      }
    }
  }
`;

const RECOMMENDED_PRODUCTS_QUERY = `#graphql
  fragment RecommendedProduct on Product {
    id
    title
    handle
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      id
      url
      altText
      width
      height
    }
    variants(first: 1) {
      nodes {
        id
        availableForSale
        compareAtPrice {
          amount
          currencyCode
        }
        price {
          amount
          currencyCode
        }
      }
    }
  }
  query RecommendedProducts ($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 8, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...RecommendedProduct
      }
    }
  }
`;
