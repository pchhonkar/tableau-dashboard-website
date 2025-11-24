export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            About This Project
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              This is a sample student project designed to showcase interactive data visualizations 
              using Tableau Public. The platform provides a clean, professional interface for 
              embedding and presenting data dashboards for research presentations, class projects, 
              or academic demonstrations.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              The website demonstrates best practices in modern web development using Next.js, 
              TypeScript, and Tailwind CSS, while maintaining a simple and accessible user interface 
              suitable for academic environments.
            </p>
          </div>
        </div>

        {/* Professor/Research Info */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Research Information
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Professor: Dr. [Your Professor's Name]
              </h3>
              <p className="text-gray-700">
                Department of [Department Name]<br />
                [University Name]
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Research Focus
              </h3>
              <p className="text-gray-700 leading-relaxed">
                This project serves as a demonstration platform for data visualization and analysis 
                techniques in [Your Field of Study]. The dashboards presented can be used to illustrate 
                key findings, support research arguments, and engage audiences with interactive data 
                exploration.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Purpose
              </h3>
              <p className="text-gray-700 leading-relaxed">
                The primary goal is to provide an accessible, professional platform for showcasing 
                research insights through interactive visualizations. This approach enhances data 
                comprehension and supports evidence-based presentations in academic and professional 
                settings.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Details (Optional) */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            Technical Stack
          </h3>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
              Next.js 14 (App Router)
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
              TypeScript for type safety
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
              Tailwind CSS for styling
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
              Tableau Public for data visualization
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
              Fully responsive and mobile-friendly
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
