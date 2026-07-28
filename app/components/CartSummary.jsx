import {CartForm, Money} from '@shopify/hydrogen';

export function CartSummary({cart, layout}) {
  return (
    <div className="mt-6 border-t border-slate-200 dark:border-slate-800 pt-4 space-y-4">
      {/* Subtotal */}
      <div className="flex justify-between items-center text-base font-bold text-slate-900 dark:text-white">
        <span>Toplam Tutar:</span>
        <span className="text-xl text-indigo-600 dark:text-indigo-400">
          {cart?.cost?.subtotalAmount?.amount ? (
            <Money data={cart.cost.subtotalAmount} />
          ) : (
            '0.00'
          )}
        </span>
      </div>

      {/* Discount Code Section */}
      <CartDiscounts discountCodes={cart?.discountCodes} />

      {/* Shopify Checkout Action */}
      <CartCheckoutActions checkoutUrl={cart?.checkoutUrl} />
    </div>
  );
}

function CartCheckoutActions({checkoutUrl}) {
  if (!checkoutUrl) return null;

  return (
    <div className="pt-2">
      <a
        href={checkoutUrl}
        target="_self"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow-lg transition-all hover:bg-indigo-700 active:scale-98"
      >
        <span>Shopify Checkout ile Öde</span>
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </a>
    </div>
  );
}

function CartDiscounts({discountCodes}) {
  const codes =
    discountCodes
      ?.filter((discount) => discount.applicable)
      ?.map(({code}) => code) || [];

  return (
    <div className="space-y-2">
      {codes.length > 0 && (
        <div className="flex items-center justify-between rounded-lg bg-green-50 p-2 text-xs font-semibold text-green-700 dark:bg-green-950 dark:text-green-300">
          <span>İndirim Kodu: {codes.join(', ')}</span>
          <UpdateDiscountForm>
            <button type="submit" className="text-red-600 hover:underline">Kaldır</button>
          </UpdateDiscountForm>
        </div>
      )}

      <UpdateDiscountForm discountCodes={codes}>
        <div className="flex gap-2">
          <input
            type="text"
            name="discountCode"
            placeholder="İndirim Kodu"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          <button
            type="submit"
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600"
          >
            Uygula
          </button>
        </div>
      </UpdateDiscountForm>
    </div>
  );
}

function UpdateDiscountForm({discountCodes, children}) {
  return (
    <CartForm
      route="/cart"
      action={CartForm.ACTIONS.DiscountCodesUpdate}
      inputs={{
        discountCodes: discountCodes || [],
      }}
    >
      {children}
    </CartForm>
  );
}
