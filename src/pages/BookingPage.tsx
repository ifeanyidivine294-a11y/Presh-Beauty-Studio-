import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { BEAUTY_SERVICES, TRAINING_INTEREST_OPTIONS } from '../data/studioData';
import { STUDIO_CONFIG } from '../config/studioConfig';
import {
  BookingCategory,
  BookingRecord,
  LocationMode,
  ServiceId,
} from '../types';

const VALID_SERVICE_IDS: ServiceId[] = ['bridal', 'event', 'gele', 'training'];

function parseServiceParam(raw: string | null): ServiceId {
  if (raw && VALID_SERVICE_IDS.includes(raw as ServiceId)) {
    return raw as ServiceId;
  }
  return 'bridal';
}

export const BookingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const urlService = searchParams.get('service');

  // Gate: do not display the form until START BOOKING is clicked
  const [hasStarted, setHasStarted] = useState(false);

  // Step 1..6 (Step 6 is Review & Submission)
  const [step, setStep] = useState<number>(1);

  // Step 1: Booking Category
  const [bookingCategory, setBookingCategory] = useState<BookingCategory>('Personal Beauty Booking');

  // Step 2: Service Selection (automatically preselected if coming from service link)
  const [serviceId, setServiceId] = useState<ServiceId>(() => parseServiceParam(urlService));

  useEffect(() => {
    if (urlService) {
      setServiceId(parseServiceParam(urlService));
    }
  }, [urlService]);

  // Step 3 (Beauty Appointment): Customer Details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Step 4A: Personal Beauty Questions
  const [purpose, setPurpose] = useState('');
  const [preferredStyle, setPreferredStyle] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [additionalPreferences, setAdditionalPreferences] = useState('');

  // Step 4B: Group / Occasion Questions
  const [occasionType, setOccasionType] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [makeupPeopleCount, setMakeupPeopleCount] = useState('2');
  const [gelePeopleCount, setGelePeopleCount] = useState('0');
  const [servicesRequired, setServicesRequired] = useState<string[]>(['Bridal Makeup']);
  const [preferredArrivalTime, setPreferredArrivalTime] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');

  // Step 5: Service Location (Travel vs Studio Visit)
  const [locationMode, setLocationMode] = useState<LocationMode>('studio');
  const [travelAddress, setTravelAddress] = useState('');
  const [travelCity, setTravelCity] = useState('');
  const [travelState, setTravelState] = useState('Delta State');
  const [travelLandmark, setTravelLandmark] = useState('');
  const [travelDirections, setTravelDirections] = useState('');
  const [travelArrivalTime, setTravelArrivalTime] = useState('');

  const [studioDate, setStudioDate] = useState('');
  const [studioTime, setStudioTime] = useState('10:00');
  const [peopleAttending, setPeopleAttending] = useState('1');

  // Training Application Workflow fields (Steps 3..5 when serviceId === 'training')
  const [residentialAddress, setResidentialAddress] = useState('');
  const [ageRange, setAgeRange] = useState('');
  const [previousExperience, setPreviousExperience] = useState('');
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [trainingInterests, setTrainingInterests] = useState<string[]>(['Basic makeup']);
  const [reasonForLearning, setReasonForLearning] = useState('');
  const [trainingPreference, setTrainingPreference] = useState<
    'Personal Makeup Training' | 'Professional Makeup Training' | 'Both Personal & Professional'
  >('Professional Makeup Training');
  const [preferredStartDate, setPreferredStartDate] = useState('');
  const [referralSource, setReferralSource] = useState('');
  const [hasMakeupKit, setHasMakeupKit] = useState<'Yes' | 'No'>('No');
  const [additionalExpectations, setAdditionalExpectations] = useState('');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(null);

  const isTrainingFlow = serviceId === 'training';
  const selectedServiceObj = BEAUTY_SERVICES.find((s) => s.id === serviceId) || BEAUTY_SERVICES[0];

  const toggleGroupService = (label: string) => {
    setServicesRequired((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const toggleTrainingInterest = (label: string) => {
    setTrainingInterests((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: { [key: string]: string } = {};

    if (targetStep === 3) {
      if (!fullName.trim()) nextErrors.fullName = 'Full name is required.';
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
      if (!phone.trim() || phone.trim().length < 7) {
        nextErrors.phone = 'Please enter a valid phone number.';
      }
      if (isTrainingFlow && !residentialAddress.trim()) {
        nextErrors.residentialAddress = 'Residential address is required.';
      }
    }

    if (targetStep === 4) {
      if (isTrainingFlow) {
        if (!previousExperience.trim()) nextErrors.previousExperience = 'Please describe your previous makeup experience (or write None).';
        if (trainingInterests.length === 0) nextErrors.trainingInterests = 'Please select at least one training interest.';
      } else if (bookingCategory === 'Personal Beauty Booking') {
        if (!purpose.trim()) nextErrors.purpose = 'Please specify the purpose of your booking.';
        if (!preferredStyle.trim()) nextErrors.preferredStyle = 'Please specify your preferred makeup style.';
        if (!preferredDate) nextErrors.preferredDate = 'Please choose a preferred date.';
      } else {
        if (!occasionType.trim()) nextErrors.occasionType = 'Please specify the occasion type.';
        if (!eventDate) nextErrors.eventDate = 'Please select the event date.';
        if (!eventLocation.trim()) nextErrors.eventLocation = 'Please enter the event location.';
        if (!makeupPeopleCount || Number(makeupPeopleCount) < 1) {
          nextErrors.makeupPeopleCount = 'Enter at least 1 person requiring makeup.';
        }
        if (servicesRequired.length === 0) {
          nextErrors.servicesRequired = 'Select at least one service required.';
        }
        if (!preferredArrivalTime.trim()) {
          nextErrors.preferredArrivalTime = 'Please specify your preferred artist arrival time.';
        }
      }
    }

    if (targetStep === 5) {
      if (isTrainingFlow) {
        if (!reasonForLearning.trim()) nextErrors.reasonForLearning = 'Please share your reason for learning.';
        if (!preferredStartDate) nextErrors.preferredStartDate = 'Please select a preferred start date.';
        if (!referralSource.trim()) nextErrors.referralSource = 'Please tell us how you heard about Presh Beauty Studio.';
      } else if (locationMode === 'travel') {
        if (!travelAddress.trim()) nextErrors.travelAddress = 'Street address is required.';
        if (!travelCity.trim()) nextErrors.travelCity = 'City is required.';
        if (!travelState.trim()) nextErrors.travelState = 'State is required.';
        if (!travelLandmark.trim()) nextErrors.travelLandmark = 'Nearest landmark is required.';
        if (!travelDirections.trim()) nextErrors.travelDirections = 'Brief directions are required.';
        if (!travelArrivalTime.trim()) nextErrors.travelArrivalTime = 'Preferred arrival time is required.';
      } else {
        if (!studioDate) nextErrors.studioDate = 'Preferred studio visit date is required.';
        if (!studioTime) {
          nextErrors.studioTime = 'Preferred studio time is required.';
        } else {
          const [hh, mm] = studioTime.split(':').map(Number);
          const mins = hh * 60 + mm;
          if (mins < 8 * 60 || mins > 18 * 60) {
            nextErrors.studioTime = `Please select a time within studio opening hours (${STUDIO_CONFIG.openingHours}).`;
          }
        }
        if (!peopleAttending || Number(peopleAttending) < 1) {
          nextErrors.peopleAttending = 'Enter at least 1 person attending.';
        }
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((prev) => Math.min(6, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitFinal = () => {
    // Re-validate steps 3, 4, and 5 before persisting
    for (const s of [3, 4, 5]) {
      if (!validateStep(s)) {
        setStep(s);
        return;
      }
    }

    const now = new Date();
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const prefix = isTrainingFlow ? 'PBS-TRN' : 'PBS-BK';
    const reference = `${prefix}-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}-${randomDigits}`;

    const record: BookingRecord = {
      reference,
      submittedAt: now.toISOString(),
      status: 'Pending Studio Confirmation',
      flowType: isTrainingFlow ? 'training-application' : 'beauty-appointment',
      bookingCategory,
      serviceId,
      serviceTitle: selectedServiceObj.title,
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
      },
      ...(isTrainingFlow
        ? {
            trainingDetails: {
              residentialAddress: residentialAddress.trim(),
              ageRange: ageRange.trim() || 'Not specified',
              previousExperience: previousExperience.trim(),
              skillLevel,
              trainingInterests,
              reasonForLearning: reasonForLearning.trim(),
              trainingPreference,
              preferredStartDate,
              referralSource: referralSource.trim(),
              hasMakeupKit,
              additionalExpectations: additionalExpectations.trim(),
            },
          }
        : {
            ...(bookingCategory === 'Personal Beauty Booking'
              ? {
                  personalDetails: {
                    purpose: purpose.trim(),
                    preferredStyle: preferredStyle.trim(),
                    preferredDate,
                    additionalPreferences: additionalPreferences.trim(),
                  },
                }
              : {
                  groupDetails: {
                    occasionType: occasionType.trim(),
                    eventDate,
                    eventLocation: eventLocation.trim(),
                    makeupPeopleCount,
                    gelePeopleCount,
                    servicesRequired,
                    preferredArrivalTime: preferredArrivalTime.trim(),
                    additionalRequirements: additionalRequirements.trim(),
                  },
                }),
            locationDetails:
              locationMode === 'travel'
                ? {
                    mode: 'travel',
                    address: travelAddress.trim(),
                    city: travelCity.trim(),
                    state: travelState.trim(),
                    landmark: travelLandmark.trim(),
                    directions: travelDirections.trim(),
                    preferredArrivalTime: travelArrivalTime.trim(),
                  }
                : {
                    mode: 'studio',
                    studioDate,
                    studioTime,
                    peopleAttending,
                  },
          }),
    };

    try {
      const existingRaw = localStorage.getItem('presh_beauty_bookings');
      const existing: BookingRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem('presh_beauty_bookings', JSON.stringify([record, ...existing]));
    } catch {
      // ignore storage errors
    }

    setConfirmedRecord(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetAll = () => {
    setConfirmedRecord(null);
    setHasStarted(false);
    setStep(1);
    setErrors({});
  };

  const stepLabels = isTrainingFlow
    ? [
        '1. Category',
        '2. Service',
        '3. Applicant Details',
        '4. Experience & Interests',
        '5. Goals & Schedule',
        '6. Review',
      ]
    : [
        '1. Category',
        '2. Service',
        '3. Your Details',
        '4. Appointment Details',
        '5. Service Location',
        '6. Review',
      ];

  return (
    <div className="bg-[#FFF7F2] text-[#32101F] min-h-screen">
      {/* Page Banner */}
      <section className="bg-[#350016] text-[#FFFFFF] py-12 sm:py-14 border-b border-[#E8BD70]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2.5">
          <p className="text-xs tracking-[0.24em] uppercase font-medium text-[#E8BD70]">
            {STUDIO_CONFIG.businessName} &middot; {STUDIO_CONFIG.location}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFFFF]">
            Appointment &amp; Training Booking
          </h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        {/* INITIAL GATED SCREEN (Before clicking START BOOKING) */}
        {!hasStarted && !confirmedRecord && (
          <div className="p-8 sm:p-12 rounded-3xl bg-[#FFFFFF] border border-[#350016]/15 text-center space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#490B29]">
              Guided Booking Request
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#350016] leading-tight text-balance">
              Let's Create Your Perfect Beauty Experience.
            </h2>
            <p className="text-sm sm:text-base text-[#32101F]/85 max-w-lg mx-auto leading-relaxed">
              Tell us what you need, and let us help you plan your beauty appointment.
            </p>

            {urlService && (
              <p className="text-xs font-medium text-[#490B29] pt-1">
                Preselected service: <strong className="text-[#350016]">{selectedServiceObj.title}</strong>
              </p>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setHasStarted(true)}
                className="cta-float px-9 py-4 min-h-[48px] rounded-full bg-[#350016] text-[#E8BD70] hover:bg-[#490B29] font-semibold text-sm tracking-wider uppercase transition-colors cursor-pointer"
              >
                START BOOKING
              </button>
            </div>

            <p className="text-xs text-[#32101F]/70">
              Studio Hours: {STUDIO_CONFIG.openingHours} &middot; {STUDIO_CONFIG.pricingNotice}
            </p>
          </div>
        )}

        {/* CONFIRMATION SCREEN AFTER SUBMISSION */}
        {confirmedRecord && (
          <div className="p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#E8BD70] space-y-6 text-center">
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#490B29]">
              Request Logged &middot; Pending Availability Check
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#350016]">
              Thank You, {confirmedRecord.customer.fullName}
            </h2>
            <p className="text-sm text-[#32101F]/90 max-w-lg mx-auto leading-relaxed">
              Your {confirmedRecord.flowType === 'training-application' ? 'training application' : 'booking request'} for{' '}
              <strong>{confirmedRecord.serviceTitle}</strong> has been received. Submitting this form does not automatically confirm an appointment; Presh Beauty Studio will contact you during studio hours ({STUDIO_CONFIG.openingHours}) to confirm availability and pricing.
            </p>

            <div className="p-5 rounded-2xl bg-[#FFF7F2] border border-[#350016]/15 max-w-md mx-auto space-y-2 text-left text-xs sm:text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#490B29]/80">Booking Reference</span>
                <strong className="text-[#350016] tabular-nums">{confirmedRecord.reference}</strong>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#490B29]/80">Service</span>
                <strong className="text-[#350016] text-right">{confirmedRecord.serviceTitle}</strong>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#490B29]/80">Status</span>
                <strong className="text-[#490B29]">{confirmedRecord.status}</strong>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetAll}
                className="px-6 py-3 min-h-[44px] rounded-full border border-[#350016]/30 text-xs font-semibold text-[#350016] hover:bg-[#FFF7F2] cursor-pointer"
              >
                Start Another Request
              </button>
              <Link
                to="/"
                className="px-6 py-3 min-h-[44px] rounded-full bg-[#350016] text-[#E8BD70] text-xs font-semibold inline-flex items-center"
              >
                Return Home
              </Link>
            </div>
          </div>
        )}

        {/* MULTI-STEP WORKFLOW */}
        {hasStarted && !confirmedRecord && (
          <div className="p-6 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#350016]/15 space-y-8">
            
            {/* Step Progress Text Bar */}
            <div className="space-y-3 border-b border-[#350016]/10 pb-5">
              <div className="flex items-center justify-between text-xs font-medium text-[#490B29]">
                <span>{stepLabels[step - 1]}</span>
                <span className="tabular-nums">Step {step} of 6</span>
              </div>
              <div className="grid grid-cols-6 gap-1.5" aria-hidden="true">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-colors ${
                      idx <= step ? 'bg-[#350016]' : 'bg-[#350016]/15'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* STEP 1: Booking Category */}
            {step === 1 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350016]">
                    Select Booking Category
                  </h2>
                  <p className="text-xs sm:text-sm text-[#32101F]/75">
                    Choose whether this appointment is for yourself individually or for an occasion or group.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(['Personal Beauty Booking', 'Occasion / Group Booking'] as BookingCategory[]).map((cat) => {
                    const selected = bookingCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setBookingCategory(cat)}
                        className={`p-5 rounded-2xl border text-left transition-colors cursor-pointer min-h-[96px] ${
                          selected
                            ? 'bg-[#350016] text-[#FFFFFF] border-[#350016]'
                            : 'bg-[#FFF7F2] text-[#32101F] border-[#350016]/20 hover:border-[#350016]'
                        }`}
                      >
                        <p className={`font-serif text-xl font-bold ${selected ? 'text-[#E8BD70]' : 'text-[#350016]'}`}>
                          {cat}
                        </p>
                        <p className={`text-xs mt-1.5 leading-relaxed ${selected ? 'text-[#FFF7F2]/85' : 'text-[#32101F]/75'}`}>
                          {cat === 'Personal Beauty Booking'
                            ? 'Individual bridal, birthday, event makeup, gele styling, or personal training.'
                            : 'Bridal parties, bridesmaids, mothers of the day, and group event bookings.'}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: Service Selection */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350016]">
                    Choose Your Service
                  </h2>
                  <p className="text-xs sm:text-sm text-[#32101F]/75">
                    Selecting Makeup Lessons and Professional Training opens the dedicated training application workflow.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BEAUTY_SERVICES.map((svc) => {
                    const selected = serviceId === svc.id;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => setServiceId(svc.id)}
                        className={`p-5 rounded-2xl border text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#350016] text-[#FFFFFF] border-[#350016]'
                            : 'bg-[#FFF7F2] text-[#32101F] border-[#350016]/20 hover:border-[#350016]'
                        }`}
                      >
                        <p className={`font-serif text-xl font-bold ${selected ? 'text-[#E8BD70]' : 'text-[#350016]'}`}>
                          {svc.title}
                        </p>
                        <p className={`text-xs mt-1.5 leading-relaxed ${selected ? 'text-[#FFF7F2]/85' : 'text-[#32101F]/75'}`}>
                          {svc.shortTagline}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: Customer / Applicant Details */}
            {step === 3 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350016]">
                    {isTrainingFlow ? 'Applicant Information' : 'Your Contact Details'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#32101F]/75">
                    Provide accurate details so the studio can confirm availability with you.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="bk-fullName" className="block text-xs font-medium text-[#32101F] mb-1.5">
                      Full Name (Required)
                    </label>
                    <input
                      id="bk-fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                    />
                    {errors.fullName && <p className="text-xs text-[#9e1c3b] mt-1">{errors.fullName}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bk-email" className="block text-xs font-medium text-[#32101F] mb-1.5">
                        Email (Required)
                      </label>
                      <input
                        id="bk-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                      />
                      {errors.email && <p className="text-xs text-[#9e1c3b] mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="bk-phone" className="block text-xs font-medium text-[#32101F] mb-1.5">
                        Phone Number (Required)
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter phone number"
                        className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                      />
                      {errors.phone && <p className="text-xs text-[#9e1c3b] mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {isTrainingFlow && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="trn-address" className="block text-xs font-medium text-[#32101F] mb-1.5">
                          Residential Address (Required)
                        </label>
                        <input
                          id="trn-address"
                          type="text"
                          value={residentialAddress}
                          onChange={(e) => setResidentialAddress(e.target.value)}
                          placeholder="Street / Town / State"
                          className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                        />
                        {errors.residentialAddress && (
                          <p className="text-xs text-[#9e1c3b] mt-1">{errors.residentialAddress}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="trn-age" className="block text-xs font-medium text-[#32101F] mb-1.5">
                          Age Range (Optional)
                        </label>
                        <select
                          id="trn-age"
                          value={ageRange}
                          onChange={(e) => setAgeRange(e.target.value)}
                          className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                        >
                          <option value="">Prefer not to say</option>
                          <option value="18 - 24">18 - 24</option>
                          <option value="25 - 34">25 - 34</option>
                          <option value="35 - 44">35 - 44</option>
                          <option value="45+">45+</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 4: Conditional Questions (Personal / Group / Training Experience & Interests) */}
            {step === 4 && (
              <div className="space-y-5">
                {isTrainingFlow ? (
                  <>
                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350016]">
                        Experience &amp; Training Interests
                      </h2>
                      <p className="text-xs sm:text-sm text-[#32101F]/75">
                        Tell us about your current skill level and the areas you want to master.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label htmlFor="trn-exp" className="block text-xs font-medium text-[#32101F] mb-1.5">
                          Previous Experience (Required)
                        </label>
                        <input
                          id="trn-exp"
                          type="text"
                          value={previousExperience}
                          onChange={(e) => setPreviousExperience(e.target.value)}
                          placeholder="e.g. None, self-taught everyday makeup, or 6 months assisting"
                          className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                        />
                        {errors.previousExperience && (
                          <p className="text-xs text-[#9e1c3b] mt-1">{errors.previousExperience}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="trn-skill" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Current Skill Level
                          </label>
                          <select
                            id="trn-skill"
                            value={skillLevel}
                            onChange={(e) => setSkillLevel(e.target.value)}
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                          >
                            <option value="Beginner">Beginner (Starting from scratch)</option>
                            <option value="Intermediate">Intermediate (Knows basics)</option>
                            <option value="Refresher / Upgrading">Refresher / Upgrading Skills</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="trn-pref" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Training Preference
                          </label>
                          <select
                            id="trn-pref"
                            value={trainingPreference}
                            onChange={(e) =>
                              setTrainingPreference(
                                e.target.value as
                                  | 'Personal Makeup Training'
                                  | 'Professional Makeup Training'
                                  | 'Both Personal & Professional'
                              )
                            }
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                          >
                            <option value="Personal Makeup Training">Personal Makeup Training</option>
                            <option value="Professional Makeup Training">Professional Makeup Training</option>
                            <option value="Both Personal & Professional">Both Personal &amp; Professional</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-[#32101F] mb-2">
                          Training Interests (Select all that apply)
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {TRAINING_INTEREST_OPTIONS.map((interest) => {
                            const checked = trainingInterests.includes(interest);
                            return (
                              <label
                                key={interest}
                                className={`flex items-center gap-3 px-4 py-3 min-h-[44px] rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                                  checked
                                    ? 'bg-[#350016] text-[#E8BD70] border-[#350016]'
                                    : 'bg-[#FFF7F2] text-[#32101F] border-[#350016]/20'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleTrainingInterest(interest)}
                                  className="accent-[#E8BD70]"
                                />
                                <span>{interest}</span>
                              </label>
                            );
                          })}
                        </div>
                        {errors.trainingInterests && (
                          <p className="text-xs text-[#9e1c3b] mt-1">{errors.trainingInterests}</p>
                        )}
                      </div>
                    </div>
                  </>
                ) : bookingCategory === 'Personal Beauty Booking' ? (
                  <>
                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350016]">
                        Personal Appointment Details
                      </h2>
                      <p className="text-xs sm:text-sm text-[#32101F]/75">
                        Tell us about your occasion and desired look for {selectedServiceObj.title}.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label htmlFor="prs-purpose" className="block text-xs font-medium text-[#32101F] mb-1.5">
                          Purpose of Booking (Required)
                        </label>
                        <input
                          id="prs-purpose"
                          type="text"
                          value={purpose}
                          onChange={(e) => setPurpose(e.target.value)}
                          placeholder="e.g. White wedding, traditional marriage, birthday photoshoot, dinner"
                          className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                        />
                        {errors.purpose && <p className="text-xs text-[#9e1c3b] mt-1">{errors.purpose}</p>}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="prs-style" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Preferred Makeup Style (Required)
                          </label>
                          <input
                            id="prs-style"
                            type="text"
                            value={preferredStyle}
                            onChange={(e) => setPreferredStyle(e.target.value)}
                            placeholder="e.g. Soft natural glam, bold evening, glowing bridal"
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                          />
                          {errors.preferredStyle && <p className="text-xs text-[#9e1c3b] mt-1">{errors.preferredStyle}</p>}
                        </div>

                        <div>
                          <label htmlFor="prs-date" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Preferred Date (Required)
                          </label>
                          <input
                            id="prs-date"
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            value={preferredDate}
                            onChange={(e) => setPreferredDate(e.target.value)}
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                          />
                          {errors.preferredDate && <p className="text-xs text-[#9e1c3b] mt-1">{errors.preferredDate}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="prs-notes" className="block text-xs font-medium text-[#32101F] mb-1.5">
                          Additional Preferences (Optional)
                        </label>
                        <textarea
                          id="prs-notes"
                          rows={3}
                          value={additionalPreferences}
                          onChange={(e) => setAdditionalPreferences(e.target.value)}
                          placeholder="Skin sensitivities, outfit colour, or gele fabric notes"
                          className="w-full px-4 py-3 rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350016]">
                        Occasion &amp; Group Details
                      </h2>
                      <p className="text-xs sm:text-sm text-[#32101F]/75">
                        Help us plan artist timing and headcount for your celebration.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="grp-occasion" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Occasion Type (Required)
                          </label>
                          <input
                            id="grp-occasion"
                            type="text"
                            value={occasionType}
                            onChange={(e) => setOccasionType(e.target.value)}
                            placeholder="e.g. Traditional & White Wedding, Birthday Party"
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                          />
                          {errors.occasionType && <p className="text-xs text-[#9e1c3b] mt-1">{errors.occasionType}</p>}
                        </div>

                        <div>
                          <label htmlFor="grp-date" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Event Date (Required)
                          </label>
                          <input
                            id="grp-date"
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                          />
                          {errors.eventDate && <p className="text-xs text-[#9e1c3b] mt-1">{errors.eventDate}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="grp-location" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Event Location / City (Required)
                          </label>
                          <input
                            id="grp-location"
                            type="text"
                            value={eventLocation}
                            onChange={(e) => setEventLocation(e.target.value)}
                            placeholder="e.g. Asaba, Delta State"
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                          />
                          {errors.eventLocation && <p className="text-xs text-[#9e1c3b] mt-1">{errors.eventLocation}</p>}
                        </div>

                        <div>
                          <label htmlFor="grp-time" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Preferred Artist Arrival Time (Required)
                          </label>
                          <input
                            id="grp-time"
                            type="time"
                            value={preferredArrivalTime}
                            onChange={(e) => setPreferredArrivalTime(e.target.value)}
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                          />
                          {errors.preferredArrivalTime && (
                            <p className="text-xs text-[#9e1c3b] mt-1">{errors.preferredArrivalTime}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="grp-makeupCount" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Number of People Requiring Makeup (Required)
                          </label>
                          <input
                            id="grp-makeupCount"
                            type="number"
                            min="1"
                            value={makeupPeopleCount}
                            onChange={(e) => setMakeupPeopleCount(e.target.value)}
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] tabular-nums"
                          />
                          {errors.makeupPeopleCount && (
                            <p className="text-xs text-[#9e1c3b] mt-1">{errors.makeupPeopleCount}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="grp-geleCount" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Number Requiring Gele
                          </label>
                          <input
                            id="grp-geleCount"
                            type="number"
                            min="0"
                            value={gelePeopleCount}
                            onChange={(e) => setGelePeopleCount(e.target.value)}
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] tabular-nums"
                          />
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-[#32101F] mb-2">
                          Services Required for Group
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {['Bridal Makeup', 'Event Makeup', 'Gele Tying'].map((svcName) => {
                            const checked = servicesRequired.includes(svcName);
                            return (
                              <label
                                key={svcName}
                                className={`flex items-center gap-2.5 px-4 py-3 min-h-[44px] rounded-xl border text-xs font-medium cursor-pointer ${
                                  checked
                                    ? 'bg-[#350016] text-[#E8BD70] border-[#350016]'
                                    : 'bg-[#FFF7F2] text-[#32101F] border-[#350016]/20'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleGroupService(svcName)}
                                  className="accent-[#E8BD70]"
                                />
                                <span>{svcName}</span>
                              </label>
                            );
                          })}
                        </div>
                        {errors.servicesRequired && (
                          <p className="text-xs text-[#9e1c3b] mt-1">{errors.servicesRequired}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="grp-req" className="block text-xs font-medium text-[#32101F] mb-1.5">
                          Additional Requirements (Optional)
                        </label>
                        <textarea
                          id="grp-req"
                          rows={3}
                          value={additionalRequirements}
                          onChange={(e) => setAdditionalRequirements(e.target.value)}
                          placeholder="Touch-up requests, hotel preparation details, or schedule notes"
                          className="w-full px-4 py-3 rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* STEP 5: Service Location (or Training Schedule & Goals) */}
            {step === 5 && (
              <div className="space-y-5">
                {isTrainingFlow ? (
                  <>
                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350016]">
                        Goals, Schedule &amp; Kit Information
                      </h2>
                      <p className="text-xs sm:text-sm text-[#32101F]/75">
                        Complete the final details for your Makeup Lessons &amp; Training application.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label htmlFor="trn-reason" className="block text-xs font-medium text-[#32101F] mb-1.5">
                          Reason for Learning (Required)
                        </label>
                        <textarea
                          id="trn-reason"
                          rows={3}
                          value={reasonForLearning}
                          onChange={(e) => setReasonForLearning(e.target.value)}
                          placeholder="What motivated you to apply for makeup training?"
                          className="w-full px-4 py-3 rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                        />
                        {errors.reasonForLearning && (
                          <p className="text-xs text-[#9e1c3b] mt-1">{errors.reasonForLearning}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="trn-start" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            Preferred Start Date (Required)
                          </label>
                          <input
                            id="trn-start"
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            value={preferredStartDate}
                            onChange={(e) => setPreferredStartDate(e.target.value)}
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                          />
                          {errors.preferredStartDate && (
                            <p className="text-xs text-[#9e1c3b] mt-1">{errors.preferredStartDate}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="trn-referral" className="block text-xs font-medium text-[#32101F] mb-1.5">
                            How Did You Hear About Us? (Required)
                          </label>
                          <input
                            id="trn-referral"
                            type="text"
                            value={referralSource}
                            onChange={(e) => setReferralSource(e.target.value)}
                            placeholder="e.g. Friend referral, Instagram, Walk-in"
                            className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                          />
                          {errors.referralSource && (
                            <p className="text-xs text-[#9e1c3b] mt-1">{errors.referralSource}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-[#32101F] mb-2">
                          Do you currently have a makeup kit?
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          {(['Yes', 'No'] as const).map((ans) => (
                            <button
                              key={ans}
                              type="button"
                              onClick={() => setHasMakeupKit(ans)}
                              className={`py-3 min-h-[44px] rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer ${
                                hasMakeupKit === ans
                                  ? 'bg-[#350016] text-[#E8BD70] border-[#350016]'
                                  : 'bg-[#FFF7F2] text-[#32101F] border-[#350016]/20'
                              }`}
                            >
                              {ans}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="trn-exp-notes" className="block text-xs font-medium text-[#32101F] mb-1.5">
                          Additional Expectations (Optional)
                        </label>
                        <textarea
                          id="trn-exp-notes"
                          rows={2}
                          value={additionalExpectations}
                          onChange={(e) => setAdditionalExpectations(e.target.value)}
                          placeholder="Anything else you want the instructor to know?"
                          className="w-full px-4 py-3 rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F]"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350016]">
                        Service Location
                      </h2>
                      <p className="text-xs sm:text-sm text-[#32101F]/75">
                        Choose whether our artist travels to your location or you visit Presh Beauty Studio in {STUDIO_CONFIG.location}.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setLocationMode('studio');
                          setErrors({});
                        }}
                        className={`p-5 rounded-2xl border text-left cursor-pointer transition-colors ${
                          locationMode === 'studio'
                            ? 'bg-[#350016] text-[#FFFFFF] border-[#350016]'
                            : 'bg-[#FFF7F2] text-[#32101F] border-[#350016]/20'
                        }`}
                      >
                        <p className={`font-serif text-lg font-bold ${locationMode === 'studio' ? 'text-[#E8BD70]' : 'text-[#350016]'}`}>
                          Customer Visits the Studio
                        </p>
                        <p className={`text-xs mt-1 ${locationMode === 'studio' ? 'text-[#FFF7F2]/85' : 'text-[#32101F]/75'}`}>
                          Appointment at our studio in {STUDIO_CONFIG.location}.
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setLocationMode('travel');
                          setErrors({});
                        }}
                        className={`p-5 rounded-2xl border text-left cursor-pointer transition-colors ${
                          locationMode === 'travel'
                            ? 'bg-[#350016] text-[#FFFFFF] border-[#350016]'
                            : 'bg-[#FFF7F2] text-[#32101F] border-[#350016]/20'
                        }`}
                      >
                        <p className={`font-serif text-lg font-bold ${locationMode === 'travel' ? 'text-[#E8BD70]' : 'text-[#350016]'}`}>
                          Artist Travels to Customer
                        </p>
                        <p className={`text-xs mt-1 ${locationMode === 'travel' ? 'text-[#FFF7F2]/85' : 'text-[#32101F]/75'}`}>
                          On-location home, hotel, or venue service.
                        </p>
                      </button>
                    </div>

                    {locationMode === 'studio' ? (
                      <div className="p-5 rounded-2xl bg-[#FFF7F2] border border-[#350016]/15 space-y-4">
                        <p className="text-xs text-[#490B29] font-medium">
                          Studio Location: {STUDIO_CONFIG.studioAddressPlaceholder} &middot; Hours: {STUDIO_CONFIG.openingHours}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label htmlFor="loc-studioDate" className="block text-xs font-medium text-[#32101F] mb-1.5">
                              Preferred Date (Required)
                            </label>
                            <input
                              id="loc-studioDate"
                              type="date"
                              min={new Date().toISOString().split('T')[0]}
                              value={studioDate}
                              onChange={(e) => setStudioDate(e.target.value)}
                              className="w-full px-3.5 py-3 min-h-[44px] rounded-xl bg-[#FFFFFF] border border-[#350016]/25 text-sm text-[#32101F]"
                            />
                            {errors.studioDate && <p className="text-xs text-[#9e1c3b] mt-1">{errors.studioDate}</p>}
                          </div>

                          <div>
                            <label htmlFor="loc-studioTime" className="block text-xs font-medium text-[#32101F] mb-1.5">
                              Preferred Time (8:00 AM - 6:00 PM)
                            </label>
                            <input
                              id="loc-studioTime"
                              type="time"
                              min="08:00"
                              max="18:00"
                              value={studioTime}
                              onChange={(e) => setStudioTime(e.target.value)}
                              className="w-full px-3.5 py-3 min-h-[44px] rounded-xl bg-[#FFFFFF] border border-[#350016]/25 text-sm text-[#32101F]"
                            />
                            {errors.studioTime && <p className="text-xs text-[#9e1c3b] mt-1">{errors.studioTime}</p>}
                          </div>

                          <div>
                            <label htmlFor="loc-people" className="block text-xs font-medium text-[#32101F] mb-1.5">
                              Number of People Attending
                            </label>
                            <input
                              id="loc-people"
                              type="number"
                              min="1"
                              value={peopleAttending}
                              onChange={(e) => setPeopleAttending(e.target.value)}
                              className="w-full px-3.5 py-3 min-h-[44px] rounded-xl bg-[#FFFFFF] border border-[#350016]/25 text-sm text-[#32101F] tabular-nums"
                            />
                            {errors.peopleAttending && (
                              <p className="text-xs text-[#9e1c3b] mt-1">{errors.peopleAttending}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-5 rounded-2xl bg-[#FFF7F2] border border-[#350016]/15 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="sm:col-span-2">
                            <label htmlFor="trv-address" className="block text-xs font-medium text-[#32101F] mb-1.5">
                              Street Address / Hotel / Venue (Required)
                            </label>
                            <input
                              id="trv-address"
                              type="text"
                              value={travelAddress}
                              onChange={(e) => setTravelAddress(e.target.value)}
                              placeholder="Enter full service address"
                              className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFFFFF] border border-[#350016]/25 text-sm text-[#32101F]"
                            />
                            {errors.travelAddress && <p className="text-xs text-[#9e1c3b] mt-1">{errors.travelAddress}</p>}
                          </div>

                          <div>
                            <label htmlFor="trv-city" className="block text-xs font-medium text-[#32101F] mb-1.5">
                              City (Required)
                            </label>
                            <input
                              id="trv-city"
                              type="text"
                              value={travelCity}
                              onChange={(e) => setTravelCity(e.target.value)}
                              placeholder="e.g. Asaba"
                              className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFFFFF] border border-[#350016]/25 text-sm text-[#32101F]"
                            />
                            {errors.travelCity && <p className="text-xs text-[#9e1c3b] mt-1">{errors.travelCity}</p>}
                          </div>

                          <div>
                            <label htmlFor="trv-state" className="block text-xs font-medium text-[#32101F] mb-1.5">
                              State (Required)
                            </label>
                            <input
                              id="trv-state"
                              type="text"
                              value={travelState}
                              onChange={(e) => setTravelState(e.target.value)}
                              placeholder="e.g. Delta State"
                              className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFFFFF] border border-[#350016]/25 text-sm text-[#32101F]"
                            />
                            {errors.travelState && <p className="text-xs text-[#9e1c3b] mt-1">{errors.travelState}</p>}
                          </div>

                          <div>
                            <label htmlFor="trv-landmark" className="block text-xs font-medium text-[#32101F] mb-1.5">
                              Nearest Landmark (Required)
                            </label>
                            <input
                              id="trv-landmark"
                              type="text"
                              value={travelLandmark}
                              onChange={(e) => setTravelLandmark(e.target.value)}
                              placeholder="e.g. Major junction or landmark"
                              className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFFFFF] border border-[#350016]/25 text-sm text-[#32101F]"
                            />
                            {errors.travelLandmark && <p className="text-xs text-[#9e1c3b] mt-1">{errors.travelLandmark}</p>}
                          </div>

                          <div>
                            <label htmlFor="trv-time" className="block text-xs font-medium text-[#32101F] mb-1.5">
                              Preferred Arrival Time (Required)
                            </label>
                            <input
                              id="trv-time"
                              type="time"
                              value={travelArrivalTime}
                              onChange={(e) => setTravelArrivalTime(e.target.value)}
                              className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFFFFF] border border-[#350016]/25 text-sm text-[#32101F]"
                            />
                            {errors.travelArrivalTime && (
                              <p className="text-xs text-[#9e1c3b] mt-1">{errors.travelArrivalTime}</p>
                            )}
                          </div>

                          <div className="sm:col-span-2">
                            <label htmlFor="trv-directions" className="block text-xs font-medium text-[#32101F] mb-1.5">
                              Directions (Required)
                            </label>
                            <textarea
                              id="trv-directions"
                              rows={2}
                              value={travelDirections}
                              onChange={(e) => setTravelDirections(e.target.value)}
                              placeholder="Clear directions from the nearest landmark"
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#350016]/25 text-sm text-[#32101F]"
                            />
                            {errors.travelDirections && (
                              <p className="text-xs text-[#9e1c3b] mt-1">{errors.travelDirections}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* STEP 6: Review & Submission */}
            {step === 6 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350016]">
                    Review Your {isTrainingFlow ? 'Training Application' : 'Booking Request'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#32101F]/75">
                    Verify your responses below. Select Edit on any section if you wish to make changes.
                  </p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  {/* Category & Service */}
                  <div className="p-4 rounded-2xl bg-[#FFF7F2] border border-[#350016]/15 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-semibold text-[#490B29]">Category &amp; Service</p>
                      <p>{bookingCategory}</p>
                      <p className="font-semibold text-[#350016]">{selectedServiceObj.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-3.5 py-1.5 rounded-full border border-[#350016]/25 text-xs font-medium text-[#350016] hover:bg-[#FFFFFF] cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>

                  {/* Customer Details */}
                  <div className="p-4 rounded-2xl bg-[#FFF7F2] border border-[#350016]/15 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-semibold text-[#490B29]">Contact Details</p>
                      <p>{fullName}</p>
                      <p>{email} &middot; {phone}</p>
                      {isTrainingFlow && <p>Address: {residentialAddress}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-3.5 py-1.5 rounded-full border border-[#350016]/25 text-xs font-medium text-[#350016] hover:bg-[#FFFFFF] cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>

                  {/* Conditional Details */}
                  <div className="p-4 rounded-2xl bg-[#FFF7F2] border border-[#350016]/15 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-semibold text-[#490B29]">
                        {isTrainingFlow ? 'Experience & Interests' : 'Appointment Details'}
                      </p>
                      {isTrainingFlow ? (
                        <>
                          <p>Experience: {previousExperience}</p>
                          <p>Level: {skillLevel} &middot; Preference: {trainingPreference}</p>
                          <p>Interests: {trainingInterests.join(', ')}</p>
                        </>
                      ) : bookingCategory === 'Personal Beauty Booking' ? (
                        <>
                          <p>Purpose: {purpose}</p>
                          <p>Style: {preferredStyle}</p>
                          <p>Preferred Date: {preferredDate}</p>
                        </>
                      ) : (
                        <>
                          <p>Occasion: {occasionType} on {eventDate} ({eventLocation})</p>
                          <p>Makeup: {makeupPeopleCount} &middot; Gele: {gelePeopleCount}</p>
                          <p>Services: {servicesRequired.join(', ')}</p>
                          <p>Preferred Arrival Time: {preferredArrivalTime}</p>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="px-3.5 py-1.5 rounded-full border border-[#350016]/25 text-xs font-medium text-[#350016] hover:bg-[#FFFFFF] cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>

                  {/* Location or Schedule */}
                  <div className="p-4 rounded-2xl bg-[#FFF7F2] border border-[#350016]/15 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-semibold text-[#490B29]">
                        {isTrainingFlow ? 'Schedule & Kit' : 'Service Location'}
                      </p>
                      {isTrainingFlow ? (
                        <>
                          <p>Reason: {reasonForLearning}</p>
                          <p>Preferred Start Date: {preferredStartDate} &middot; Has Kit: {hasMakeupKit}</p>
                          <p>Referral: {referralSource}</p>
                        </>
                      ) : locationMode === 'studio' ? (
                        <>
                          <p>Customer Visits Studio ({STUDIO_CONFIG.location})</p>
                          <p>Date: {studioDate} at {studioTime} &middot; Attendees: {peopleAttending}</p>
                        </>
                      ) : (
                        <>
                          <p>Artist Travels to Customer</p>
                          <p>{travelAddress}, {travelCity}, {travelState}</p>
                          <p>Landmark: {travelLandmark} &middot; Arrival: {travelArrivalTime}</p>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(5)}
                      className="px-3.5 py-1.5 rounded-full border border-[#350016]/25 text-xs font-medium text-[#350016] hover:bg-[#FFFFFF] cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step Controls */}
            <div className="pt-4 border-t border-[#350016]/10 flex flex-wrap items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-6 py-3 min-h-[44px] rounded-full border border-[#350016]/30 text-xs sm:text-sm font-semibold text-[#350016] hover:bg-[#FFF7F2] cursor-pointer"
                >
                  Back
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setHasStarted(false)}
                  className="px-5 py-3 min-h-[44px] rounded-full border border-[#350016]/20 text-xs font-medium text-[#32101F]/75 hover:bg-[#FFF7F2] cursor-pointer"
                >
                  Cancel
                </button>
              )}

              {step < 6 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 min-h-[44px] rounded-full bg-[#350016] text-[#E8BD70] hover:bg-[#490B29] font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitFinal}
                  className="cta-float px-8 py-3.5 min-h-[48px] rounded-full bg-[#350016] text-[#E8BD70] hover:bg-[#490B29] font-semibold text-xs sm:text-sm uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Submit Booking Request
                </button>
              )}
            </div>

          </div>
        )}

      </section>
    </div>
  );
};
