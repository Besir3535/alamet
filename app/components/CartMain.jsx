import {useOptimisticCart} from '@shopify/hydrogen';
import {Link} from 'react-router';
import {useAside} from '~/components/Aside';
import {CartLineItem} from '~/components/CartLineItem';
import {CartSummary} from './CartSummary';

function getLineItemChildrenMap(lines) {
  const children = {};
  for (const line of lines) {
    if ('parentRelationship' in line && line.parentRelationship?.parent) {
      const parentId = line.parentRelationship.parent.id;
      if (!children[parentId]) children[parentId] = [];
      children[parentId].push(line);
    }
    if ('lineComponents' in line) {
      const lineChildren = getLineItemChildrenMap(line.lineComponents);
      for (const [parentId, childIds] of Object.entries(lineChildren)) {
        if (!children[parentId]) children[parentId] = [];
        children[parentId].push(...childIds);
      }
    }
  }
  return children;
}

export function CartMain({layout, cart: originalCart}) {
  const cart = useOptimisticCart(originalCart);

  const linesCount = Boolean(cart?.lines?.nodes?.length || 0);
  const cartHasItems = cart?.totalQuantity ? cart.totalQuantity > 0 : false;
  const childrenMap = getLineItemChildrenMap(cart?.lines?.nodes ?? []);

  return (
    <div className="flex flex-col h-full justify-between p-4">
      <CartEmpty hidden={linesCount} layout={layout} />

      {cartHasItems && (
        <div className="flex flex-col h-full justify-between">
          <div className="overflow-y-auto max-h-[60vh] pr-1">
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {(cart?.lines?.nodes ?? []).map((line) => {
                if ('parentRelationship' in line && line.parentRelationship?.parent) {
                  return null;
                }
                return (
                  <CartLineItem
                    key={line.id}
                    line={line}
                    layout={layout}
                    childrenMap={childrenMap}
                  />
                );
              })}
            </ul>
          </div>
          <CartSummary cart={cart} layout={layout} />
        </div>
      )}
    </div>
  );
}

function CartEmpty({hidden = false}) {
  const {close} = useAside();
  if (hidden) return null;

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
      <svg className="h-16 w-16 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Sepetiniz Boş</h3>
      <p className="text-sm text-slate-500 max-w-xs">
        Henüz sepetinize ürün eklemediniz. Ürünlerimizi keşfetmeye hemen başlayın!
      </p>
      <Link
        to="/collections"
        onClick={close}
        prefetch="viewport"
        className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-700 transition-colors"
      >
        Alışverişe Başla &rarr;
      </Link>
    </div>
  );
}
