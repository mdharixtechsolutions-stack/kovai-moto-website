import { useState, useEffect } from 'react';
import { X, CheckCircle, ArrowRight, MessageSquare, Send, Download, Copy, Check } from 'lucide-react';
import { Bike, DealershipOffer, BIKES } from '../data/bikes';
import { PRODUCT_BROCHURES, ProductBrochure, generateWhatsAppBrochureMessage, buildWhatsAppLink } from '../data/brochures';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedBike?: Bike | null;
  selectedOffer?: DealershipOffer | null;
  selectedBrochure?: ProductBrochure | null;
}

export function EnquiryModal({ isOpen, onClose, selectedBike, selectedOffer, selectedBrochure }: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedModelId, setSelectedModelId] = useState<string>(
    selectedBrochure?.id || PRODUCT_BROCHURES[0].id
  );
  const [enquiryType, setEnquiryType] = useState('On-Road Price Quote & Brochure');
  const [message, setMessage] = useState('');
  const [sendWhatsAppBrochure, setSendWhatsAppBrochure] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dispatchedData, setDispatchedData] = useState<{
    whatsappUrl: string;
    whatsappMessage: string;
    brochure: ProductBrochure;
  } | null>(null);

  useEffect(() => {
    if (selectedBrochure) {
      setSelectedModelId(selectedBrochure.id);
    } else if (selectedBike) {
      // Find matching brochure by brand / name
      const found = PRODUCT_BROCHURES.find(
        (b) =>
          b.modelName.toLowerCase().includes(selectedBike.name.toLowerCase().split(' ')[0]) ||
          selectedBike.name.toLowerCase().includes(b.modelName.toLowerCase().split(' ')[0])
      );
      if (found) setSelectedModelId(found.id);
    }
    if (selectedOffer) {
      setMessage(`Interested in claiming offer: ${selectedOffer.title} (${selectedOffer.code})`);
      setEnquiryType('Claim Showroom Offer');
    }
  }, [selectedBike, selectedOffer, selectedBrochure]);

  if (!isOpen) return null;

  // Active brochure
  const activeBrochure =
    PRODUCT_BROCHURES.find((b) => b.id === selectedModelId) || PRODUCT_BROCHURES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    // Generate WhatsApp Thank You + Brochure message
    const waMessage = generateWhatsAppBrochureMessage(name, activeBrochure, enquiryType);
    const waUrl = buildWhatsAppLink(phone, waMessage);

    // Save to localStorage audit log
    try {
      const existing = JSON.parse(localStorage.getItem('kmb_punched_enquiries') || '[]');
      existing.unshift({
        name,
        phone,
        email,
        model: activeBrochure.modelName,
        brand: activeBrochure.brand,
        enquiryType,
        brochureFile: activeBrochure.brochureFile,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem('kmb_punched_enquiries', JSON.stringify(existing.slice(0, 50)));
    } catch {}

    setDispatchedData({
      whatsappUrl: waUrl,
      whatsappMessage: waMessage,
      brochure: activeBrochure,
    });

    setIsSubmitted(true);

    // Auto-trigger WhatsApp dispatch if checked
    if (sendWhatsAppBrochure) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setCopied(false);
    setDispatchedData(null);
    onClose();
  };

  const handleCopyMessage = () => {
    if (dispatchedData) {
      navigator.clipboard.writeText(dispatchedData.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white border border-[#E5E5E5] rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-[#E5E5E5] flex items-center justify-between bg-[#FAFAFA] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center text-[#C62828]">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-[#111111]">
                {selectedOffer ? 'Claim Dealership Offer' : 'Customer Enquiry & E-Brochure Punch'}
              </h3>
              <p className="text-[11px] text-[#52525B]">
                Instant WhatsApp brochure dispatch from KMB Kovai Motobikes, Coimbatore
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#E4E4E7] hover:bg-[#D4D4D8] text-[#3F3F46] hover:text-[#111111] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto">
          {isSubmitted && dispatchedData ? (
            <div className="py-4 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div>
                <h4 className="font-heading font-bold text-xl text-[#111111]">
                  Enquiry Successfully Punched!
                </h4>
                <p className="text-xs text-[#52525B] max-w-sm mx-auto mt-1 leading-relaxed">
                  Thank you <strong className="text-[#111111]">{name}</strong>. The official product brochure and welcome message are ready to go to your WhatsApp number <strong className="text-[#111111]">{phone}</strong>.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl p-4 text-xs font-mono text-left space-y-2 max-w-sm mx-auto">
                <div className="flex justify-between">
                  <span className="text-[#52525B]">Vehicle:</span>
                  <span className="text-[#111111] font-semibold">{dispatchedData.brochure.modelName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#52525B]">Brochure:</span>
                  <span className="text-emerald-700 font-semibold">{dispatchedData.brochure.fileSize} (Hosted PDF)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#52525B]">WhatsApp:</span>
                  <span className="text-[#111111] font-semibold">{phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#52525B]">Location:</span>
                  <span className="text-[#3F3F46]">Podanur Main Rd, Coimbatore</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 max-w-sm mx-auto pt-2">
                <a
                  href={dispatchedData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send via WhatsApp to {phone}</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={dispatchedData.brochure.brochureFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#111111] text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-[#D4D4D8]"
                  >
                    <Download className="w-3.5 h-3.5 text-[#C62828]" />
                    <span>Download PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="py-2.5 px-3 bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#111111] text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-[#D4D4D8] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#52525B]" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full py-2 text-xs text-[#52525B] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Close &amp; Punch Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Model Selector Row */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                  Select Two-Wheeler Model (16 Available Brochures)
                </label>
                <select
                  value={selectedModelId}
                  onChange={(e) => setSelectedModelId(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded-lg p-2.5 text-[#111111] focus:outline-none focus:border-[#C62828]"
                >
                  {PRODUCT_BROCHURES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.brand} — {b.modelName} ({b.fileSize} PDF)
                    </option>
                  ))}
                </select>
              </div>

              {/* Model Preview Pill */}
              <div className="p-3 bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#52525B] uppercase tracking-wider block">Official Brochure Attached</span>
                  <span className="font-semibold text-[#111111]">{activeBrochure.brand} {activeBrochure.modelName}</span>
                </div>
                <div className="text-right">
                  <span className="font-mono text-[11px] text-emerald-700 font-semibold block">{activeBrochure.fileSize}</span>
                  <span className="text-[10px] text-[#52525B]">{activeBrochure.mileage}</span>
                </div>
              </div>

              {/* Purpose of Enquiry */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1.5 font-semibold">
                  Purpose of Enquiry
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['On-Road Quote', 'Finance & EMI', 'Exchange Offer'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEnquiryType(type)}
                      className={`p-2 rounded-lg text-[11px] font-medium border text-center transition-colors cursor-pointer ${
                        enquiryType === type
                          ? 'bg-[#C62828] text-white border-[#C62828]'
                          : 'bg-[#FAFAFA] text-[#52525B] border-[#D4D4D8] hover:text-[#111111]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & WhatsApp Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded-lg p-2.5 text-[#111111] placeholder-[#71717A] focus:outline-none focus:border-[#C62828]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                    WhatsApp Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded-lg p-2.5 text-[#111111] placeholder-[#71717A] focus:outline-none focus:border-[#C62828]"
                  />
                </div>
              </div>

              {/* Email (Optional) */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded-lg p-2.5 text-[#111111] placeholder-[#71717A] focus:outline-none focus:border-[#C62828]"
                />
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                  Specific Questions / Preferred Color
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Inquiring about exchange value of old scooter, down payment options, etc."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded-lg p-2.5 text-[#111111] placeholder-[#71717A] focus:outline-none focus:border-[#C62828] resize-none"
                />
              </div>

              {/* WhatsApp brochure dispatch checkbox */}
              <label className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5] cursor-pointer">
                <input
                  type="checkbox"
                  checked={sendWhatsAppBrochure}
                  onChange={(e) => setSendWhatsAppBrochure(e.target.checked)}
                  className="mt-0.5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-[11px] text-[#3F3F46]">
                  Send official e-brochure link and personalized Thank You greeting to customer&apos;s WhatsApp immediately upon punching.
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Punch Enquiry &amp; Dispatch to WhatsApp</span>
              </button>

              <div className="text-[10px] text-[#52525B] text-center pt-1 font-mono">
                KMB Kovai Motobikes · 100/100 Podanur Main Rd, Coimbatore · Zero spam guarantee
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
