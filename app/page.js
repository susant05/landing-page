import FeaturesSection from "./components/FeaturesSection";

export default function Home() {
  return (
    <main>
      <div className="min-h-screen bg-white text-gray-900">

        {/* ---------------------- HERO SECTION ---------------------- */}
        <section className="flex flex-col items-center justify-center text-center py-32 px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Elevate Your <span className="text-blue-600">Digital Presence</span>
          </h1>
          <p className="mt-6 max-w-2xl text-gray-600 text-lg md:text-xl">
            A next-gen platform crafted for speed, precision, and premium user experience.
            Unlock the full potential of your brand with world-class UI excellence.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition duration-200 shadow-md">
              Get Started
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-xl font-medium hover:bg-gray-100 transition duration-200">
              Learn More
            </button>
          </div>
        </section>

        {/* ---------------------- FEATURES SECTION ---------------------- */}
        <section className="py-28 bg-gray-50 px-6">
          <h2 className="text-4xl font-bold text-center">Premium Features</h2>
          <p className="text-center text-gray-600 mt-3 max-w-xl mx-auto">
            Hand-crafted UI blocks designed for seamless scalability.
          </p>

          <div className="mt-16 grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <div className="p-8 bg-white rounded-3xl shadow-sm hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold">Lightning-Fast</h3>
              <p className="mt-3 text-gray-600">
                Ultra-optimized rendering ensures unmatched performance and speed.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-white rounded-3xl shadow-sm hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold">Pixel Perfect</h3>
              <p className="mt-3 text-gray-600">
                Crafted with precision to deliver flawlessly responsive interfaces.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-white rounded-3xl shadow-sm hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold">AI-Powered</h3>
              <p className="mt-3 text-gray-600">
                Integrated with Vercel v0 for rapid component generation.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------- TESTIMONIALS SECTION ---------------------- */}
        <section className="py-28 px-6">
          <h2 className="text-4xl font-bold text-center">Loved by Professionals</h2>
          <p className="text-center text-gray-600 mt-3 max-w-xl mx-auto">
            Hear what industry experts say about our premium platform.
          </p>

          <div className="mt-16 grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            <div className="p-8 border rounded-3xl shadow-sm bg-white hover:shadow-xl transition duration-300">
              <p className="text-gray-700 italic">
                "A complete game-changer. My workflow is twice as fast now!"
              </p>
              <h4 className="mt-4 font-semibold">Rahul S.</h4>
              <p className="text-sm text-gray-500">UI Designer</p>
            </div>

            <div className="p-8 border rounded-3xl shadow-sm bg-white hover:shadow-xl transition duration-300">
              <p className="text-gray-700 italic">
                "Premium UI quality. This is how modern websites should be built."
              </p>
              <h4 className="mt-4 font-semibold">Meera K.</h4>
              <p className="text-sm text-gray-500">Frontend Developer</p>
            </div>

            <div className="p-8 border rounded-3xl shadow-sm bg-white hover:shadow-xl transition duration-300">
              <p className="text-gray-700 italic">
                "The Vercel v0 integration makes development insanely fast. Love it!"
              </p>
              <h4 className="mt-4 font-semibold">Arjun V.</h4>
              <p className="text-sm text-gray-500">Product Engineer</p>
            </div>
          </div>
        </section>

        {/* ---------------------- PRICING SECTION ---------------------- */}
        <section className="py-28 bg-gray-50 px-6">
          <h2 className="text-4xl font-bold text-center">Simple, Transparent Pricing</h2>
          <p className="text-center text-gray-600 mt-3 max-w-xl mx-auto">
            Choose the plan that fits your needs. No hidden charges.
          </p>

          <div className="mt-16 grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {/* Basic */}
            <div className="p-8 bg-white border rounded-3xl shadow-sm hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold">Starter</h3>
              <p className="mt-2 text-gray-600">Perfect for beginners</p>
              <p className="mt-6 text-4xl font-bold">₹0</p>
              <button className="mt-6 px-6 py-3 border rounded-xl w-full hover:bg-gray-100 transition duration-200">
                Get Started
              </button>
            </div>

            {/* Pro */}
            <div className="p-8 bg-white border-2 border-blue-600 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300">
              <h3 className="text-2xl font-semibold text-blue-600">Professional</h3>
              <p className="mt-2 text-gray-600">Best for serious creators</p>
              <p className="mt-6 text-4xl font-bold">₹999</p>
              <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl w-full hover:bg-blue-700 transition duration-200">
                Choose Plan
              </button>
            </div>

            {/* Enterprise */}
            <div className="p-8 bg-white border rounded-3xl shadow-sm hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold">Enterprise</h3>
              <p className="mt-2 text-gray-600">For large teams</p>
              <p className="mt-6 text-4xl font-bold">₹4999</p>
              <button className="mt-6 px-6 py-3 border rounded-xl w-full hover:bg-gray-100 transition duration-200">
                Contact Sales
              </button>
            </div>
          </div>
        </section>

        {/* ---------------------- FOOTER ---------------------- */}
        <footer className="py-10 text-center text-gray-500 border-t">
          © 2025 Sushant UI. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
