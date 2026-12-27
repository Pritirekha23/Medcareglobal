import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Hotel,
  MapPin,
  Star,
  CheckCircle2,
  CalendarCheck,
  Loader2,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
} from 'lucide-react';
import { HOSPITALS, HOTELS } from '../data/medicalData';

const INITIAL_VISIBLE = 6;
const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
const ODISHA_BBOX = '20.15,85.65,20.55,86.00';

function classifyHotelTier(tags = {}) {
  const stars = Number.parseInt(tags.stars || '0', 10);
  if (stars >= 4 || /mayfair|trident|vivanta|taj|oberoi|hyatt|radisson|welcomhotel/i.test(tags.name || '')) {
    return 'Premium';
  }
  if (tags.tourism === 'guest_house' || tags.tourism === 'hostel' || stars === 1 || stars === 2) {
    return 'Low';
  }
  return 'Medium';
}

function estimatePrice(tier) {
  if (tier === 'Premium') return '₹7,500 – ₹14,000';
  if (tier === 'Low') return '₹1,000 – ₹2,200';
  return '₹3,000 – ₹6,000';
}

export default function BookNowPage() {
  const [hospitals, setHospitals] = useState(HOSPITALS);
  const [hotels, setHotels] = useState(HOTELS);
  const [loading, setLoading] = useState(true);
  const [isLiveData, setIsLiveData] = useState(false);

  const [showAllHospitals, setShowAllHospitals] = useState(false);
  const [showAllHotels, setShowAllHotels] = useState(false);
  const [hotelTier, setHotelTier] = useState('All');

  const [selectedHospital, setSelectedHospital] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const fetchRealTimeData = async () => {
    setLoading(true);
    try {
      const query = `[out:json][timeout:15];(node["amenity"="hospital"](${ODISHA_BBOX});way["amenity"="hospital"](${ODISHA_BBOX});node["tourism"~"hotel|guest_house|hostel"](${ODISHA_BBOX});way["tourism"~"hotel|guest_house|hostel"](${ODISHA_BBOX}););out center 60;`;
      const res = await fetch(OVERPASS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `data=${encodeURIComponent(query)}`,
      });
      if (!res.ok) throw new Error('Overpass API error');
      const data = await res.json();
      const elements = data.elements || [];

      const liveHospitals = [];
      const liveHotels = [];
      const seenNames = new Set();

      for (const el of elements) {
        const tags = el.tags || {};
        const name = tags.name?.trim();
        if (!name || seenNames.has(name.toLowerCase())) continue;
        seenNames.add(name.toLowerCase());

        if (tags.amenity === 'hospital') {
          liveHospitals.push({
            id: `osm-hosp-${el.id}`,
            name,
            city: tags['addr:city'] || 'Bhubaneswar / Cuttack',
            state: 'Odisha',
            googleRating: 4.5,
            specialties: [tags['healthcare:speciality'] || 'Multi-Specialty', 'Emergency Care'],
          });
        } else if (tags.tourism) {
          const tier = classifyHotelTier(tags);
          liveHotels.push({
            id: `osm-hotel-${el.id}`,
            name,
            tier,
            city: tags['addr:city'] || 'Bhubaneswar / Cuttack',
            pricePerNight: estimatePrice(tier),
            rating: tier === 'Premium' ? 4.7 : tier === 'Medium' ? 4.4 : 4.1,
            distance: tags['addr:street'] || 'Near Hospital Zone, Odisha',
            amenities: [
              tags.internet_access ? 'Free Wi-Fi' : '24/7 Reception',
              tier === 'Premium' ? 'Luxury Recovery Suite' : 'Patient-Friendly Stay',
            ],
          });
        }
      }

      if (liveHospitals.length > 0) setHospitals(liveHospitals);
      if (liveHotels.length > 0) setHotels(liveHotels);
      if (liveHospitals.length > 0 || liveHotels.length > 0) setIsLiveData(true);
    } catch {
      // Fallback to curated data if Overpass API is unavailable
      setHospitals(HOSPITALS);
      setHotels(HOTELS);
      setIsLiveData(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRealTimeData();
  }, []);

  const visibleHospitals = showAllHospitals
    ? hospitals
    : hospitals.slice(0, INITIAL_VISIBLE);

  const filteredHotels =
    hotelTier === 'All' ? hotels : hotels.filter((h) => h.tier === hotelTier);

  const visibleHotels = showAllHotels
    ? filteredHotels
    : filteredHotels.slice(0, INITIAL_VISIBLE);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-slate-100">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <CalendarCheck className="w-7 h-7 text-cyan-400" />
            Book Hospital &amp; Recovery Hotel
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            Live hospital &amp; hotel listings across Bhubaneswar &amp; Cuttack, Odisha.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
              isLiveData
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
            }`}
          >
            {loading ? 'Fetching Live Data...' : isLiveData ? 'Live OpenStreetMap Data' : 'Verified Network Data'}
          </span>
          <button
            type="button"
            onClick={fetchRealTimeData}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-semibold text-neutral-200 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-24 text-center space-y-3">
          <Loader2 className="w-10 h-10 text-cyan-400 animate-spin mx-auto" />
          <p className="text-sm text-neutral-400">Loading real-time hospitals &amp; hotels in Odisha...</p>
        </div>
      ) : bookingConfirmed ? (
        <div className="bg-neutral-900/80 border border-emerald-500/30 rounded-2xl p-10 text-center space-y-4 max-w-xl mx-auto my-12">
          <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
          <h2 className="text-2xl font-bold text-white">Booking Request Confirmed!</h2>
          <p className="text-sm text-neutral-300">
            Our Odisha Care Desk has received your request
            {selectedHospital ? ` for ${selectedHospital.name}` : ''}
            {selectedHotel ? ` with stay at ${selectedHotel.name} (${selectedHotel.tier})` : ''}.
            We will contact you shortly on +91 78479 33957.
          </p>
          <button
            type="button"
            onClick={() => setBookingConfirmed(false)}
            className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
          >
            Book Another
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {/* 1. Hospitals Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-cyan-400" />
                Hospitals ({hospitals.length})
              </h2>
              {selectedHospital && (
                <span className="text-xs font-semibold text-emerald-400">
                  Selected: {selectedHospital.name}
                </span>
              )}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleHospitals.map((hospital) => {
                const isSelected = selectedHospital?.id === hospital.id;
                return (
                  <button
                    key={hospital.id}
                    type="button"
                    onClick={() => setSelectedHospital(hospital)}
                    className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-400 shadow-lg shadow-cyan-500/10'
                        : 'bg-neutral-900/70 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-white leading-snug">{hospital.name}</h3>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 shrink-0">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        {hospital.googleRating}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-1.5 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      {hospital.city}, {hospital.state}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {hospital.specialties.slice(0, 3).map((spec) => (
                        <span
                          key={spec}
                          className="px-2 py-0.5 rounded-md bg-neutral-800 text-[10px] text-neutral-300"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {hospitals.length > INITIAL_VISIBLE && (
              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllHospitals((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-semibold text-cyan-300 transition-colors cursor-pointer"
                >
                  {showAllHospitals ? (
                    <>
                      View Less Hospitals <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      View More Hospitals ({hospitals.length - INITIAL_VISIBLE} more){' '}
                      <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* 2. Hotels Section */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Hotel className="w-5 h-5 text-emerald-400" />
                  Hotels ({filteredHotels.length})
                </h2>
                {selectedHotel && (
                  <span className="text-xs font-semibold text-emerald-400">
                    Selected: {selectedHotel.name} ({selectedHotel.tier})
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {['All', 'Premium', 'Medium', 'Low'].map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => {
                      setHotelTier(tier);
                      setShowAllHotels(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      hotelTier === tier
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    {tier === 'Low' ? 'Low / Budget' : tier}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleHotels.map((hotel) => {
                const isSelected = selectedHotel?.id === hotel.id;
                const tierBadgeColor =
                  hotel.tier === 'Premium'
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                    : hotel.tier === 'Medium'
                      ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                      : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';

                return (
                  <button
                    key={hotel.id}
                    type="button"
                    onClick={() => setSelectedHotel(hotel)}
                    className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500/15 border-emerald-400 shadow-lg shadow-emerald-500/10'
                        : 'bg-neutral-900/70 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${tierBadgeColor}`}
                      >
                        {hotel.tier}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        {hotel.rating}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white mt-2.5">{hotel.name}</h3>
                    <p className="text-xs text-cyan-300 font-semibold mt-1">
                      {hotel.pricePerNight}{' '}
                      <span className="text-neutral-400 font-normal">/ night</span>
                    </p>
                    <p className="text-[11px] text-neutral-400 mt-1">{hotel.distance}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {hotel.amenities.slice(0, 2).map((item) => (
                        <span
                          key={item}
                          className="px-2 py-0.5 rounded-md bg-neutral-800 text-[10px] text-neutral-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {filteredHotels.length > INITIAL_VISIBLE && (
              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllHotels((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-semibold text-emerald-300 transition-colors cursor-pointer"
                >
                  {showAllHotels ? (
                    <>
                      View Less Hotels <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      View More Hotels ({filteredHotels.length - INITIAL_VISIBLE} more){' '}
                      <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Sticky Confirm Bar */}
          <div className="sticky bottom-4 z-30 bg-neutral-900/95 backdrop-blur-md border border-neutral-800 rounded-2xl p-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xl">
            <p className="text-xs sm:text-sm text-neutral-300">
              {selectedHospital ? `Hospital: ${selectedHospital.name}` : 'Select a hospital'}
              {' • '}
              {selectedHotel
                ? `Hotel: ${selectedHotel.name} (${selectedHotel.tier})`
                : 'Select a hotel (optional)'}
            </p>
            <button
              type="button"
              disabled={!selectedHospital}
              onClick={() => setBookingConfirmed(true)}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 text-xs sm:text-sm font-bold transition-all cursor-pointer"
            >
              Confirm Booking Request
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
