import {Suspense} from 'react';
import {Await, NavLink, useAsyncValue} from 'react-router';
import {useAnalytics, useOptimisticCart} from '@shopify/hydrogen';
import {useAside} from '~/components/Aside';

export function Header({header, isLoggedIn, cart, publicStoreDomain}) {
  const {shop, menu} = header;
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        {/* Brand Logo */}
        <NavLink prefetch="intent" to="/" className="text-xl font-extrabold tracking-tight text-indigo-600 dark:text-indigo-400">
          {shop.name}
        </NavLink>

        {/* Desktop Navigation */}
        <HeaderMenu
          menu={menu}
          viewport="desktop"
          primaryDomainUrl={header.shop.primaryDomain.url}
          publicStoreDomain={publicStoreDomain}
        />

        {/* Right CTA Actions */}
        <HeaderCtas isLoggedIn={isLoggedIn} cart={cart} />
      </div>
    </header>
  );
}

export function HeaderMenu({menu, primaryDomainUrl, viewport, publicStoreDomain}) {
  const {close} = useAside();
  const menuItems = menu?.items || FALLBACK_HEADER_MENU.items;

  if (viewport === 'mobile') {
    return (
      <nav className="flex flex-col space-y-3 p-4">
        <NavLink
          end
          onClick={close}
          prefetch="intent"
          to="/"
          className={({isActive}) =>
            `text-base font-medium transition-colors ${
              isActive ? 'text-indigo-600 font-bold' : 'text-slate-700 hover:text-indigo-600 dark:text-slate-200'
            }`
          }
        >
          Ana Sayfa
        </NavLink>
        {menuItems.map((item) => {
          if (!item.url) return null;
          const url =
            item.url.includes('myshopify.com') ||
            item.url.includes(publicStoreDomain) ||
            item.url.includes(primaryDomainUrl)
              ? new URL(item.url).pathname
              : item.url;
          return (
            <NavLink
              key={item.id}
              end
              onClick={close}
              prefetch="intent"
              to={url}
              className={({isActive}) =>
                `text-base font-medium transition-colors ${
                  isActive ? 'text-indigo-600 font-bold' : 'text-slate-700 hover:text-indigo-600 dark:text-slate-200'
                }`
              }
            >
              {item.title}
            </NavLink>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="hidden md:flex items-center space-x-8">
      <NavLink
        end
        prefetch="intent"
        to="/"
        className={({isActive}) =>
          `text-sm font-medium transition-colors ${
            isActive ? 'text-indigo-600 font-semibold' : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300'
          }`
        }
      >
        Ana Sayfa
      </NavLink>
      <NavLink
        prefetch="intent"
        to="/collections"
        className={({isActive}) =>
          `text-sm font-medium transition-colors ${
            isActive ? 'text-indigo-600 font-semibold' : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300'
          }`
        }
      >
        Koleksiyonlar
      </NavLink>
      <NavLink
        prefetch="intent"
        to="/about"
        className={({isActive}) =>
          `text-sm font-medium transition-colors ${
            isActive ? 'text-indigo-600 font-semibold' : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300'
          }`
        }
      >
        Hakkımızda
      </NavLink>
      <NavLink
        prefetch="intent"
        to="/contact"
        className={({isActive}) =>
          `text-sm font-medium transition-colors ${
            isActive ? 'text-indigo-600 font-semibold' : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300'
          }`
        }
      >
        İletişim
      </NavLink>
    </nav>
  );
}

function HeaderCtas({isLoggedIn, cart}) {
  return (
    <div className="flex items-center space-x-4">
      <HeaderMenuMobileToggle />
      <SearchToggle />
      <CartToggle cart={cart} />
    </div>
  );
}

function HeaderMenuMobileToggle() {
  const {open} = useAside();
  return (
    <button
      onClick={() => open('mobile')}
      className="md:hidden p-2 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
      aria-label="Menü"
    >
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  );
}

function SearchToggle() {
  const {open} = useAside();
  return (
    <button
      onClick={() => open('search')}
      className="flex items-center gap-1.5 p-2 text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors"
      aria-label="Ara"
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <span className="hidden sm:inline text-sm font-medium">Arama</span>
    </button>
  );
}

function CartBadge({count}) {
  const {open} = useAside();
  const {publish, shop, cart, prevCart} = useAnalytics();

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        open('cart');
        publish('cart_viewed', {
          cart,
          prevCart,
          shop,
          url: window.location.href || '',
        });
      }}
      className="relative flex items-center justify-center rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-indigo-700"
    >
      <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
      Sepet
      <span className="ml-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-indigo-600">
        {count}
      </span>
    </button>
  );
}

function CartToggle({cart}) {
  return (
    <Suspense fallback={<CartBadge count={0} />}>
      <Await resolve={cart}>
        <CartBanner />
      </Await>
    </Suspense>
  );
}

function CartBanner() {
  const originalCart = useAsyncValue();
  const cart = useOptimisticCart(originalCart);
  return <CartBadge count={cart?.totalQuantity ?? 0} />;
}

const FALLBACK_HEADER_MENU = {
  id: 'gid://shopify/Menu/199655587896',
  items: [
    {
      id: 'gid://shopify/MenuItem/1',
      title: 'Koleksiyonlar',
      url: '/collections',
    },
    {
      id: 'gid://shopify/MenuItem/2',
      title: 'Hakkımızda',
      url: '/about',
    },
    {
      id: 'gid://shopify/MenuItem/3',
      title: 'İletişim',
      url: '/contact',
    },
  ],
};
