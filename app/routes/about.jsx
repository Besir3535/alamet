import {Link} from 'react-router';

export const meta = () => {
  return [{title: 'Hakkımızda | Shopify Hydrogen Store'}];
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      {/* Title */}
      <div className="text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Hikayemiz & Misyonumuz
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Hakkımızda
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Yenilikçi teknolojiler ve tutku ile geliştirilmiş, kullanıcı odaklı yeni nesil e-ticaret platformumuzla tanışın.
        </p>
      </div>

      {/* Grid Details */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Işık Hızında Performans</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Shopify Hydrogen (React) ve Oxygen kenar ağları (edge network) sayesinde tüm sayfalar mili-saniyeler içinde yüklenir.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Güvenli ve Esnek</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Shopify Storefront API altyapısı ile kart ödemeleri ve kullanıcı verileri uçtan uca yüksek güvenlik standartlarında işlenir.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Mobil Öncelikli Tasarım</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Tailwind CSS ile geliştirilmiş kusursuz responsive arayüz tüm ekran boyutlarına mükemmel uyum sağlar.
          </p>
        </div>
      </div>

      {/* CTA Box */}
      <div className="rounded-3xl bg-slate-900 p-8 text-center text-white sm:p-12 space-y-4">
        <h2 className="text-2xl font-bold sm:text-3xl">Ürünlerimizi Keşfetmeye Hazır Mısınız?</h2>
        <p className="text-slate-400 text-sm sm:text-base">
          En son koleksiyonlarımıza göz atın ve ihtiyacınız olan ürünleri sepetinize ekleyin.
        </p>
        <div className="pt-2">
          <Link
            to="/collections"
            className="inline-block rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-indigo-500 transition-all"
          >
            Koleksiyonlara Göz At &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
