import {CartForm, Image, Money} from '@shopify/hydrogen';
import {useVariantUrl} from '~/lib/variants';
import {Link} from 'react-router';
import {useAside} from './Aside';

export function CartLineItem({layout, line, childrenMap}) {
  const {id, merchandise} = line;
  const {product, title, image, selectedOptions} = merchandise;
  const lineItemUrl = useVariantUrl(product.handle, selectedOptions);
  const {close} = useAside();
  const lineItemChildren = childrenMap[id];

  return (
    <li className="flex flex-col py-4 border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center gap-4">
        {image && (
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
            <Image
              alt={title}
              aspectRatio="1/1"
              data={image}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col justify-between">
          <div className="flex justify-between text-base font-semibold text-slate-900 dark:text-white">
            <Link
              prefetch="intent"
              to={lineItemUrl}
              onClick={() => {
                if (layout === 'aside') close();
              }}
              className="hover:text-indigo-600 transition-colors line-clamp-1"
            >
              {product.title}
            </Link>
            {line?.cost?.totalAmount && (
              <span className="ml-4 font-bold shrink-0">
                <Money data={line.cost.totalAmount} />
              </span>
            )}
          </div>

          <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
            {selectedOptions.map((option) => (
              <span key={option.name} className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5">
                {option.name}: {option.value}
              </span>
            ))}
          </div>

          {/* Quantity Controls & Remove */}
          <div className="mt-3 flex items-center justify-between">
            <CartLineQuantity line={line} />
          </div>
        </div>
      </div>

      {lineItemChildren && (
        <ul className="mt-2 space-y-2 pl-6 border-l-2 border-slate-200">
          {lineItemChildren.map((childLine) => (
            <CartLineItem
              childrenMap={childrenMap}
              key={childLine.id}
              line={childLine}
              layout={layout}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

function CartLineQuantity({line}) {
  if (!line || typeof line?.quantity === 'undefined') return null;
  const {id: lineId, quantity, isOptimistic} = line;
  const prevQuantity = Number(Math.max(0, quantity - 1).toFixed(0));
  const nextQuantity = Number((quantity + 1).toFixed(0));

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center rounded-lg border border-slate-300 dark:border-slate-700">
        <CartLineUpdateButton lines={[{id: lineId, quantity: prevQuantity}]}>
          <button
            aria-label="Azalt"
            disabled={quantity <= 1 || !!isOptimistic}
            className="px-2.5 py-1 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 disabled:opacity-30 rounded-l-lg"
          >
            -
          </button>
        </CartLineUpdateButton>

        <span className="px-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
          {quantity}
        </span>

        <CartLineUpdateButton lines={[{id: lineId, quantity: nextQuantity}]}>
          <button
            aria-label="Artır"
            disabled={!!isOptimistic}
            className="px-2.5 py-1 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 disabled:opacity-30 rounded-r-lg"
          >
            +
          </button>
        </CartLineUpdateButton>
      </div>

      <CartLineRemoveButton lineIds={[lineId]} disabled={!!isOptimistic} />
    </div>
  );
}

function CartLineRemoveButton({lineIds, disabled}) {
  return (
    <CartForm
      fetcherKey={getUpdateKey(lineIds)}
      route="/cart"
      action={CartForm.ACTIONS.LinesRemove}
      inputs={{lineIds}}
    >
      <button
        disabled={disabled}
        type="submit"
        className="text-xs text-red-500 hover:text-red-700 font-medium hover:underline disabled:opacity-50"
      >
        Sil
      </button>
    </CartForm>
  );
}

function CartLineUpdateButton({children, lines}) {
  const lineIds = lines.map((line) => line.id);
  return (
    <CartForm
      fetcherKey={getUpdateKey(lineIds)}
      route="/cart"
      action={CartForm.ACTIONS.LinesUpdate}
      inputs={{lines}}
    >
      {children}
    </CartForm>
  );
}

function getUpdateKey(lineIds) {
  return [CartForm.ACTIONS.LinesUpdate, ...lineIds].join('-');
}
