import { AlertCircle, Link } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 px-4">
      <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-8 shadow-sm border border-blue-200">
        <AlertCircle className="w-12 h-12" strokeWidth={1.5} />
      </div>
      <h1 className="text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">404</h1>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Page Not Found</h2>
      <p className="text-gray-500 mb-10 max-w-md text-center text-lg leading-relaxed">
        The smart solution you are looking for does not seem to exist, or it might have been moved.
      </p>       
      <a href="/pages/homepage" className="inline-block bg-gray-900 hover:bg-purple-600 text-white font-medium px-10 py-4 rounded-2xl shadow-xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:-translate-y-1">
          Return to Homepage
      </a>
    </div>
  );
}