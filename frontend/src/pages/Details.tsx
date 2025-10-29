import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loading from '../components/Loading';
import { Experience, TimeSlot } from '../types';
import { experiencesApi } from '../services/api';

const Details: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) {
      fetchExperience();
    }
  }, [id]);

  const fetchExperience = async () => {
    try {
      setLoading(true);
      const response = await experiencesApi.getById(id!);
      setExperience(response.data);
      if (response.data.slots.length > 0) {
        setSelectedDate(response.data.slots[0].date);
      }
    } catch (err) {
      setError('Failed to load experience details.');
      console.error('Error fetching experience:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select a date and time');
      return;
    }

    const selectedSlot = experience?.slots.find(s => s.date === selectedDate);
    const timeSlot = selectedSlot?.times.find(t => t.time === selectedTime);
    const availableSpots = (timeSlot?.available || 0) - (timeSlot?.booked || 0);

    if (availableSpots < quantity) {
      alert(`Only ${availableSpots} spots available`);
      return;
    }

    navigate('/checkout', {
      state: {
        experience,
        selectedDate,
        selectedTime,
        quantity
      }
    });
  };

  if (loading) {
    return <Loading />;
  }

  if (error || !experience) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error || 'Experience not found'}
        </div>
      </div>
    );
  }

  const selectedSlot = experience.slots.find(s => s.date === selectedDate);
  const subtotal = experience.price * quantity;
  const taxes = Math.round(subtotal * 0.06);
  const total = subtotal + taxes;

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Details
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <img
                src={experience.image}
                alt={experience.title}
                className="w-full h-96 object-cover rounded-xl mb-6"
              />

              <h1 className="text-3xl font-bold text-gray-900 mb-2">{experience.title}</h1>
              <p className="text-gray-600 mb-6">{experience.description}</p>

              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Choose date</h2>
                <div className="flex flex-wrap gap-3">
                  {experience.slots.map((slot) => (
                    <button
                      key={slot.date}
                      onClick={() => {
                        setSelectedDate(slot.date);
                        setSelectedTime('');
                      }}
                      className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                        selectedDate === slot.date
                          ? 'bg-primary text-black'
                          : 'bg-white border border-gray-300 text-gray-700 hover:border-primary'
                      }`}
                    >
                      {slot.date}
                    </button>
                  ))}
                </div>
              </div>

              {selectedSlot && (
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Choose time</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {selectedSlot.times.map((timeSlot: TimeSlot) => {
                      const available = timeSlot.available - timeSlot.booked;
                      const isSoldOut = available === 0;

                      return (
                        <button
                          key={timeSlot.time}
                          onClick={() => !isSoldOut && setSelectedTime(timeSlot.time)}
                          disabled={isSoldOut}
                          className={`px-4 py-3 rounded-lg font-medium transition-colors relative ${
                            isSoldOut
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : selectedTime === timeSlot.time
                              ? 'bg-primary text-black'
                              : 'bg-white border border-gray-300 text-gray-700 hover:border-primary'
                          }`}
                        >
                          <div>{timeSlot.time}</div>
                          {!isSoldOut && (
                            <div className="text-xs mt-1">
                              {available} left
                            </div>
                          )}
                          {isSoldOut && (
                            <div className="text-xs mt-1">Sold out</div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-gray-500 mt-3">
                    All times are in IST (GMT +5:30)
                  </p>
                </div>
              )}

              <div className="border-t pt-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
                <p className="text-gray-600">{experience.about}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">Starts at</p>
                <p className="text-3xl font-bold text-gray-900">₹{experience.price}</p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                  >
                    −
                  </button>
                  <span className="text-xl font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="border-t border-b py-4 mb-6 space-y-2">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Taxes</span>
                  <span className="font-semibold">₹{taxes}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-gray-900">₹{total}</span>
              </div>

              <button
                onClick={handleConfirm}
                disabled={!selectedDate || !selectedTime}
                className={`w-full py-4 rounded-lg font-semibold text-base transition-colors ${
                  selectedDate && selectedTime
                    ? 'bg-primary hover:bg-primary-dark text-black'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
