import {Suspense} from 'react';
import {Await, NavLink} from 'react-router';

export function Footer({footer: footerPromise, header, publicStoreDomain}) {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Store Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              {header?.shop?.name || 'Hydrogen Store'}
            </h3>
            <p className="text-sm text-slate-400">
              En güncel Shopify Hydrogen & React teknolojisi ile güçlendirilmiş, yüksek hızlı ve güvenli e-ticaret deneyimi.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Hızlı Bağlantılar
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <NavLink to="/" className="hover:text-white transition-colors">
                  Ana Sayfa
                </NavLink>
              </li>
              <li>
                <NavLink to="/collections" className="hover:text-white transition-colors">
                  Koleksiyonlar
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="hover:text-white transition-colors">
                  Hakkımızda
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="hover:text-white transition-colors">
                  İletişim
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Customer Service / Policies */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Müşteri Hizmetleri
            </h4>
            <Suspense fallback={<div className="mt-4 text-sm text-slate-500">Yükleniyor...</div>}>
              <Await resolve={footerPromise}>
                {(footer) => (
                  <ul className="mt-4 space-y-2 text-sm">
                    {(footer?.menu?.items || FALLBACK_FOOTER_MENU.items).map((item) => {
                      if (!item.url) return null;
                      const url =
                        item.url.includes('myshopify.com') ||
                        item.url.includes(publicStoreDomain) ||
                        item.url.includes(header?.shop?.primaryDomain?.url)
                          ? new URL(item.url).pathname
                          : item.url;
                      return (
                        <li key={item.id}>
                          <NavLink to={url} className="hover:text-white transition-colors">
                            {item.title}
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </Await>
            </Suspense>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Bültenimize Katılın
            </h4>
            <p className="mt-2 text-sm text-slate-400">
              Yeni ürünler ve özel kampanyalardan ilk siz haberdar olun.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="w-full rounded-lg bg-slate-800 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 transition-colors"
              >
                Abone Ol
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {header?.shop?.name || 'Hydrogen Store'}. Tüm hakları saklıdır. Shopify Oxygen & Hydrogen ile üretilmiştir.</p>
        </div>
      </div>
    </footer>
  );
}

const FALLBACK_FOOTER_MENU = {
  id: 'gid://shopify/Menu/199655620664',
  items: [
    {
      id: 'gid://shopify/MenuItem/1',
      title: 'Gizlilik Politikası',
      url: '/policies/privacy-policy',
    },
    {
      id: 'gid://shopify/MenuItem/2',
      title: 'İade Politikası',
      url: '/policies/refund-policy',
    },
    {
      id: 'gid://shopify/MenuItem/3',
      title: 'Kullanım Koşulları',
      url: '/policies/terms-of-service',
    },
  ],
};
