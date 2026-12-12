import React, { useState } from 'react';
import { TrendingDown, ArrowRight } from 'lucide-react';

interface RoiCommissionCalculatorProps {
  onOpenContact?: () => void;
}

export const RoiCommissionCalculator: React.FC<RoiCommissionCalculatorProps> = ({ onOpenContact }) => {
  const [totalBeds, setTotalBeds] = useState<number>(30);
  const [avgRate, setAvgRate] = useState<number>(600);
  const [occupancyRate, setOccupancyRate] = useState<number>(75);
  const [otaPercentage, setOtaPercentage] = useState<number>(65);

  // Calculations:
  const monthlyCapacity = totalBeds * 30;
  const monthlyOccupiedNights = Math.round(monthlyCapacity * (occupancyRate / 100));
  const monthlyRevenue = monthlyOccupiedNights * avgRate;
  const otaRevenue = monthlyRevenue * (otaPercentage / 100);
  const monthlyOtaLoss = Math.round(otaRevenue * 0.20);
  const annualOtaLoss = monthlyOtaLoss * 12;
  const directRecoveredMonthly = Math.round(monthlyOtaLoss * 0.40);
  const directRecoveredYearly = directRecoveredMonthly * 12;

  return (
    <section id="calculator" className="py-20 md:py-28 bg-white border-y border-forest/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-20 xl:pl-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest leading-tight">
            How much are OTAs charging your hostel?
          </h2>
          <p className="text-charcoal-400 text-sm sm:text-base mt-2.5 leading-relaxed">
            OTA platforms charge 18% to 25% on every booking. See how much annual revenue you can recover with a direct WhatsApp booking website.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-ivory rounded-2xl p-6 sm:p-8 lg:p-10 border border-forest/10 shadow-soft">
          {/* Sliders Area (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Slider 1: Total Beds */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs sm:text-sm font-semibold text-forest">
                  Total Beds / Capacity
                </label>
                <span className="text-xs sm:text-sm font-bold text-forest bg-white px-2.5 py-0.5 rounded-md border border-forest/10">
                  {totalBeds} Beds
                </span>
              </div>
              <input
                type="range"
                min="8"
                max="120"
                step="2"
                value={totalBeds}
                onChange={(e) => setTotalBeds(Number(e.target.value))}
                className="w-full accent-forest"
              />
              <div className="flex justify-between text-[11px] text-charcoal-400 mt-1">
                <span>8 beds (Boutique)</span>
                <span>60 beds</span>
                <span>120 beds (Hub)</span>
              </div>
            </div>

            {/* Slider 2: Average Bed / Room Price */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs sm:text-sm font-semibold text-forest">
                  Average Price Per Night
                </label>
                <span className="text-xs sm:text-sm font-bold text-forest bg-white px-2.5 py-0.5 rounded-md border border-forest/10">
                  ₹{avgRate} / night
                </span>
              </div>
              <input
                type="range"
                min="350"
                max="2500"
                step="50"
                value={avgRate}
                onChange={(e) => setAvgRate(Number(e.target.value))}
                className="w-full accent-forest"
              />
              <div className="flex justify-between text-[11px] text-charcoal-400 mt-1">
                <span>₹350 (Budget)</span>
                <span>₹1,200 (Standard)</span>
                <span>₹2,500 (Private)</span>
              </div>
            </div>

            {/* Slider 3: Occupancy */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs sm:text-sm font-semibold text-forest">
                  Average Monthly Occupancy
                </label>
                <span className="text-xs sm:text-sm font-bold text-forest bg-white px-2.5 py-0.5 rounded-md border border-forest/10">
                  {occupancyRate}%
                </span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                step="5"
                value={occupancyRate}
                onChange={(e) => setOccupancyRate(Number(e.target.value))}
                className="w-full accent-forest"
              />
              <div className="flex justify-between text-[11px] text-charcoal-400 mt-1">
                <span>30% (Low)</span>
                <span>75% (Healthy)</span>
                <span>100% (Full)</span>
              </div>
            </div>

            {/* Slider 4: OTA Share */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs sm:text-sm font-semibold text-forest">
                  Bookings via OTAs (Booking.com / Hostelworld)
                </label>
                <span className="text-xs sm:text-sm font-bold text-terracotta bg-white px-2.5 py-0.5 rounded-md border border-forest/10">
                  {otaPercentage}% of Bookings
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="95"
                step="5"
                value={otaPercentage}
                onChange={(e) => setOtaPercentage(Number(e.target.value))}
                className="w-full accent-terracotta"
              />
              <div className="flex justify-between text-[11px] text-charcoal-400 mt-1">
                <span>20% (Mostly Direct)</span>
                <span>65% (Heavy reliance)</span>
                <span>95% (Almost all OTA)</span>
              </div>
            </div>
          </div>

          {/* Result Card (5 cols) */}
          <div className="lg:col-span-5 bg-forest text-ivory rounded-xl p-6 sm:p-7 flex flex-col justify-between shadow-elevated border border-forest-600">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-terracotta tracking-wide uppercase mb-2">
                <TrendingDown className="w-4 h-4" />
                <span>Estimated Annual OTA Commission Loss</span>
              </div>
              
              <div className="mt-1 mb-5">
                <p className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
                  ₹{annualOtaLoss.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-sage-200 mt-1">
                  Lost to 20% commission every year (~₹{monthlyOtaLoss.toLocaleString('en-IN')}/mo)
                </p>
              </div>

              <div className="bg-forest-600/60 rounded-xl p-3.5 border border-forest-400/20 space-y-2 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sage-100">Monthly Property Revenue:</span>
                  <span className="font-bold text-white">₹{monthlyRevenue.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sage-100">Direct Savings Potential:</span>
                  <span className="font-bold text-terracotta">+₹{directRecoveredYearly.toLocaleString('en-IN')}/yr</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-forest-400/20">
              <p className="text-xs text-ivory-200 leading-relaxed mb-4">
                A custom Stayscape website pays for itself within <strong className="text-terracotta">10 to 14 days</strong> of direct bookings.
              </p>

              <button
                onClick={onOpenContact}
                className="btn-secondary w-full text-xs sm:text-sm"
              >
                <span>Reclaim Your Revenue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
