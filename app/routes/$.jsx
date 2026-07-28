import {Link} from 'react-router';

export async function loader({request}) {
  return new Response(`${new URL(request.url).pathname} bulunamadı`, {
    status: 404,
  });
}

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-4 py-16">
      <div className="space-y-4">
        <span className="text-6xl font-extrabold text-indigo-600 dark:text-indigo-400">404</span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Sayfa Bulunamadı
        </h1>
        <p className="max-w-md mx-auto text-sm text-slate-600 dark:text-slate-400">
          Aradığınız sayfa silinmiş, adı değiştirilmiş veya geçici olarak erişilemiyor olabilir.
        </p>
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-indigo-700 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
