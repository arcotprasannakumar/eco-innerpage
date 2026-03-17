function Icon({ children, className, label }) {
  return (
    <span
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children}
    </span>
  );
}

function UserIcon({ className }) {
  return (
    <Icon className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 20.25a7.5 7.5 0 0115 0" />
      </svg>
    </Icon>
  );
}

function HeartIcon({ className }) {
  return (
    <Icon className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.687-4.5-1.94 0-3.606 1.126-4.313 2.733C11.293 4.876 9.627 3.75 7.687 3.75 5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    </Icon>
  );
}

function CartIcon({ className }) {
  return (
    <Icon className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.5l2.25 13.5h12.75l2.25-9H6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
    </Icon>
  );
}

function SearchIcon({ className }) {
  return (
    <Icon className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.2-5.2" />
      </svg>
    </Icon>
  );
}

function Navbar() {
  return (
    <header id="site-header" className="sticky top-0 z-50 w-full">
      <div className="shadow-sm ring-1 ring-slate-200/60 bg-white/55 backdrop-blur-xl">
        <div className="bg-slate-900/70 text-white text-sm backdrop-blur-xl">
          <div className="flex justify-between items-center py-1 px-4 sm:px-6 lg:px-10">
            <div className="flex gap-6">
            <p>📞 +91 987654321</p>
            <p>✉ support@electro.com</p>
          </div>
          <div className="flex gap-6">
            <p className="cursor-pointer hover:text-gray-300">English</p>
            <p className="cursor-pointer hover:text-gray-300">INR</p>
            <p className="cursor-pointer hover:text-gray-300">Login / Register</p>
          </div>
          </div>
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-between border-b border-slate-200/60">
          <h1 className="text-3xl font-bold text-blue-600">Electronics</h1>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-full flex items-center gap-2 hover:bg-blue-700">
            ☰ All Categories
          </button>

          <div className="hidden md:flex w-[40%] rounded-full overflow-hidden ring-1 ring-slate-200 bg-white/70 backdrop-blur">
            <input
              type="text"
              placeholder="Search for products"
              className="w-full px-5 py-2 outline-none bg-transparent placeholder:text-slate-400"
            />
            <button className="bg-blue-600 text-white px-5 flex items-center justify-center" type="button">
              <SearchIcon />
            </button>
          </div>

          <div className="flex items-center gap-4 text-xl">
            <UserIcon className="cursor-pointer text-slate-800 hover:text-blue-600" />
            <HeartIcon className="cursor-pointer text-slate-800 hover:text-blue-600" />
            <div className="bg-slate-900 text-white p-3 rounded-full cursor-pointer hover:scale-110 transition">
              <CartIcon />
            </div>
          </div>
        </div>

        <div className="w-full bg-white/45 backdrop-blur-xl px-4 sm:px-6 lg:px-10 py-2 flex gap-8 font-medium text-slate-800">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">Shop</a>
          <a href="#" className="hover:text-blue-600">Categories</a>
          <a href="#" className="hover:text-blue-600">Deals</a>
          <a href="#" className="hover:text-blue-600">Blog</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
