import { X, Plus, Trash2, ArrowRight } from 'lucide-react';
import { Bike } from '../data/bikes';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparisonList: Bike[];
  allBikes: Bike[];
  onRemoveBike: (bikeId: string) => void;
  onAddBike: (bike: Bike) => void;
  onSelectBike: (bike: Bike) => void;
  onClearAll: () => void;
}

export function CompareModal({
  isOpen,
  onClose,
  comparisonList,
  allBikes,
  onRemoveBike,
  onAddBike,
  onSelectBike,
  onClearAll,
}: CompareModalProps) {
  if (!isOpen) return null;

  const availableBikesToAdd = allBikes.filter(
    (b) => !comparisonList.some((cb) => cb.id === b.id)
  );

  const specRows = [
    { label: 'Ex-Showroom Price', key: 'priceDisplay', highlight: true },
    { label: 'Est. On-Road Price', key: 'onRoad', format: (b: Bike) => `₹ ${(b.onRoadPriceEst / 100000).toFixed(2)} Lakh` },
    { label: 'Engine Displacement', key: 'engineCc', format: (b: Bike) => `${b.engineCc} cc` },
    { label: 'Maximum Power', key: 'power' },
    { label: 'Peak Torque', key: 'torque' },
    { label: 'Claimed Mileage', key: 'mileage' },
    { label: 'Top Speed', key: 'topSpeed' },
    { label: 'Kerb Weight', key: 'kerbWeight' },
    { label: 'Fuel Tank Capacity', key: 'fuelCapacity' },
    { label: 'Transmission', key: 'transmission' },
    { label: 'Brakes & ABS', key: 'brakes' },
    { label: 'Seat Height', key: 'seatHeight' },
    { label: 'Fuel Type', key: 'fuelType' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-6xl bg-white border border-[#E5E5E5] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#E5E5E5] flex items-center justify-between bg-[#FAFAFA]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#C62828] font-bold">
              KMB Side-By-Side Comparison
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#111111] font-heading mt-0.5">
              Compare Scooters &amp; Bikes ({comparisonList.length} of 3)
            </h3>
          </div>

          <div className="flex items-center gap-3">
            {comparisonList.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs text-[#52525B] hover:text-[#111111] transition-colors px-2 py-1 cursor-pointer"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-[#E4E4E7] hover:bg-[#D4D4D8] text-[#3F3F46] hover:text-[#111111] transition-colors cursor-pointer"
              aria-label="Close comparison modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Comparison Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {comparisonList.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-[#52525B] text-sm mb-4">No motorcycles selected for comparison yet.</p>
              <p className="text-xs text-[#71717A] mb-6">Select up to 3 bikes from the collection or use the selector below.</p>
              {availableBikesToAdd.length > 0 && (
                <div className="max-w-sm mx-auto">
                  <select
                    onChange={(e) => {
                      const found = allBikes.find((b) => b.id === e.target.value);
                      if (found) onAddBike(found);
                    }}
                    defaultValue=""
                    className="w-full p-2.5 bg-[#FAFAFA] border border-[#D4D4D8] rounded text-[#111111] text-xs"
                  >
                    <option value="" disabled>Select a bike to add...</option>
                    {availableBikesToAdd.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.brand} {b.name} ({b.priceDisplay})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[650px]">
                {/* Table Header: Bike Cards */}
                <thead>
                  <tr className="border-b border-[#E5E5E5]">
                    <th className="p-3 text-xs text-[#52525B] uppercase tracking-wider w-1/4 align-bottom pb-6">
                      Specification
                    </th>
                    {comparisonList.map((bike) => (
                      <th key={bike.id} className="p-3 w-1/4 align-top">
                        <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg p-3.5 relative group">
                          <button
                            onClick={() => onRemoveBike(bike.id)}
                            className="absolute top-2 right-2 p-1 text-[#71717A] hover:text-[#C62828] transition-colors rounded"
                            title="Remove from comparison"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <div className="aspect-[16/10] bg-[#F4F4F5] rounded overflow-hidden mb-2.5">
                            <img
                              src={bike.image}
                              alt={bike.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          <div className="text-[10px] uppercase font-bold text-[#52525B] tracking-wider">
                            {bike.brand}
                          </div>
                          <div className="font-heading font-bold text-sm text-[#111111] truncate">
                            {bike.name}
                          </div>
                          <div className="font-heading font-extrabold text-sm text-[#111111] tabular-nums mt-1">
                            {bike.priceDisplay}
                          </div>

                          <button
                            onClick={() => {
                              onSelectBike(bike);
                              onClose();
                            }}
                            className="mt-3 w-full py-1.5 px-2 bg-[#111111] hover:bg-[#C62828] text-white text-[11px] font-semibold uppercase tracking-wider rounded transition-colors text-center"
                          >
                            Full Details
                          </button>
                        </div>
                      </th>
                    ))}

                    {/* Empty Slot if less than 3 */}
                    {comparisonList.length < 3 && (
                      <th className="p-3 w-1/4 align-top">
                        <div className="bg-[#FAFAFA] border border-dashed border-[#D4D4D8] rounded-lg p-6 text-center h-full flex flex-col items-center justify-center min-h-[220px]">
                          <Plus className="w-8 h-8 text-[#A1A1AA] mb-2" />
                          <span className="text-xs font-semibold text-[#52525B] block mb-3">Add Another Bike</span>
                          <select
                            onChange={(e) => {
                              const found = allBikes.find((b) => b.id === e.target.value);
                              if (found) onAddBike(found);
                            }}
                            defaultValue=""
                            className="w-full p-2 bg-white border border-[#D4D4D8] rounded text-[#111111] text-xs cursor-pointer focus:outline-none focus:border-[#C62828]"
                          >
                            <option value="" disabled>Choose motorcycle...</option>
                            {availableBikesToAdd.map((b) => (
                              <option key={b.id} value={b.id}>
                                {b.brand} {b.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </th>
                    )}
                  </tr>
                </thead>

                {/* Table Body Specs */}
                <tbody className="divide-y divide-[#E5E5E5] text-xs">
                  {specRows.map((row) => (
                    <tr key={row.key} className="hover:bg-[#FAFAFA] transition-colors">
                      <td className="p-3 text-[#52525B] font-medium tracking-tight">
                        {row.label}
                      </td>
                      {comparisonList.map((bike) => {
                        const val = row.format ? row.format(bike) : (bike as any)[row.key];
                        return (
                          <td
                            key={bike.id}
                            className={`p-3 text-[#111111] font-medium tabular-nums ${
                              row.highlight ? 'font-bold text-sm text-[#111111]' : ''
                            }`}
                          >
                            {val}
                          </td>
                        );
                      })}
                      {comparisonList.length < 3 && <td className="p-3 text-[#A1A1AA]">—</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-[#E5E5E5] bg-[#FAFAFA] flex items-center justify-between text-xs">
          <span className="text-[#52525B]">
            Prices are ex-showroom benchmarks. On-road estimates include RTO, road tax, and insurance.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#111111] hover:bg-[#27272A] text-white font-semibold rounded text-xs transition-colors"
          >
            Close Comparison
          </button>
        </div>

      </div>
    </div>
  );
}
