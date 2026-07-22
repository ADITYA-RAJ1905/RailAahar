import { Link } from "react-router-dom";

function Home()  {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-100 backdrop-blur-sm sticky top-0 bg-white/80 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#0B3C5D] flex items-center justify-center text-white font-bold text-lg shadow-md">
            R
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">Rail Aahar</h1>
            <p className="text-xs text-slate-500">Food on the go</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-[#0B3C5D] transition">Home</a>
          <a href="#" className="hover:text-[#0B3C5D] transition">How it Works</a>
          <a href="#" className="hover:text-[#0B3C5D] transition">Vendors</a>
          <a href="#" className="hover:text-[#0B3C5D] transition">Contact</a>
        </div>

        <Link to="/login">
        <button className="bg-[#FFC857] px-5 py-2 rounded-xl font-semibold">
          Login
        </button>
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative px-8 md:px-20 py-20 md:py-28">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFC857]/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#0B3C5D]/10 blur-3xl rounded-full"></div>

        <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#0B3C5D]/10 text-[#0B3C5D] px-4 py-2 rounded-full text-sm font-medium mb-6">
              🚆 Smart Food Delivery for Railway Passengers
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
              Fresh Food
              <span className="text-[#0B3C5D]"> During </span>
              Your Train Journey
            </h1>

            <p className="mt-7 text-lg text-slate-600 leading-relaxed max-w-xl">
              Order food from nearby station vendors while travelling.
              Get delivery directly to your seat, train gate, or platform.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/cart">
  <button className="bg-[#0B3C5D] hover:bg-[#082c45] transition text-white px-7 py-4 rounded-2xl font-semibold shadow-xl">
    Go to Cart
  </button>
</Link>

              <button className="border border-slate-300 hover:border-[#FFC857] hover:bg-[#FFF6DD] transition px-7 py-4 rounded-2xl font-semibold">
                Explore Vendors
              </button>
            </div>

            <div className="mt-10 flex items-center gap-8 text-sm text-slate-500">
              <div>
                <h2 className="font-bold text-2xl text-black">100+</h2>
                <p>Stations</p>
              </div>
              <div>
                <h2 className="font-bold text-2xl text-black">500+</h2>
                <p>Vendors</p>
              </div>
              <div>
                <h2 className="font-bold text-2xl text-black">24/7</h2>
                <p>Support</p>
              </div>
            </div>
          </div>

          {/* Right Side Card */}
          <div className="relative">
            <div className="bg-white border border-slate-100 shadow-2xl rounded-[32px] p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-xl">Upcoming Station</h3>
                  <p className="text-slate-500 text-sm">New Delhi Junction</p>
                </div>
                <div className="bg-[#FFC857] px-4 py-2 rounded-xl font-semibold">
                  12 mins
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between hover:scale-[1.02] transition">
                  <div>
                    <h4 className="font-semibold">Veg Thali</h4>
                    <p className="text-sm text-slate-500">Hot & Fresh Meal</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹120</p>
                    <button className="mt-1 bg-[#0B3C5D] text-white px-3 py-1 rounded-lg text-sm">
                      Add
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between hover:scale-[1.02] transition">
                  <div>
                    <h4 className="font-semibold">Paneer Roll</h4>
                    <p className="text-sm text-slate-500">Quick Snack</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹80</p>
                    <button className="mt-1 bg-[#0B3C5D] text-white px-3 py-1 rounded-lg text-sm">
                      Add
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between hover:scale-[1.02] transition">
                  <div>
                    <h4 className="font-semibold">Cold Coffee</h4>
                    <p className="text-sm text-slate-500">Refreshing Beverage</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹60</p>
                    <button className="mt-1 bg-[#0B3C5D] text-white px-3 py-1 rounded-lg text-sm">
                      Add
                    </button>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 bg-[#FFC857] hover:brightness-105 transition py-4 rounded-2xl font-bold text-lg shadow-lg">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-8 md:px-20 py-24 bg-slate-50">
        <div className="text-center mb-16">
          <p className="text-[#0B3C5D] font-semibold uppercase tracking-widest text-sm">
            Features
          </p>
          <h2 className="text-4xl md:text-5xl font-black mt-3">
            Designed for Smart Railway Travel
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-2 transition-all duration-300">
            <div className="text-4xl mb-5">🍱</div>
            <h3 className="font-bold text-2xl mb-3">Fresh Meals</h3>
            <p className="text-slate-600 leading-relaxed">
              Choose from nearby station vendors and enjoy hot meals during your journey.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-2 transition-all duration-300">
            <div className="text-4xl mb-5">🚉</div>
            <h3 className="font-bold text-2xl mb-3">Station Delivery</h3>
            <p className="text-slate-600 leading-relaxed">
              Get food delivered at your seat, train gate, or collect it from the platform.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-2 transition-all duration-300">
            <div className="text-4xl mb-5">⚡</div>
            <h3 className="font-bold text-2xl mb-3">Fast Ordering</h3>
            <p className="text-slate-600 leading-relaxed">
              Real-time order tracking with quick and seamless payment integration.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 md:px-20 py-24">
        <div className="bg-[#0B3C5D] rounded-[40px] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#FFC857]/20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black leading-tight max-w-4xl mx-auto">
              Make Railway Food Ordering Modern.
            </h2>

            <p className="mt-6 text-lg text-slate-200 max-w-2xl mx-auto">
              Built for passengers, vendors, and smoother train journeys across India.
            </p>

            <button className="mt-10 bg-[#FFC857] text-black hover:scale-105 transition-all duration-300 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl">
              Start Your Journey
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 px-8 md:px-20 py-10 flex flex-col md:flex-row justify-between gap-6 text-sm text-slate-500">
        <div>
          <h3 className="font-bold text-lg text-black">Rail Aahar</h3>
          <p className="mt-2">Smart food ordering for railway passengers.</p>
        </div>

        <div className="flex gap-8">
          <a href="#" className="hover:text-black">Privacy</a>
          <a href="#" className="hover:text-black">Terms</a>
          <a href="#" className="hover:text-black">Support</a>
        </div>
      </footer>
    </div>
  )
}

export default Home;