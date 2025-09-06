import { Link } from "react-router-dom";

/*
  Navbar: هدر اصلی سایت؛
  - از <header> استفاده کردیم (semantic)
  - <nav aria-label="Main navigation"> برای دسترسی‌پذیری (screen readers)
  - کلاس‌های Tailwind برای layout و responsive
*/

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* لوگو — لینک به صفحه اصلی */}
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="MyShop logo" className="h-8 w-auto" />
          <span className="font-bold text-lg text-gray-800">MyShop</span>
        </Link>

        {/* منوی اصلی؛ در موبایل مخفی میشه (md:flex) */}
        <nav aria-label="Main navigation" className="hidden md:flex gap-6 items-center">
          <Link to="/products" className="text-gray-600 hover:text-gray-900">محصولات</Link>
          <Link to="/categories" className="text-gray-600 hover:text-gray-900">دسته‌ها</Link>
          <Link to="/offers" className="text-gray-600 hover:text-gray-900">تخفیف‌ها</Link>
        </nav>

        {/* اکشن‌ها: سبد خرید و ورود */}
        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative inline-flex items-center">
            {/* آیکون سبد (نمونه SVG) */}
            <svg aria-hidden="true" className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            <span className="sr-only">مشاهده سبد خرید</span>
            {/* نشانگر تعداد آیتم */}
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
          </Link>

          <Link to="/login" className="px-3 py-1 rounded-md text-sm bg-gray-800 text-white">ورود</Link>
        </div>

        {/* دکمه منو برای موبایل */}
        <button className="md:hidden ml-3" aria-label="Open menu">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </button>
      </div>
    </header>
  );
}
