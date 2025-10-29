import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import ExperienceCard from '../components/ExperienceCard';
import Loading from '../components/Loading';
import { Experience } from '../types';
import { experiencesApi } from '../services/api';

const Home: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [filteredExperiences, setFilteredExperiences] = useState<Experience[]>([]); // ✅ NEW
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // ✅ Fetch all experiences once when page loads
  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await experiencesApi.getAll();
      setExperiences(response.data);
      setFilteredExperiences(response.data); // ✅ Keep an unfiltered copy
    } catch (err) {
      setError('Failed to load experiences. Please try again.');
      console.error('Error fetching experiences:', err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle search locally
  const handleSearch = (query: string) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setFilteredExperiences(experiences); // Show all again if input is empty
      return;
    }

    const lower = query.toLowerCase();
    const filtered = experiences.filter(
      (exp) =>
        exp.title.toLowerCase().includes(lower) ||
        exp.description.toLowerCase().includes(lower)
    );
    setFilteredExperiences(filtered);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar onSearch={handleSearch} />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {filteredExperiences.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {searchQuery
                ? `No experiences found for "${searchQuery}"`
                : 'No experiences available at the moment.'}
            </p>
          </div>
        ) : (
          <>
            {searchQuery && (
              <p className="text-gray-600 mb-4">
                Found {filteredExperiences.length} experience
                {filteredExperiences.length !== 1 ? 's' : ''}
                {searchQuery && ` for "${searchQuery}"`}
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredExperiences.map((experience) => (
                <ExperienceCard key={experience._id} experience={experience} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
