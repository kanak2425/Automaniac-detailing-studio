import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Phone, Calendar, Car, Shield, Send } from 'lucide-react';
import { SERVICES_DATA, BUSINESS_INFO } from '../data/detailingData';
import { BookingFormData } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    email: '',
    vehicleMakeModel: '',
    vehicleType: 'sedan',
    serviceId: initialServiceId || SERVICES_DATA[0].id,
    preferredDate: '',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialServiceId) {
      setFormData((prev) => ({ ...prev, serviceId: initialServiceId }));
    }
  }, [initialServiceId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      id="booking-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
      onClick={handleResetAndClose}
    >
      <div
        className="relative max-w-xl w-full bg-[#0A0A0A] border border-white/10 rounded-sm overflow-hidden shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#050505]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              STUDIO APPOINTMENT
            </span>
            <h3 className="text-xl font-bold text-white font-heading uppercase tracking-tight">
              Book Your Detail
            </h3>
          </div>
          <button
            id="booking-modal-close-btn"
            onClick={handleResetAndClose}
            className="p-2 rounded-sm text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body or Success State */}
        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-black border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto shadow-lg shadow-[#D4AF37]/10">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-white font-heading uppercase tracking-tight">
                Detail Request Received
              </h4>
              <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed font-light">
                Thank you, <span className="font-semibold text-white">{formData.name}</span>. Our studio team in Brampton will contact you at <span className="font-semibold text-white">{formData.phone}</span> shortly to confirm your booking time and inspect your vehicle's requirements.
              </p>

              <div className="p-5 rounded-sm bg-black/60 border border-white/10 text-left max-w-sm mx-auto text-xs space-y-2 text-white/80">
                <div className="flex justify-between">
                  <span className="text-white/40">Selected Service:</span>
                  <span className="font-semibold text-[#D4AF37]">
                    {SERVICES_DATA.find((s) => s.id === formData.serviceId)?.title}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Vehicle:</span>
                  <span className="font-semibold text-white">
                    {formData.vehicleMakeModel || 'Standard Vehicle'}
                  </span>
                </div>
                {formData.preferredDate && (
                  <div className="flex justify-between">
                    <span className="text-white/40">Requested Date:</span>
                    <span className="font-semibold text-white">
                      {formData.preferredDate}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-sm text-[11px] font-bold uppercase tracking-widest text-black bg-[#D4AF37] hover:bg-white transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Studio Now</span>
                </a>
                <button
                  onClick={handleResetAndClose}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-sm text-[11px] font-bold uppercase tracking-widest text-white/80 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Service Selection */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-2">
                  1. Select Primary Service
                </label>
                <select
                  id="booking-service-select"
                  value={formData.serviceId}
                  onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                  className="w-full px-4 py-3 rounded-sm bg-black border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37] transition-colors"
                  required
                >
                  {SERVICES_DATA.map((srv) => (
                    <option key={srv.id} value={srv.id} className="bg-black text-white">
                      {srv.title} — {srv.tag}
                    </option>
                  ))}
                </select>
              </div>

              {/* Vehicle Type Selection */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-2">
                  2. Vehicle Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'sedan', label: 'Sedan / Coupe' },
                    { id: 'suv', label: 'SUV / Crossover' },
                    { id: 'truck', label: 'Truck / Van' },
                    { id: 'exotic', label: 'Exotic / Sports' },
                  ].map((vType) => (
                    <button
                      type="button"
                      key={vType.id}
                      onClick={() => setFormData({ ...formData, vehicleType: vType.id as any })}
                      className={`p-2.5 text-center rounded-sm text-[11px] font-semibold border transition-all cursor-pointer ${
                        formData.vehicleType === vType.id
                          ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-bold'
                          : 'bg-black text-white/60 border-white/10 hover:border-white/20'
                      }`}
                    >
                      {vType.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Make & Model + Preferred Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5">
                    Vehicle Year / Make / Model
                  </label>
                  <input
                    type="text"
                    id="booking-vehicle-input"
                    value={formData.vehicleMakeModel}
                    onChange={(e) => setFormData({ ...formData, vehicleMakeModel: e.target.value })}
                    placeholder="e.g. 2023 Porsche Macan"
                    className="w-full px-4 py-2.5 rounded-sm bg-black border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37] placeholder:text-white/30"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="booking-date-input"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-sm bg-black border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37] text-white/90"
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="booking-name-input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-4 py-2.5 rounded-sm bg-black border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37] placeholder:text-white/30"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="booking-phone-input"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(647) 000-0000"
                    className="w-full px-4 py-2.5 rounded-sm bg-black border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37] placeholder:text-white/30"
                    required
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5">
                  Specific Concerns / Notes (Optional)
                </label>
                <textarea
                  id="booking-notes-input"
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Swirl marks on hood, pet hair in back row, interest in 3-year ceramic coating..."
                  className="w-full px-4 py-2.5 rounded-sm bg-black border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37] placeholder:text-white/30 resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-3">
                <button
                  type="submit"
                  id="booking-submit-btn"
                  className="w-full py-4 rounded-sm text-[12px] font-bold uppercase tracking-widest text-black bg-[#D4AF37] hover:bg-white active:scale-[0.98] transition-all shadow-xl flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>CONFIRM & SUBMIT REQUEST</span>
                </button>
                <p className="text-[11px] text-white/40 text-center mt-3 font-light">
                  No payment required now. We will verify schedule and vehicle condition upon drop-off.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

