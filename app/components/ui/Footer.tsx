import type { JSX } from "react";
import Link from "next/link";

export default function Footer(): JSX.Element {
  return (
    <footer className="bg-slate-900 text-slate-200 border-t border-slate-800">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-3">

          <div>
            <p className="text-lg font-semibold text-slate-100">BooksApp</p>
            <p className="mt-2 text-sm text-slate-400">
              Tu aplicación web de libros con Next.js y DaisyUI.
            </p>


          </div>

          <div>
            <p className="text-sm font-semibold tracking-wide text-slate-100">Navegación</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link className="text-slate-300 hover:text-blue-400" href="/">
                  Home
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <p className="text-sm font-semibold tracking-wide text-slate-100">Tip</p>
            <p className="mt-3 text-sm text-slate-400">
              Usa el buscador para encontrar tus libros favoritos rápido.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} BooksApp. Todos los derechos reservados.</p>
          <p className="text-slate-500">
            Hecho con <span className="text-yellow-400">♥</span> para lectores.
          </p>
        </div>
      </div>
    </footer>
  );
}
