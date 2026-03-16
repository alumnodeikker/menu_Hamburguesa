"use client"

import { useState } from "react"

export default function MenuPage() {
  const [desplegable, setDesplegable] = useState(false)

  const toggleDesplegable = () => {
    setDesplegable(!desplegable)
  };

  return (
    <div>
      <header className="border-b border-neutral-200 bg-white">
        
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="text-xl font-extrabold tracking-tight">Logo.</div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-900">
            <a className="hover:text-neutral-500" href="#">Inicio</a>
            <a className="hover:text-neutral-500" href="#">Galeria</a>
            <a className="hover:text-neutral-500" href="#">Producto</a>
            <a className="hover:text-neutral-500" href="#">Contactos</a>
          </nav>

          <div className="hidden md:flex items-center gap-4 text-sm text-neutral-900">
            <button className="rounded-full border border-neutral-300 px-4 py-2 hover:bg-neutral-100">
              Buscar
            </button>
            <button className="rounded-full border border-neutral-300 px-4 py-2 hover:bg-neutral-100">
              Carrito
            </button>
          </div>

          <button
            className="flex items-center justify-center p-2 md:hidden"
            onClick={toggleDesplegable}
            aria-label={desplegable ? "Cerrar menu" : "Abrir menu"}
          >
            {desplegable ? (
              <div className="relative w-6 h-6">
                <span className="absolute left-0 top-1/2 w-6 h-0.5 -translate-y-1/2 rotate-45 bg-neutral-900 rounded-full"></span>
                <span className="absolute left-0 top-1/2 w-6 h-0.5 -translate-y-1/2 -rotate-45 bg-neutral-900 rounded-full"></span>
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                <div className="w-6 h-0.5 bg-neutral-900 rounded-full"></div>
                <div className="w-6 h-0.5 bg-neutral-900 rounded-full"></div>
                <div className="w-6 h-0.5 bg-neutral-900 rounded-full"></div>
              </div>
            )}

          </button>
        </div>

        <div className={`md:hidden ${desplegable ? "block" : "hidden"}`}>
          <nav className="flex flex-col gap-3 px-5 pb-5 text-sm font-medium text-neutral-900">
            <a className="hover:text-neutral-500" href="#">Inicio</a>
            <a className="hover:text-neutral-500" href="#">Galeria</a>
            <a className="hover:text-neutral-500" href="#">Producto</a>
            <a className="hover:text-neutral-500" href="#">Contactos</a>
          </nav>
        </div>
      </header>
    </div>
  );
}
