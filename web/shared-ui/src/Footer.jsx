export default function Footer({ brand = 'Lumina' }) {
  return (
    <footer id="contact" className="bg-emerald-900 text-emerald-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold text-white">{brand}</p>
          <p className="mt-2 max-w-xs text-sm">LED display walls, designed and built in our own factory.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Products</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li>Indoor video walls</li><li>Outdoor billboards</li><li>Rental screens</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Contact</p>
          <p className="mt-2 text-sm">Surat, Gujarat, India</p>
          <p className="text-sm">hello@lumina.example</p>
        </div>
      </div>
      <p className="border-t border-emerald-700 py-4 text-center text-xs">© {new Date().getFullYear()} {brand}. All rights reserved.</p>
    </footer>
  );
}
