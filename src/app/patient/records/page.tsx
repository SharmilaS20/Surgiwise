'use client';

import React, { useState, useMemo } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { MedicalRecord, MedicalRecordCategory } from '@/types/surgiwise';
import {
  FileText,
  Search,
  Filter,
  Download,
  Eye,
  Upload,
  Calendar,
  Building2,
  FileCheck2,
  X,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  Stethoscope,
  Activity,
  Layers,
  FileQuestion
} from 'lucide-react';

const categoryLabels: Record<MedicalRecordCategory, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  discharge_summary: { label: 'Discharge Summaries', icon: FileCheck2 },
  prescription: { label: 'Prescriptions', icon: Activity },
  lab_report: { label: 'Laboratory Reports', icon: FileSpreadsheet },
  scan_imaging: { label: 'Scan & Imaging', icon: Layers },
  consultation_note: { label: 'Doctor Notes', icon: Stethoscope },
  physiotherapy: { label: 'Physiotherapy', icon: Activity },
  surgery_details: { label: 'Surgery Details', icon: FileText }
};

export default function PatientRecordsPage() {
  const { activePatient, medicalRecords, addMedicalRecord, currentOrg, showToast } = useSurgiWise();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [previewRecord, setPreviewRecord] = useState<MedicalRecord | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Form state for uploading document
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState<MedicalRecordCategory>('lab_report');
  const [uploadHospital, setUploadHospital] = useState(currentOrg.name);
  const [uploadAuthor, setUploadAuthor] = useState('');
  const [uploadNotes, setUploadNotes] = useState('');
  const [selectedFileName, setSelectedFileName] = useState('');

  // Filter records strictly for active patient & organization
  const patientRecords = useMemo(() => {
    if (!activePatient) return [];
    return medicalRecords.filter(r => r.patientId === activePatient.id && r.orgId === currentOrg.id);
  }, [medicalRecords, activePatient, currentOrg.id]);

  // Apply search query and category filter
  const filteredRecords = useMemo(() => {
    return patientRecords.filter(record => {
      const matchesSearch =
        record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.doctorName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || record.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [patientRecords, searchQuery, selectedCategory]);

  const handleDownloadRecord = (record: MedicalRecord) => {
    const textContent = `SURGIWISE CLINICAL RECORD ARCHIVE
=========================================
Document: ${record.title}
Category: ${record.category.toUpperCase()}
Date: ${record.date}
Issuing Hospital: ${record.issuingHospital}
Doctor / Department: ${record.doctorName}
Patient: ${record.patientName} (MRN: ${activePatient?.mrn || 'N/A'})

CLINICAL SUMMARY:
-----------------------------------------
${record.summary}

${
  record.contentDetails?.labValues
    ? `LABORATORY VALUES:
-----------------------------------------
${record.contentDetails.labValues
  .map(lr => `${lr.test}: ${lr.result} ${lr.unit} (Ref: ${lr.reference}) [${(lr.flag || 'NORMAL').toUpperCase()}]`)
  .join('\n')}`
    : ''
}

${
  record.contentDetails?.procedure
    ? `PROCEDURE DETAILS:
-----------------------------------------
${record.contentDetails.procedure}
Findings: ${record.contentDetails.findings || 'Unremarkable'}`
    : ''
}

${
  record.contentDetails?.impression
    ? `IMPRESSION & PLAN:
-----------------------------------------
${record.contentDetails.impression}`
    : ''
}

${
  record.contentDetails?.notes
    ? `CLINICAL NOTES:
-----------------------------------------
${record.contentDetails.notes}`
    : ''
}

=========================================
Security Notice: Demonstration clinical record generated for SurgiWise Prototype.
`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${record.title.replace(/\s+/g, '_')}_${record.date}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('Download Ready', `Downloaded record summary: ${record.title}`, 'success');
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadTitle.trim()) {
      showToast('Validation Error', 'Please enter a document title.', 'error');
      return;
    }
    if (!activePatient) return;

    addMedicalRecord({
      orgId: currentOrg.id,
      patientId: activePatient.id,
      patientName: activePatient.name,
      title: uploadTitle.trim(),
      category: uploadCategory,
      date: new Date().toISOString().split('T')[0],
      issuingHospital: uploadHospital.trim() || currentOrg.name,
      doctorName: uploadAuthor.trim() || 'Patient Self-Upload',
      fileType: 'pdf',
      fileSize: '1.4 MB',
      summary: uploadNotes.trim() || 'Document uploaded directly by patient for clinical team review.',
      contentDetails: {
        notes: uploadNotes.trim() || 'Uploaded document pending review by primary surgical care team.',
        impression: 'Uploaded external diagnostic report'
      }
    });

    setIsUploadModalOpen(false);
    setUploadTitle('');
    setUploadNotes('');
    setUploadAuthor('');
    setSelectedFileName('');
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
              {currentOrg.name} Health Records
            </span>
            <span className="text-xs text-slate-400">MRN: {activePatient.mrn}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
            Medical Records & Diagnostics
          </h1>
          <p className="text-sm text-slate-500">
            Secure, organized health repository for {activePatient.name}. View clinical notes, lab results, prescriptions, and upload external reports.
          </p>
        </div>

        <button
          onClick={() => {
            setUploadHospital(currentOrg.name);
            setIsUploadModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-all whitespace-nowrap self-start md:self-auto"
        >
          <Upload className="w-4 h-4" /> Upload Document
        </button>
      </div>

      {/* Strict Privacy Isolation Notice */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 flex items-start gap-3 text-xs text-amber-900">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong>Patient Data Isolation Active: </strong>
          Records displayed here are strictly scoped to <span className="font-semibold">{activePatient.name}</span> at{' '}
          <span className="font-semibold">{currentOrg.name}</span>. Sample prototype documents are marked with the{' '}
          <span className="bg-slate-200 px-1.5 py-0.5 rounded text-slate-700 font-semibold">Demo Sample</span> tag,
          while your uploaded files are marked <span className="bg-teal-100 px-1.5 py-0.5 rounded text-teal-800 font-semibold">Patient Upload</span>.
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title, department, or doctor..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-slate-800 placeholder-slate-400 bg-white"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap overflow-x-auto pb-1 sm:pb-0">
            <Filter className="w-4 h-4 text-slate-400" />
            <span>Filter:</span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-teal-700 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            All Records ({patientRecords.length})
          </button>
          {Object.entries(categoryLabels).map(([catKey, { label }]) => {
            const count = patientRecords.filter(r => r.category === catKey).length;
            return (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey)}
                className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === catKey
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Record Cards Grid */}
      {filteredRecords.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-3">
          <FileQuestion className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No medical records match your criteria</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try adjusting your search terms or category filter, or upload a new record using the button above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRecords.map(record => {
            const CategoryIcon = categoryLabels[record.category]?.icon || FileText;
            return (
              <div
                key={record.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700 shrink-0">
                      <CategoryIcon className="w-4 h-4" />
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      {record.isUploaded ? (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                          Patient Upload
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                          Demo Sample
                        </span>
                      )}
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200">
                        {record.fileType}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-1">{record.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{record.summary}</p>

                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> Date:
                      </span>
                      <span className="font-medium text-slate-700">{record.date}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 flex items-center gap-1">
                        <Building2 className="w-3 h-3" /> Hospital:
                      </span>
                      <span className="font-medium text-slate-700 truncate max-w-[170px]" title={record.issuingHospital}>
                        {record.issuingHospital}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Doctor / Dept:</span>
                      <span className="font-medium text-slate-700 truncate max-w-[170px]" title={record.doctorName}>
                        {record.doctorName}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setPreviewRecord(record)}
                    className="flex-1 py-2 px-3 bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-700 border border-slate-200 hover:border-teal-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" /> View Details
                  </button>
                  <button
                    onClick={() => handleDownloadRecord(record)}
                    className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl border border-slate-200 transition-colors"
                    title="Download Report"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Record Preview Modal */}
      {previewRecord && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{previewRecord.title}</h3>
                  <p className="text-xs text-slate-500">
                    {previewRecord.issuingHospital} • {previewRecord.date}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPreviewRecord(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-sm">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-400">Category:</span>{' '}
                  <span className="font-semibold text-slate-700">
                    {categoryLabels[previewRecord.category]?.label || previewRecord.category}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Doctor/Dept:</span>{' '}
                  <span className="font-semibold text-slate-700">{previewRecord.doctorName}</span>
                </div>
                <div>
                  <span className="text-slate-400">File Type:</span>{' '}
                  <span className="font-semibold text-slate-700 uppercase">{previewRecord.fileType} ({previewRecord.fileSize})</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Clinical Summary</h4>
                <div className="p-4 rounded-xl bg-teal-50/40 border border-teal-100 text-xs text-slate-700 leading-relaxed">
                  {previewRecord.summary}
                </div>
              </div>

              {/* Lab Results Table if present */}
              {previewRecord.contentDetails?.labValues && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Diagnostic Laboratory Findings</h4>
                  <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                        <tr>
                          <th className="py-2 px-3 font-semibold">Test Name</th>
                          <th className="py-2 px-3 font-semibold">Result</th>
                          <th className="py-2 px-3 font-semibold">Ref Range</th>
                          <th className="py-2 px-3 font-semibold">Flag</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {previewRecord.contentDetails.labValues.map((lr, i) => (
                          <tr key={i} className="hover:bg-slate-50/50">
                            <td className="py-2 px-3 font-medium text-slate-800">{lr.test}</td>
                            <td className="py-2 px-3 font-bold text-slate-900">{lr.result} {lr.unit}</td>
                            <td className="py-2 px-3 text-slate-500">{lr.reference}</td>
                            <td className="py-2 px-3">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                  lr.flag === 'normal' || !lr.flag
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                                }`}
                              >
                                {lr.flag || 'normal'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Procedure Details */}
              {previewRecord.contentDetails?.procedure && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Procedure Details</h4>
                  <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
                    {previewRecord.contentDetails.procedure}
                    {previewRecord.contentDetails.findings && (
                      <span className="block mt-1 font-medium">Findings: {previewRecord.contentDetails.findings}</span>
                    )}
                  </p>
                </div>
              )}

              {/* Impression / Plan */}
              {previewRecord.contentDetails?.impression && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Doctor Impression / Treatment Plan</h4>
                  <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
                    {previewRecord.contentDetails.impression}
                  </p>
                </div>
              )}

              {/* Notes */}
              {previewRecord.contentDetails?.notes && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Clinical Notes</h4>
                  <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
                    {previewRecord.contentDetails.notes}
                  </p>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Authorized for patient view under HIPAA / ISO-27001 protocol
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPreviewRecord(null)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl text-xs font-medium hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  onClick={() => handleDownloadRecord(previewRecord)}
                  className="px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold hover:bg-teal-700 flex items-center gap-1.5 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" /> Download Summary
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Document Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700">
                  <Upload className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Upload External Clinical Document</h3>
                  <p className="text-xs text-slate-500">Add documents to your {currentOrg.name} care record</p>
                </div>
              </div>
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Document Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Outside Clinic Blood Chemistry Panel"
                  value={uploadTitle}
                  onChange={e => setUploadTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category *</label>
                  <select
                    value={uploadCategory}
                    onChange={e => setUploadCategory(e.target.value as MedicalRecordCategory)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 bg-white"
                  >
                    {Object.entries(categoryLabels).map(([key, { label }]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Issuing Hospital / Facility</label>
                  <input
                    type="text"
                    value={uploadHospital}
                    onChange={e => setUploadHospital(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Doctor or Department Name</label>
                <input
                  type="text"
                  placeholder="e.g. Diagnostic Lab Services"
                  value={uploadAuthor}
                  onChange={e => setUploadAuthor(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Notes / Description for Care Team</label>
                <textarea
                  rows={2}
                  placeholder="Briefly describe what this document contains..."
                  value={uploadNotes}
                  onChange={e => setUploadNotes(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                ></textarea>
              </div>

              {/* Simulated File Dropzone */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select File (PDF, DOCX, DICOM)</label>
                <label className="border-2 border-dashed border-slate-300 hover:border-teal-500 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors bg-slate-50/50">
                  <Upload className="w-6 h-6 text-slate-400 mb-1" />
                  <span className="text-xs font-medium text-slate-700">
                    {selectedFileName || 'Click to browse or drop file here'}
                  </span>
                  <span className="text-[11px] text-slate-400 mt-0.5">Max size 25MB (Simulated Demo File)</span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={e => {
                      if (e.target.files && e.target.files[0]) {
                        setSelectedFileName(e.target.files[0].name);
                        if (!uploadTitle) setUploadTitle(e.target.files[0].name.replace(/\.[^/.]+$/, ''));
                      }
                    }}
                  />
                </label>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl text-xs font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold hover:bg-teal-700 flex items-center gap-1.5 shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
