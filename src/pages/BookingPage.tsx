import { motion, AnimatePresence } from "motion/react";
import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, X, Calendar as CalendarIcon, CalendarRange, Clock } from "lucide-react";

interface MockEvent {
  title: string;
  start: string;
  end: string;
  type: string;
}

const getMockEvents = (day: number, month: number): MockEvent[] => {
  // Determine if this day is booked based on the same logic used in the calendar
  const isBooked = ((day + month) % 7 === 0) || ((day * 3) % 11 === 0);
  
  if (!isBooked) return [];

  if (day % 3 === 0) {
    return [
      { title: "Mitzvah Celebration", start: "10:00", end: "14:00", type: "MITZVAHS + WEDDINGS" },
      { title: "Portrait Session", start: "16:00", end: "17:30", type: "FAMILY" }
    ];
  }
  if (day % 2 === 0) {
    return [
      { title: "Product Shoot", start: "09:00", end: "12:00", type: "PRODUCT" },
      { title: "Newborn Session", start: "13:30", end: "15:00", type: "NEWBORN" }
    ];
  }
  return [
    { title: "Wedding - Full Day", start: "08:00", end: "20:00", type: "MITZVAHS + WEDDINGS" }
  ];
};

const TimeSelector = ({ 
  value, 
  onChange, 
  events, 
  isEndTime = false, 
  startTime 
}: { 
  value: string; 
  onChange: (val: string) => void; 
  events: MockEvent[]; 
  isEndTime?: boolean;
  startTime?: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openUpwards, setOpenUpwards] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => {
    if (!isOpen && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      // approx 200px for max-h-48 + margin
      if (spaceBelow < 210) {
        setOpenUpwards(true);
      } else {
        setOpenUpwards(false);
      }
    }
    setIsOpen(!isOpen);
  };

  const generateSlots = () => {
    const slots = [];
    for (let h = 6; h <= 23; h++) {
      for (let m = 0; m < 60; m += 15) {
        const time = `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
        slots.push(time);
      }
    }
    // Add midnight as the absolute end
    slots.push("24:00");
    return slots;
  };

  const isSlotBooked = (time: string) => {
    const timeVal = parseInt(time.replace(":", ""));
    return events.some(event => {
      const startVal = parseInt(event.start.replace(":", ""));
      const endVal = parseInt(event.end.replace(":", ""));
      return timeVal >= startVal && timeVal < endVal;
    });
  };

  const slots = generateSlots();
  const formatTime = (time: string) => {
    if (!time) return "Select time";
    if (time === "24:00") return "12 AM";
    const [h, m] = time.split(":").map(Number);
    const suffix = h >= 12 ? "PM" : "AM";
    const hour = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${hour}:${m.toString().padStart(2, "0")} ${suffix}`;
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen && containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative w-full" ref={containerRef}>
      <button
        type="button"
        onClick={toggleDropdown}
        className="w-full bg-white border border-soft-beige rounded px-3 py-2 text-xs font-light text-left hover:border-taupe-accent transition-colors flex justify-between items-center"
      >
        <div className="flex items-center gap-2">
          {formatTime(value)}
        </div>
        <Clock size={12} className={`text-gray-400 transition-transform ${isOpen ? "scale-110" : ""}`} />
      </button>

      {isOpen && (
        <div className={`absolute left-0 right-0 ${openUpwards ? "bottom-full mb-1" : "top-full mt-1"} bg-white border border-soft-beige rounded-md shadow-lg z-40 max-h-48 overflow-y-auto custom-scrollbar`}>
          {slots.map((slot) => {
              const slotVal = parseInt(slot.replace(":", ""));
              const booked = isSlotBooked(slot);
              let disabled = false;

              if (isEndTime && startTime) {
                const startVal = parseInt(startTime.replace(":", ""));
                if (slotVal <= startVal) {
                  disabled = true;
                } else {
                  // Find the nearest event that starts at or after our start time
                  const nextEvent = events
                    .filter(e => parseInt(e.start.replace(":", "")) >= startVal)
                    .sort((a, b) => parseInt(a.start.replace(":", "")) - parseInt(b.start.replace(":", "")))[0];
                  
                  if (nextEvent) {
                    const nextEventStartVal = parseInt(nextEvent.start.replace(":", ""));
                    // End time cannot be after the start of the next booking
                    if (slotVal > nextEventStartVal) {
                      disabled = true;
                    }
                  }
                }
              } else {
                disabled = booked;
              }

              return (
                <button
                  key={slot}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    onChange(slot);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-[10px] uppercase tracking-widest transition-colors ${
                    disabled 
                      ? "text-gray-300 bg-gray-50 cursor-not-allowed" 
                      : slot === value 
                        ? "bg-taupe-accent text-white" 
                        : "text-gray-600 hover:bg-taupe-accent/10"
                  }`}
                >
                  {formatTime(slot)}
                </button>
              );
            })}
          </div>
      )}
    </div>
  );
};

const DayAgenda = ({ 
  day, 
  monthName, 
  year, 
  onBack, 
  events, 
  formData, 
  setFormData,
  setErrors
}: { 
  day: number; 
  monthName: string; 
  year: number; 
  onBack: () => void; 
  events: MockEvent[]; 
  formData: any; 
  setFormData: any; 
  setErrors: any;
  key?: React.Key 
}) => {
  const hours = Array.from({ length: 19 }, (_, i) => i + 6); // 6 AM to 12 AM (Midnight)

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-600 hover:text-taupe-accent transition-colors shrink-0"
        >
          <ChevronLeft size={14} />
          Back
        </button>
        <div className="h-px flex-1 bg-soft-beige" />
        <h3 className="font-serif text-xl whitespace-nowrap">
          {monthName} {day}, {year}
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto relative pr-2 md:pr-4 custom-scrollbar" style={{ maxHeight: "300px" }}>
        <div className="flex relative min-h-full pt-4 pb-4">
          {/* Time Labels Column */}
          <div className="w-14 flex-shrink-0 flex flex-col">
            {hours.map((hour) => (
              <div key={hour} className="h-16 relative">
                <span className="absolute -top-1.5 right-3 text-[9px] text-gray-400 uppercase tracking-tighter font-medium leading-none whitespace-nowrap">
                  {hour > 12 ? (hour === 24 ? "12 AM" : `${hour - 12} PM`) : hour === 12 ? "12 PM" : `${hour} AM`}
                </span>
              </div>
            ))}
          </div>

          {/* Lines Column */}
          <div className="flex-1 border-l border-soft-beige relative">
            {hours.map((hour) => (
              <div key={hour} className="h-16 border-t border-soft-beige/30 first:border-t-0" />
            ))}

            {/* Events - Absolutely positioned within the lines column */}
            <div className="absolute inset-0 pointer-events-none">
              {events.map((event, idx) => {
                const startHour = parseInt(event.start.split(":")[0]);
                const startMin = parseInt(event.start.split(":")[1]);
                const endHour = parseInt(event.end.split(":")[0]);
                const endMin = parseInt(event.end.split(":")[1]);
                
                // Adjust calculation for 6 AM start
                const top = (startHour - 6) * 64 + (startMin / 60) * 64;
                const height = ((endHour - startHour) * 64) + ((endMin - startMin) / 60) * 64;

                return (
                  <div 
                    key={idx}
                    className="absolute left-1 right-2 bg-taupe-accent/10 border-l-4 border-taupe-accent p-3 rounded-r-md pointer-events-auto transition-all hover:bg-taupe-accent/20 cursor-default"
                    style={{ top: `${top}px`, height: `${height}px`, zIndex: 10 }}
                  >
                    <p className="text-[10px] font-medium text-taupe-accent uppercase tracking-wider truncate mb-1">
                      {event.title}
                    </p>
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest">
                      {event.start} — {event.end}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-soft-beige bg-linen-white/50 pt-5 px-4 pb-1 rounded-lg">
        <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-4">Request Time Frame</label>
        <div className="flex gap-4">
          <div className="flex-1 flex flex-col gap-1.5">
            <span className="text-[8px] uppercase tracking-[0.2em] text-gray-500 font-medium ml-1">Start</span>
            <TimeSelector 
              value={formData.startTime}
              onChange={(val) => {
                setFormData({ ...formData, startTime: val });
                setErrors(prev => ({ ...prev, timeframe: "" }));
              }}
              events={events}
            />
          </div>
          <div className="flex-1 flex flex-col gap-1.5">
            <span className="text-[8px] uppercase tracking-[0.2em] text-gray-500 font-medium ml-1">End</span>
            <TimeSelector 
              value={formData.endTime}
              onChange={(val) => {
                setFormData({ ...formData, endTime: val });
                setErrors(prev => ({ ...prev, timeframe: "" }));
              }}
              events={events}
              isEndTime
              startTime={formData.startTime}
            />
          </div>
        </div>
        <p className="mt-4 mb-1 text-[9px] text-gray-400 italic leading-relaxed text-center lg:text-left">
          Time frames are requests only and are not guaranteed until officially confirmed via email.
        </p>
      </div>
    </motion.div>
  );
};

export default function BookingPage() {
  const [isMultiDate, setIsMultiDate] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [endDate, setEndDate] = useState<number | null>(null);
  const [detailedDay, setDetailedDay] = useState<number | null>(null);
  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    session: "Select a session",
    otherDescription: "",
    notes: "",
    startTime: "",
    endTime: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const sessionTypes = [
    "FAMILY",
    "NEWBORN",
    "KID PORTRAITS",
    "PARTIES + CAKE SMASH",
    "SHOWERS + BIRTHDAYS",
    "SENIORS + GRADUATES",
    "MITZVAHS + WEDDINGS",
    "SPORTS PHOTOGRAPHY",
    "PRODUCT PHOTOGRAPHY",
    "OTHER"
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startDay = new Date(currentYear, currentMonth, 1).getDay();

  const formatTimeForDisplay = (time: string) => {
    if (!time) return "";
    if (time === "24:00") return "12 AM";
    const [h, m] = time.split(":").map(Number);
    const suffix = h >= 12 ? "PM" : "AM";
    const hour = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${hour}:${m.toString().padStart(2, "0")} ${suffix}`;
  };

  const handleDateClick = (day: number) => {
    // Clear time frame when date is switched
    setFormData(prev => ({ ...prev, startTime: "", endTime: "" }));
    setErrors(prev => ({ ...prev, timeframe: "" }));
    
    if (!isMultiDate) {
      setDetailedDay(day);
      setSelectedDate(day);
      setEndDate(null);
    } else {
      setDetailedDay(null);
      if (!selectedDate || (selectedDate && endDate)) {
        setSelectedDate(day);
        setEndDate(null);
      } else {
        if (day < selectedDate) {
          setSelectedDate(day);
          setEndDate(null);
        } else if (day === selectedDate) {
          setSelectedDate(null);
        } else {
          setEndDate(day);
        }
      }
    }
    setErrors(prev => ({ ...prev, date: "" }));
  };

  const handlePrevMonth = () => {
    const now = new Date();
    const isCurrentMonth = currentYear === now.getFullYear() && currentMonth === now.getMonth();
    
    if (isCurrentMonth) return;

    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
    setSelectedDate(null);
    setDetailedDay(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
    setSelectedDate(null);
    setDetailedDay(null);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!selectedDate) {
      newErrors.date = "Please select a date on the calendar";
    } else if (isMultiDate && !endDate) {
      newErrors.date = "Please select an end date for your range";
    }
    
    if (!formData.name.trim()) newErrors.name = "This field is required";
    if (!formData.email.trim()) newErrors.email = "This field is required";
    if (formData.session === "Select a session") newErrors.session = "This field is required";
    if (formData.session === "OTHER" && !formData.otherDescription.trim()) {
      newErrors.otherDescription = "This field is required";
    }
    
    if (!isMultiDate && (!formData.startTime || !formData.endTime)) {
      newErrors.timeframe = "Please select a time frame";
    }
    
    if (!formData.notes.trim()) newErrors.notes = "This field is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form Submitted:", { ...formData, startDate: selectedDate, endDate });
      alert("Booking request sent successfully!");
    }
  };

  const isDateInRange = (day: number) => {
    if (!isMultiDate || !selectedDate || !endDate) return false;
    return day > selectedDate && day < endDate;
  };

  return (
    <div className="flex flex-col items-center pt-10 pb-20 px-8 max-w-[1200px] mx-auto w-full relative">
      <h1 className="font-serif text-4xl md:text-5xl mb-6">Select a Date</h1>

      <p className="text-center font-light text-on-surface-variant max-w-lg mb-16">
        Browse current availability and select a date to begin your request. For extended sessions, toggle the multi-date option.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
        {/* Calendar Card */}
        <div className="bg-linen-white p-8 md:p-12 border border-soft-beige h-fit min-h-[500px]">
          <AnimatePresence mode="wait">
            {detailedDay && !isMultiDate ? (
              <DayAgenda 
                key="agenda" 
                day={detailedDay} 
                monthName={monthNames[currentMonth]}
                year={currentYear}
                onBack={() => setDetailedDay(null)}
                events={getMockEvents(detailedDay, currentMonth)}
                formData={formData}
                setFormData={setFormData}
                setErrors={setErrors}
              />
            ) : (
              <motion.div 
                key="calendar"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
              >
                <div className="flex justify-between items-center mb-12">
                  <button 
                    onClick={handlePrevMonth}
                    disabled={currentYear === new Date().getFullYear() && currentMonth === new Date().getMonth()}
                    className="p-2 hover:bg-white rounded-full transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <h2 className="font-serif text-2xl">{monthNames[currentMonth]} {currentYear}</h2>
                  <button 
                    onClick={handleNextMonth}
                    className="p-2 hover:bg-white rounded-full transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-y-8 text-center text-[10px] uppercase tracking-widest text-gray-400 mb-6">
                  <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: startDay }).map((_, i) => <div key={`empty-${i}`} />)}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const isSelected = selectedDate === day || endDate === day;
                    const isInRange = isDateInRange(day);
                    
                    const isPast = currentYear === now.getFullYear() && 
                                 currentMonth === now.getMonth() && 
                                 day < now.getDate();

                    return (
                      <button
                        key={day}
                        disabled={isPast}
                        onClick={() => handleDateClick(day)}
                        className={`relative h-12 flex flex-col items-center justify-center transition-all ${
                          isSelected 
                            ? "bg-taupe-accent text-white" 
                            : isInRange
                              ? "bg-taupe-accent/20 text-taupe-accent"
                              : isPast
                                ? "text-gray-300 cursor-not-allowed"
                                : "hover:bg-taupe-accent/10 text-on-surface"
                        }`}
                      >
                        <span className="text-sm font-light z-10">{day}</span>
                        <div className="absolute bottom-1 flex gap-0.5 justify-center">
                          {getMockEvents(day, currentMonth).map((_, idx) => (
                            <span key={idx} className={`w-0.5 h-0.5 rounded-full ${isSelected ? "bg-white/60" : "bg-taupe-accent/40"}`} />
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-12 flex justify-center gap-8 text-[10px] uppercase tracking-widest text-gray-400">
                  <div className="flex items-center gap-2"><span className="w-2 h-2 border border-gray-400" /> Available</div>
                  <div className="flex items-center gap-2"><span className="w-2 h-2 bg-taupe-accent" /> Selected</div>
                  <div className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 rounded-full" /> Booked</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Form Card */}
        <div className="bg-white p-8 md:p-12 md:pb-6 border border-soft-beige flex flex-col h-fit">
          <div className="mb-8 flex justify-between items-end gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2">
                {isMultiDate ? "Selected Range" : "Selected Date"}
              </span>
              <h3 className={`font-serif text-2xl ${errors.date ? "text-red-500" : ""}`}>
                {selectedDate 
                  ? (isMultiDate && endDate 
                      ? `${monthNames[currentMonth]} ${selectedDate} — ${endDate}, ${currentYear}`
                      : `${monthNames[currentMonth]} ${selectedDate}, ${currentYear}`)
                  : "Please select a date"}
              </h3>
              {errors.date && <p className="text-[10px] text-red-500 mt-1 uppercase tracking-wider">{errors.date}</p>}
            </div>

            <div className="flex bg-linen-white p-1 rounded-full border border-soft-beige shrink-0 mb-1">
              <button 
                type="button"
                onClick={() => { setIsMultiDate(false); setSelectedDate(null); setEndDate(null); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9px] uppercase tracking-widest transition-all ${!isMultiDate ? 'bg-taupe-accent text-white shadow-sm' : 'text-gray-400 hover:text-taupe-accent'}`}
              >
                <CalendarIcon size={10} />
                Single
              </button>
              <button 
                type="button"
                onClick={() => { setIsMultiDate(true); setSelectedDate(null); setEndDate(null); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9px] uppercase tracking-widest transition-all ${isMultiDate ? 'bg-taupe-accent text-white shadow-sm' : 'text-gray-400 hover:text-taupe-accent'}`}
              >
                <CalendarRange size={10} />
                Multi
              </button>
            </div>
          </div>

          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400">Full Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Jane Doe" 
                className={`border-b ${errors.name ? "border-red-500" : "border-soft-beige"} pb-2 focus:outline-none focus:border-taupe-accent transition-colors font-light`} 
              />
              {errors.name && <p className="text-[10px] text-red-500 uppercase tracking-wider">{errors.name}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400">Email Address</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="jane@example.com" 
                className={`border-b ${errors.email ? "border-red-500" : "border-soft-beige"} pb-2 focus:outline-none focus:border-taupe-accent transition-colors font-light`} 
              />
              {errors.email && <p className="text-[10px] text-red-500 uppercase tracking-wider">{errors.email}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400">Session Type</label>
              <button
                type="button"
                onClick={() => setIsSessionModalOpen(true)}
                className={`border-b ${errors.session ? "border-red-500 font-medium" : "border-soft-beige"} pb-2 text-left focus:outline-none focus:border-taupe-accent transition-colors font-light text-on-surface`}
              >
                {formData.session}
              </button>
              {errors.session && <p className="text-[10px] text-red-500 uppercase tracking-wider">{errors.session}</p>}
            </div>

            {formData.session === "OTHER" && (
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Please describe your session</label>
                <input 
                  type="text" 
                  value={formData.otherDescription}
                  onChange={(e) => {
                    setFormData({ ...formData, otherDescription: e.target.value });
                    setErrors(prev => ({ ...prev, otherDescription: "" }));
                  }}
                  placeholder="e.g. Fashion shoot, Architecture, etc." 
                  className={`border-b ${errors.otherDescription ? "border-red-500" : "border-soft-beige"} pb-2 focus:outline-none focus:border-taupe-accent transition-colors font-light`} 
                />
                {errors.otherDescription && <p className="text-[10px] text-red-500 uppercase tracking-wider">{errors.otherDescription}</p>}
              </div>
            )}

            {!isMultiDate && (
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Time Frame</label>
                <div className={`border-b ${errors.timeframe ? "border-red-500" : "border-soft-beige"} pb-2 flex justify-between items-center text-[11px] font-light text-on-surface`}>
                  {formData.startTime && formData.endTime ? (
                    <>
                      <span className="flex items-center gap-1.5"><Clock size={10} className="text-taupe-accent" /> {formatTimeForDisplay(formData.startTime)}</span>
                      <span className="text-gray-300">|</span>
                      <span className="flex items-center gap-1.5">{formatTimeForDisplay(formData.endTime)}</span>
                    </>
                  ) : (
                    <span className="text-gray-300 italic">Select a date to choose times</span>
                  )}
                </div>
                {errors.timeframe && <p className="text-[10px] text-red-500 uppercase tracking-wider">{errors.timeframe}</p>}
                <p className="mt-2 text-[8px] text-gray-400 italic leading-tight">
                  Requested time frames are subject to availability and do not guarantee a booking.
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400">Notes / Location Ideas</label>
              <textarea 
                value={formData.notes}
                onChange={(e) => {
                  setFormData({ ...formData, notes: e.target.value });
                  setErrors(prev => ({ ...prev, notes: "" }));
                }}
                placeholder="Tell me a little about what you're looking for..." 
                className={`border ${errors.notes ? "border-red-500" : "border-soft-beige"} p-4 h-32 focus:outline-none focus:border-taupe-accent transition-colors font-light`} 
              />
              {errors.notes && <p className="text-[10px] text-red-500 uppercase tracking-wider">{errors.notes}</p>}
            </div>

            <motion.button 
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-taupe-accent text-white py-4 uppercase tracking-widest text-xs transition-all font-sans"
            >
              Send Message
            </motion.button>
            <div className="-mt-2 flex flex-col items-center">
              <p className="text-center text-[10px] text-gray-400 py-1.5">No payment required at this time.</p>
              <p className="text-center text-[11px] text-gray-500 italic px-6 md:px-10 leading-relaxed border-t border-soft-beige/30 pt-3">
                Selected dates and times are requests only. I’ll review your details personally and reach out to finalize our session.
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Session Selection Modal */}
      <AnimatePresence>
        {isSessionModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSessionModalOpen(false)}
              className="fixed inset-0 bg-black/40 z-[100] backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-white p-8 z-[101] shadow-2xl border border-soft-beige"
            >
              <div className="flex justify-between items-center mb-8 border-b border-soft-beige pb-4">
                <h2 className="font-serif text-2xl tracking-widest uppercase">Session Types</h2>
                <button 
                  onClick={() => setIsSessionModalOpen(false)}
                  className="p-2 hover:bg-linen-white rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto pr-2">
                {sessionTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setFormData({ ...formData, session: type });
                      setIsSessionModalOpen(false);
                      setErrors({ ...errors, session: "" });
                    }}
                    className={`text-left py-4 px-6 text-xs tracking-widest uppercase hover:bg-linen-white transition-all ${
                      formData.session === type ? "bg-taupe-accent/10 text-taupe-accent font-medium border-l-2 border-taupe-accent" : "text-gray-500"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
