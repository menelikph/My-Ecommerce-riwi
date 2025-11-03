'use client'

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="bg-indigo-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          MyShop - MK
        </Link>

        <nav className="flex items-center gap-4">
          <Link href="/" className="hover:text-indigo-200">Inicio</Link>
          <Link href="/email" className="hover:text-indigo-200">Enviar correo</Link>
          {session ? (
            <>
              <span className="text-sm text-indigo-100">{session.user?.email}</span>
              <button
                onClick={() => signOut()}
                className="bg-indigo-800 hover:bg-indigo-700 px-3 py-1 rounded-lg"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="bg-white text-indigo-700 px-3 py-1 rounded-lg font-semibold hover:bg-indigo-50"
            >
              Iniciar sesión
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
