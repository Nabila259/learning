 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-black text-white relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-gray-200">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="tel:+1234567890" className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-gray-200">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="mailto:info@dmarketing.com" className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-gray-200">✉️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-black to-gray-800"
      >
        <h1 className="text-5xl font-extrabold mb-4">Digital Marketing Agency 🚀</h1>
        <p className="text-lg max-w-2xl mb-6 text-gray-300">
          Grow your business with smart marketing strategies. We bring creativity, analytics, and innovation together.
        </p>
        <a
          href="#services"
          className="bg-white text-black px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-200 transition"
        >
          Get Started
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Services</h2>
          <p className="text-gray-400 mb-12">Comprehensive marketing solutions for every business.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-900 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📱 Social Media Marketing</h3>
              <p>Boost your presence on Facebook, Instagram, and more.</p>
            </div>
            <div className="p-6 bg-gray-900 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">💻 SEO Optimization</h3>
              <p>Rank higher on Google and get discovered faster.</p>
            </div>
            <div className="p-6 bg-gray-900 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📧 Email Campaigns</h3>
              <p>Engage your audience with powerful email marketing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="py-20 px-6 bg-gray-950">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Case Studies</h2>
          <p className="text-gray-400 mb-12">Success stories from our clients.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-900 rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">📈 E-Commerce Growth</h3>
              <p className="text-gray-400">Increased traffic by 200% through SEO and ads.</p>
            </div>
            <div className="p-6 bg-gray-900 rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🎯 Targeted Ads</h3>
              <p className="text-gray-400">Achieved 5x ROI with social media campaigns.</p>
            </div>
            <div className="p-6 bg-gray-900 rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🌐 Global Reach</h3>
              <p className="text-gray-400">Expanded client’s market to international levels.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            We are a team of digital marketing professionals passionate about growing businesses with modern strategies and creativity.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 bg-gray-900 rounded-xl shadow-md w-64">
              🚀 <h3 className="font-semibold mt-2">Innovative</h3>
            </div>
            <div className="p-6 bg-gray-900 rounded-xl shadow-md w-64">
              📊 <h3 className="font-semibold mt-2">Data-Driven</h3>
            </div>
            <div className="p-6 bg-gray-900 rounded-xl shadow-md w-64">
              🌍 <h3 className="font-semibold mt-2">Global Vision</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-400 mb-8">Let’s build your brand together.</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@dmarketing.com" className="text-white">info@dmarketing.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-white">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border border-gray-700 bg-black text-white p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border border-gray-700 bg-black text-white p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border border-gray-700 bg-black text-white p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-white text-black py-3 px-6 rounded-full hover:bg-gray-200 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-500 py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Digital Marketing Agency. All rights reserved.</p>
        <p>📧 info@dmarketing.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
