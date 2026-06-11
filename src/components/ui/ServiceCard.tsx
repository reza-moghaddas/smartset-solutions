import { ElementType } from 'react';
import { Check } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  icon: ElementType;
  id: string;
  imageUrl: string;
}

export default function ServiceCard({ title, description, features, icon: Icon, id, imageUrl }: ServiceCardProps) {
  return (
    <div id={id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 flex flex-col group hover:-translate-y-1">
      {/* Image Header */}
      <div className="relative h-48 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        {/* Floating Icon Over Image */}
        <div className="absolute -bottom-6 left-6 z-20">
          <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
            <Icon className="w-6 h-6" strokeWidth={2} />
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-8 pt-10 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
          <ul className="space-y-3">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-center text-gray-700 text-sm font-medium">
                {/* Replaced raw SVG with Lucide Check Icon */}
                <Check className="w-4 h-4 text-blue-500 mr-2.5 flex-shrink-0" strokeWidth={3} />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-50">
          <a href="#contact" className="inline-flex items-center font-semibold text-blue-600 hover:text-blue-700 group/link">
            Learn More 
            <span className="ml-1.5 transform group-hover/link:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}