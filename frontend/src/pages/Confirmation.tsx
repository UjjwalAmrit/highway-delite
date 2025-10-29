import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Booking } from '../types';

interface ConfirmationState {
  booking: Booking;
}

const Confirmation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as ConfirmationState;

  if (!state || !state.booking) {
    navigate('/');
    return null;
  }

  const { booking } = state;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="card p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-600 mb-8">Your experience has been successfully booked</p>

          <div className="bg-primary bg-opacity-10 border-2 border-primary rounded-lg p-6 mb-6">
            <p className="text-sm text-gray-600 mb-2">Booking ID</p>
            <p className="text-3xl font-bold text-gray-900 tracking-wider">{booking.bookingId}</p>
          </div>

          <div className="space-y-4 mb-8 text-left bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between">
              <span className="text-gray-600">Experience</span>
              <span className="font-semibold text-gray-900">{booking.experienceName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date</span>
              <span className="font-semibold text-gray-900">{booking.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Time</span>
              <span className="font-semibold text-gray-900">{booking.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Quantity</span>
              <span className="font-semibold text-gray-900">{booking.quantity}</span>
            </div>
            <div className="flex justify-between border-t pt-4">
              <span className="text-gray-600">Total Paid</span>
              <span className="font-bold text-gray-900 text-xl">₹{booking.total}</span>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-6">
            A confirmation email has been sent to <span className="font-semibold">{booking.email}</span>
          </p>

          <Link
            to="/"
            className="block w-full bg-primary hover:bg-primary-dark text-black font-semibold py-4 rounded-lg transition-colors"
          >
            Book Another Experience
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
