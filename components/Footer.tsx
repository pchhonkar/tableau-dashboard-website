export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center text-gray-600 text-sm">
          <p>© {new Date().getFullYear()} Data Insights Dashboard. All rights reserved.</p>
          <p className="mt-1">Built with Next.js and Tableau Public</p>
        </div>
      </div>
    </footer>
  );
}
