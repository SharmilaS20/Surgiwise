'use client';

import React, { useState, useMemo } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { Appointment } from '@/types/surgiwise';
import {
  Calendar,
  Clock,
  Video,
  MapPin,
  User,
  Plus,
  CalendarCheck2,
  CalendarX2,
  Share2,
  X,
  CheckCircle2,
  Mic,
  MicOff,
  VideoOff,
  PhoneOff,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

export default function PatientAppointmentsPage() {
  const {
    activePatient,
    appointments,
    scheduleAppointment,
    rescheduleAppointment,
    cancelAppointment,
    currentOrg,
    showToast
  } = useSurgiWise();

  // Modals state
  const [rescheduleTarget, setRescheduleTarget] = useState<Appointment | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Appointment | null>(null);
  const [telehealthRoomTarget, setTelehealthRoomTarget] = useState<Appointment | null>(null);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  // Reschedule form
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('10:00 AM');

  // Book new appointment form
  const [bookType, setBookType] = useState('Post-Operative Recovery Check-in');
  const [bookDate, setBookDate] = useState('');
  const [bookTime, setBookTime] = useState('11:30 AM');
  const [bookDoctor, setBookDoctor] = useState(activePatient?.attendingDoctorName || 'Attending Surgeon');
  const [bookIsTelehealth, setBookIsTelehealth] = useState(false);
  const [bookNotes, setBookNotes] = useState('');

  // Simulated Telehealth Video Call Controls
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);

  // Filter appointments strictly for this patient and hospital tenant
  const patientAppointments = useMemo(() => {
    if (!activePatient) return [];
    return appointments.filter(
      apt => apt.orgId === currentOrg.id && apt.patientId === activePatient.id
    );
  }, [appointments, activePatient, currentOrg.id]);

  const upcomingAppointments = patientAppointments.filter(apt => apt.status !== 'cancelled');
  const cancelledAppointments = patientAppointments.filter(apt => apt.status === 'cancelled');

  const handleConfirmReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleTarget || !rescheduleDate) {
      showToast('Action Required', 'Please pick a new date for your consultation.', 'error');
      return;
    }
    rescheduleAppointment(rescheduleTarget.id, rescheduleDate, rescheduleTime);
    setRescheduleTarget(null);
    setRescheduleDate('');
  };

  const handleConfirmCancel = () => {
    if (!cancelTarget) return;
    cancelAppointment(cancelTarget.id);
    setCancelTarget(null);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookDate) {
      showToast('Action Required', 'Please select an appointment date.', 'error');
      return;
    }
    if (!activePatient) return;

    scheduleAppointment({
      patientId: activePatient.id,
      patientName: activePatient.name,
      providerName: bookDoctor,
      providerRole: 'Attending Care Team',
      type: bookType,
      date: bookDate,
      time: bookTime,
      location: bookIsTelehealth ? 'Encrypted SurgiWise Virtual Room' : `${currentOrg.name} Clinic Suite`,
      isTelehealth: bookIsTelehealth
    });

    setIsBookModalOpen(false);
    setBookDate('');
    setBookNotes('');
    showToast('Consultation Booked', 'Consultation booked successfully!', 'success');
  };

  const handleAddToCalendar = (apt: Appointment) => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//SurgiWise//Clinical Appointment//EN
