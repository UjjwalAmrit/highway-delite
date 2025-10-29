import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Experience } from '../types';
import { bookingsApi, promoApi } from '../services/api';

interface CheckoutState {
  experience: Experience;
  selectedDate: string;
  selectedTime: string;
  quantity: number;
}

const Checkout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as CheckoutState;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [applyingPromo, setApplyingPromo] = useState(false);

  if (!state || !state.experience) {
    navigate('/');
    return null;
  }

  const { experience, selectedDate, selectedTime, quantity } = state;
  const subtotal = experience.price * quantity;
  const afterDiscount = subtotal - discount;
  const taxes = Math.round(afterDiscount * 0.06);
  const total = afterDiscount + taxes;

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      setPromoError('Please enter a promo code');
      return;
    }

    try {
      setApplyingPromo(true);
      setPromoError('');
      setPromoSuccess('');
      const response = await promoApi.validate(promoCode, subtotal);
      setDiscount(response.data.discount);
      setPromoSuccess(`Promo code applied! You saved ₹${response.data.discount}`);
    } catch (err: any) {
      setPromoError(err.response?.data?.message || 'Invalid promo code');
      setDiscount(0);
    } finally {
      setApplyingPromo(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreedToTerms) {
      alert('Please agree to the terms and safety policy');
      return;
    }

    try {
      setLoading(true);
      const bookingData = {
        experienceId: experience._id,
        fullName,
        email,
        date: selectedDate,
        time: selectedTime,
        quantity,
        promoCode: promoCode || undefined
      };

      const response = await bookingsApi.create(bookingData);
      navigate('/confirmation', {
        state: { booking: response.data }
      });
    } catch (err: any) {
      alert(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Checkout
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="card p-6 space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                  Full name
                </label>
                <input
                  type="text"
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your name"
                  required
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="promoCode" className="block text-sm font-medium text-gray-700 mb-2">
                  Promo code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="promoCode"
                    value={promoCode}
                    onChange={(e) => {
                      setPromoCode(e.target.value);
                      setPromoError('');
                      setPromoSuccess('');
                    }}
                    placeholder=""
                    className="input-field"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    disabled={applyingPromo}
                    className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-medium transition-colors disabled:bg-gray-400"
                  >
                    {applyingPromo ? 'Applying...' : 'Apply'}
                  </button>
                </div>
                {promoError && <p className="text-red-600 text-sm mt-2">{promoError}</p>}
                {promoSuccess && <p className="text-green-600 text-sm mt-2">{promoSuccess}</p>}
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="w-4 h-4 mt-1 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label htmlFor="terms" className="ml-3 text-sm text-gray-600">
                  I agree to the terms and safety policy
                </label>
              </div>

              <button
                type="submit"
                disabled={loading || !agreedToTerms}
                className={`w-full py-4 rounded-lg font-semibold text-base transition-colors ${
                  loading || !agreedToTerms
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-primary hover:bg-primary-dark text-black'
                }`}
              >
                {loading ? 'Processing...' : 'Pay and Confirm'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="card p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Experience</p>
                <p className="font-semibold text-gray-900">{experience.title}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Date</p>
                <p className="font-semibold text-gray-900">{selectedDate}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Time</p>
                <p className="font-semibold text-gray-900">{selectedTime}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Qty</p>
                <p className="font-semibold text-gray-900">{quantity}</p>
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-semibold">-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-700">
                  <span>Taxes</span>
                  <span className="font-semibold">₹{taxes}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-gray-900">₹{total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
