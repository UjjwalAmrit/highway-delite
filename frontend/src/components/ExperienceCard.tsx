import React from 'react';
import { Link } from 'react-router-dom';
import { Experience } from '../types';

interface ExperienceCardProps {
  experience: Experience;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience }) => {
  return (
    <div className="card overflow-hidden group cursor-pointer">
      <Link to={`/experience/${experience._id}`}>
        <div className="relative h-48 overflow-hidden">
          <img
            src={experience.image}
            alt={experience.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {experience.title}
              </h3>
              <p className="text-sm text-gray-600">{experience.location}</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {experience.description}
          </p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">From</p>
              <p className="text-xl font-bold text-gray-900">₹{experience.price}</p>
            </div>
            <button className="bg-primary hover:bg-primary-dark text-black font-medium px-6 py-2 rounded-lg text-sm transition-colors duration-200">
              View Details
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ExperienceCard;
