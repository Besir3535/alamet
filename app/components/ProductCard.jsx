import {Link} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import {AddToCartButton} from '~/components/AddToCartButton';
import {useVariantUrl} from '~/lib/variants';

export function ProductCard({product, loading}) {
  const variantUrl = useVariantUrl(product.handle);
  const image = product.featuredImage;
  const firstVariant = product.variants?.nodes?.[0];

  const price = product.priceRange?.minVariantPrice;
  const compareAtPrice = product.compareAtPriceRange?.minVariantPrice || firstVariant?.compareAtPrice;

  // Check if item is on sale (compareAtPrice > price)
  const isOnSale =
    compareAtPrice &&
    parseFloat(compareAtPrice.amount) > parseFloat(price?.amount || 0);

  // Calculate discount percentage
  const discountPercent = isOnSale
    ? Math.round(
        ((parseFloat(compareAtPrice.amount) - parseFloat(price.amount)) /
          parseFloat(compareAtPrice.amount)) *
          100,
      )
    : 0;

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
      {/* Discount Badge */}
      {isOnSale && (
        <div className="absolute top-3 left-3 z-10 rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white shadow-md">
          %{discountPercent} İNDİRİM
        </div>
      )}

      {/* Image Container */}
      <Link to={variantUrl} prefetch="intent" className="block aspect-square w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
        {image ? (
          <Image
            data={image}
            alt={image.altText || product.title}
            aspectRatio="1/1"
            loading={loading}
            sizes="(min-width: 45em) 400px, 100vw"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400">
            Görsel Yok
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <Link to={variantUrl} prefetch="intent" className="block">
            <h3 className="line-clamp-2 text-base font-semibold text-slate-800 transition-colors group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400">
              {product.title}
            </h3>
          </Link>
        </div>

        {/* Pricing */}
        <div className="mt-3 flex items-baseline gap-2">
          {price && (
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              <Money data={price} />
            </span>
          )}
          {isOnSale && compareAtPrice && (
            <span className="text-sm text-slate-400 line-through dark:text-slate-500">
              <Money data={compareAtPrice} />
            </span>
          )}
        </div>

        {/* Add To Cart Button */}
        <div className="mt-4">
          {firstVariant?.availableForSale !== false ? (
            <AddToCartButton
              lines={
                firstVariant
                  ? [
                      {
                        merchandiseId: firstVariant.id,
                        quantity: 1,
                      },
                    ]
                  : []
              }
            >
              <div className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-indigo-700 active:scale-95 disabled:opacity-50">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Sepete Ekle
              </div>
            </AddToCartButton>
          ) : (
            <button
              disabled
              className="w-full rounded-lg bg-slate-200 py-2.5 text-sm font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400"
            >
              Stokta Yok
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