BEGIN:VEVENT
SUMMARY:${apt.type} - ${apt.providerName}
DESCRIPTION:${apt.type} at ${apt.location} with ${apt.providerName} (${currentOrg.name})
LOCATION:${apt.location}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SurgiWise_Appt_${apt.date}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('Calendar Exported', `Calendar event (.ics) downloaded for ${apt.type}`, 'success');
  };

  if (!activePatient) {
    return (
      <div className="py-12 text-center text-slate-500">
        No active patient profile loaded. Please select a hospital from the top bar.
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
              {currentOrg.name} Scheduling
            </span>
            <span className="text-xs text-slate-400">Post-Op Consultations</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
            Care Team Appointments
          </h1>
          <p className="text-sm text-slate-500">
            Manage your post-surgical follow-ups, physical therapy sessions, and video telehealth consultations.
          </p>
        </div>

        <button
          onClick={() => {
            setBookDoctor(activePatient.attendingDoctorName);
            setIsBookModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-all whitespace-nowrap self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Book Consultation
        </button>
      </div>

      {/* Quick Summary Pill Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700">
            <CalendarCheck2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-lg font-bold text-slate-900">{upcomingAppointments.length}</div>
            <div className="text-xs text-slate-500">Upcoming Visits</div>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <div className="text-lg font-bold text-slate-900">
              {upcomingAppointments.filter(a => a.isTelehealth).length}
            </div>
            <div className="text-xs text-slate-500">Virtual Telehealth Visits</div>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
            <User className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 truncate max-w-[170px]" title={activePatient.attendingDoctorName}>
              {activePatient.attendingDoctorName}
            </div>
            <div className="text-xs text-slate-500">Primary Attending</div>
          </div>
        </div>
      </div>

      {/* Upcoming Appointments List */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-teal-600" /> Scheduled Consultations
        </h2>

        {upcomingAppointments.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500 text-sm">
            You have no upcoming consultations scheduled right now. Use the &quot;Book Consultation&quot; button to request one.
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingAppointments.map(apt => (
              <div
                key={apt.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-teal-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      apt.isTelehealth ? 'bg-indigo-50 text-indigo-700' : 'bg-teal-50 text-teal-700'
                    }`}
                  >
                    {apt.isTelehealth ? <Video className="w-6 h-6" /> : <MapPin className="w-6 h-6" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-slate-900">{apt.type}</h3>
                      {apt.isTelehealth ? (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                          Telehealth Video
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                          In-Person Clinic
                        </span>
                      )}
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          apt.status === 'rescheduled'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {apt.status}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-teal-800 mt-1">
                      {apt.providerName} • <span className="text-slate-500 font-normal">{apt.providerRole}</span>
                    </p>

                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-600 flex-wrap">
                      <span className="flex items-center gap-1 font-medium text-slate-800">
                        <Calendar className="w-3.5 h-3.5 text-teal-600" /> {apt.date}
                      </span>
                      <span className="flex items-center gap-1 font-medium text-slate-800">
                        <Clock className="w-3.5 h-3.5 text-teal-600" /> {apt.time}
                      </span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" /> {apt.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-wrap self-end md:self-auto">
                  {apt.isTelehealth ? (
                    <button
                      onClick={() => setTelehealthRoomTarget(apt)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap"
                    >
                      <Video className="w-3.5 h-3.5" /> Join Video Room
                    </button>
                  ) : (
                    <button
                      onClick={() => setTelehealthRoomTarget(apt)}
                      className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-medium border border-slate-200 flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      title="Preview Telehealth Mode"
                    >
                      <Video className="w-3.5 h-3.5 text-indigo-600" /> Virtual Check-in
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setRescheduleTarget(apt);
                      setRescheduleDate(apt.date);
                      setRescheduleTime(apt.time);
                    }}
                    className="px-3 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-medium border border-slate-200 transition-colors"
                  >
                    Reschedule
                  </button>

                  <button
                    onClick={() => handleAddToCalendar(apt)}
                    className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl border border-slate-200 transition-colors"
                    title="Export to Calendar (.ics)"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setCancelTarget(apt)}
                    className="p-2 bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-xl border border-slate-200 hover:border-rose-200 transition-colors"
                    title="Cancel Appointment"
                  >
                    <CalendarX2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cancelled Past Consultations */}
      {cancelledAppointments.length > 0 && (
        <div className="space-y-3 pt-4 border-t border-slate-200">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cancelled Consultations</h3>
          <div className="space-y-2 opacity-70">
            {cancelledAppointments.map(apt => (
              <div
                key={apt.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-600"
              >
                <div>
                  <span className="font-semibold text-slate-800 line-through">{apt.type}</span> with {apt.providerName}
                  <span className="block text-[11px] text-slate-400 mt-0.5">
                    Original Date: {apt.date} at {apt.time}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-600 font-bold uppercase text-[10px]">
                  Cancelled
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal 1: Reschedule Appointment */}
      {rescheduleTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base font-bold text-slate-900">Reschedule Consultation</h3>
                <p className="text-xs text-slate-500">{rescheduleTarget.type} with {rescheduleTarget.providerName}</p>
              </div>
              <button
                onClick={() => setRescheduleTarget(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmReschedule} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select New Date *</label>
                <input
                  type="date"
                  required
                  value={rescheduleDate}
                  onChange={e => setRescheduleDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select Preferred Time *</label>
                <select
                  value={rescheduleTime}
                  onChange={e => setRescheduleTime(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 bg-white"
                >
                  <option value="09:00 AM">09:00 AM - Morning Slot</option>
                  <option value="10:30 AM">10:30 AM - Morning Slot</option>
                  <option value="01:30 PM">01:30 PM - Afternoon Slot</option>
                  <option value="03:00 PM">03:00 PM - Afternoon Slot</option>
                  <option value="04:30 PM">04:30 PM - Late Afternoon Slot</option>
                </select>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 leading-relaxed text-[11px]">
                <strong className="block mb-0.5 font-bold">Clinical Notice:</strong>
                Your surgeon&apos;s scheduling coordinator will review and send confirmation within 2 hours.
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRescheduleTarget(null)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-50"
                >
                  Keep Existing
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 flex items-center gap-1.5 shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Confirm Reschedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Cancel Confirmation */}
      {cancelTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <h3 className="text-sm font-bold text-slate-900">Cancel Consultation</h3>
              </div>
              <button
                onClick={() => setCancelTarget(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 text-xs text-slate-700 space-y-3">
              <p>
                Are you sure you want to cancel your visit: <strong className="text-slate-900">{cancelTarget.type}</strong> on{' '}
                <span className="font-semibold">{cancelTarget.date}</span> with {cancelTarget.providerName}?
              </p>
              <p className="text-[11px] text-slate-500">
                You can reschedule or book a new appointment at any time without penalty.
              </p>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-2 text-xs">
              <button
                onClick={() => setCancelTarget(null)}
                className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 rounded-lg font-medium"
              >
                Keep Visit
              </button>
              <button
                onClick={handleConfirmCancel}
                className="px-3.5 py-1.5 bg-rose-600 text-white rounded-lg font-semibold hover:bg-rose-700 shadow-xs"
              >
                Yes, Cancel Visit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 3: Book Follow-Up Appointment */}
      {isBookModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base font-bold text-slate-900">Request Care Consultation</h3>
                <p className="text-xs text-slate-500">{currentOrg.name} Outpatient Clinic</p>
              </div>
              <button
                onClick={() => setIsBookModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Consultation Purpose *</label>
                <select
                  value={bookType}
                  onChange={e => setBookType(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 bg-white"
                >
                  <option value="Post-Operative Recovery Check-in">Post-Operative Recovery Check-in</option>
                  <option value="Wound & Suture Inspection">Wound & Suture Inspection</option>
                  <option value="Physical Therapy Mobility Progression">Physical Therapy Mobility Progression</option>
                  <option value="Medication Adjustment Consultation">Medication Adjustment Consultation</option>
                  <option value="6-Week Surgical Discharge Clearance">6-Week Surgical Discharge Clearance</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Preferred Date *</label>
                  <input
                    type="date"
                    required
                    value={bookDate}
                    onChange={e => setBookDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Preferred Time *</label>
                  <select
                    value={bookTime}
                    onChange={e => setBookTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 bg-white"
                  >
                    <option value="09:30 AM">09:30 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:45 PM">03:45 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Preferred Clinician</label>
                <input
                  type="text"
                  value={bookDoctor}
                  onChange={e => setBookDoctor(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                />
              </div>

              <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={bookIsTelehealth}
                  onChange={e => setBookIsTelehealth(e.target.checked)}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                />
                <div>
                  <span className="font-semibold text-slate-800 block">Conduct via Telehealth Video</span>
                  <span className="text-[11px] text-slate-500">
                    Connect from home using the built-in encrypted virtual room.
                  </span>
                </div>
              </label>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Reason for Visit / Questions for Doctor</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Inquire about walking without brace, pain after stairs..."
                  value={bookNotes}
                  onChange={e => setBookNotes(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                ></textarea>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(false)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 flex items-center gap-1.5 shadow-sm"
                >
                  <CalendarCheck2 className="w-3.5 h-3.5" /> Book Consultation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 4: Telehealth Video Room Demo */}
      {telehealthRoomTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-800 overflow-hidden text-white flex flex-col h-[600px] max-h-[90vh]">
            {/* Call Top Bar */}
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                <div>
                  <h3 className="text-sm font-bold text-white">{telehealthRoomTarget.type}</h3>
                  <p className="text-xs text-slate-400">
                    {telehealthRoomTarget.providerName} • {currentOrg.name} Encrypted Room
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full font-mono flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> HIPAA Secured
                </span>
                <button
                  onClick={() => setTelehealthRoomTarget(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Video Feed Simulation Area */}
            <div className="flex-1 relative bg-slate-950 flex items-center justify-center p-6">
              {/* Doctor Main View */}
              <div className="w-full h-full rounded-2xl bg-slate-800 border border-slate-700 flex flex-col items-center justify-center text-center p-6 relative overflow-hidden">
                <div className="w-24 h-24 rounded-full bg-teal-600/30 border-2 border-teal-500 flex items-center justify-center text-teal-300 font-bold text-3xl mb-3 shadow-inner">
                  {telehealthRoomTarget.providerName.charAt(0)}
                </div>
                <h4 className="text-lg font-bold text-white">{telehealthRoomTarget.providerName}</h4>
                <p className="text-xs text-slate-400 mt-1">{telehealthRoomTarget.providerRole}</p>
                <div className="mt-4 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs border border-emerald-500/30 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  Doctor Connected • Audio / Video Active
                </div>

                {/* Self View Floating Camera (Bottom Right) */}
                <div className="absolute bottom-4 right-4 w-36 h-28 rounded-xl bg-slate-900 border border-slate-700 shadow-xl overflow-hidden flex flex-col items-center justify-center text-center p-2">
                  {isVideoOn ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800/80 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-teal-500 text-white font-bold text-xs flex items-center justify-center mb-1">
                        {activePatient.name.charAt(0)}
                      </div>
                      <span className="text-[10px] text-slate-300 font-medium">You (Patient)</span>
                    </div>
                  ) : (
                    <div className="text-[10px] text-slate-400 flex flex-col items-center">
                      <VideoOff className="w-4 h-4 mb-1 text-rose-400" /> Camera Off
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* In-Call Controls Bottom Bar */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-center gap-4">
              <button
                onClick={() => setIsMicOn(!isMicOn)}
                className={`p-3 rounded-full transition-colors ${
                  isMicOn ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-600 text-white'
                }`}
                title={isMicOn ? 'Mute Mic' : 'Unmute Mic'}
              >
                {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`p-3 rounded-full transition-colors ${
                  isVideoOn ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-600 text-white'
                }`}
                title={isVideoOn ? 'Turn Video Off' : 'Turn Video On'}
              >
                {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>

              <button
                onClick={() => {
                  setTelehealthRoomTarget(null);
                  showToast('Call Ended', 'Telehealth video consultation ended.', 'info');
                }}
                className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-colors"
              >
                <PhoneOff className="w-4 h-4" /> End Call
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
