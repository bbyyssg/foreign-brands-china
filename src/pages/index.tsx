import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // AI-powered search functionality will be implemented
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Foreign Brands China Guide</h1>
          <p className="mt-2 text-lg text-gray-600">
            Your comprehensive resource for entering the Chinese e-commerce market
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-extrabold text-white sm:text-5xl">
              Ready to Sell in China?
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-blue-100 mx-auto">
              Learn everything you need to know about cross-border e-commerce, platform selection, 
              compliance, and successful market entry strategies.
            </p>
            <div className="mt-8">
              <Link href="/guides/getting-started" className="inline-block bg-white text-blue-600 px-8 py-3 rounded-md font-medium hover:bg-gray-100">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for guides, platforms, or policies..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-r-md hover:bg-blue-700"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Guides */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Guides</h3>
              <ul className="space-y-2">
                <li><Link href="/guides/getting-started" className="text-blue-600 hover:underline">Getting Started</Link></li>
                <li><Link href="/guides/platform-comparison" className="text-blue-600 hover:underline">Platform Comparison</Link></li>
                <li><Link href="/guides/compliance" className="text-blue-600 hover:underline">Regulatory Compliance</Link></li>
                <li><Link href="/guides/marketing" className="text-blue-600 hover:underline">Marketing Strategies</Link></li>
              </ul>
            </div>

            {/* Case Studies */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Success Stories</h3>
              <ul className="space-y-2">
                <li><Link href="/case-studies/beauty-brand" className="text-blue-600 hover:underline">Beauty Brand Entry</Link></li>
                <li><Link href="/case-studies/pet-supplies" className="text-blue-600 hover:underline">Pet Supplies Success</Link></li>
                <li><Link href="/case-studies/mother-baby" className="text-blue-600 hover:underline">Mother & Baby Products</Link></li>
                <li><Link href="/case-studies/health-supplements" className="text-blue-600 hover:underline">Health Supplements</Link></li>
              </ul>
            </div>

            {/* Resources */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><Link href="/tools/logistics" className="text-blue-600 hover:underline">Logistics Partners</Link></li>
                <li><Link href="/tools/payment" className="text-blue-600 hover:underline">Payment Solutions</Link></li>
                <li><Link href="/tools/localization" className="text-blue-600 hover:underline">Localization Services</Link></li>
                <li><Link href="/policies/updates" className="text-blue-600 hover:underline">Policy Updates</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-300">
            © 2026 Foreign Brands China Guide. AI-powered insights for cross-border success.
          </p>
          <p className="text-center text-gray-400 mt-2 text-sm">
            This site is automatically updated with the latest market information and regulations.
          </p>
        </div>
      </footer>
    </div>
  );
}