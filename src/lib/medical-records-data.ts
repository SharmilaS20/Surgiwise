import { MedicalRecord } from '@/types/surgiwise';

export const INITIAL_MEDICAL_RECORDS: MedicalRecord[] = [
  // =========================================================================
  // 1. SRI VENKATESWARA MULTI-SPECIALITY HOSPITAL — KARTHIK RAJ (pat-sv-1)
  // =========================================================================
  {
    id: 'rec-sv-01',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    title: 'Hospital Discharge Summary — Inpatient Orthopaedic Arthroplasty',
    category: 'discharge_summary',
    date: '2026-10-31',
    issuingHospital: 'Sri Venkateswara Multi-Speciality Hospital',
    doctorName: 'Dr. Aravind Kumar, MS Ortho, MCh',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '428 KB',
    summary: 'Clinical discharge summary following successful right total knee arthroplasty. Patient met post-operative Day 2 discharge criteria: stable vitals, adequate pain control on oral analgesics, independent transfers, and dry surgical dressing.',
    contentDetails: {
      diagnosis: 'Severe Grade IV Osteoarthritis of Right Knee (ICD-10 M17.11)',
      procedure: 'Right Total Knee Arthroplasty (Cemented, Posterior-Stabilized)',
      findings: 'Severe tricompartmental cartilage erosion, prominent medial osteophytes cleared. Cruciate ligaments balanced with neutral mechanical axis. Wound closed in layers with monofilament subcuticular suture and skin staples.',
      impression: 'Stable post-operative status. Hemodynamically stable. Able to ambulate 50 feet using two-wheeled walker with Physiotherapist Suresh.',
      medications: [
        'Cefuroxime Axetil 500 mg PO Twice daily after food x 7 days',
        'Enoxaparin (Clexane) 40 mg SC Once daily at 09:00 AM x 14 days (DVT prophylaxis)',
        'Paracetamol 1000 mg PO Every 6 to 8 hours as needed for baseline analgesia',
        'Pantoprazole 40 mg PO Morning empty stomach x 14 days'
      ],
      notes: 'Surgical staples removal scheduled for Post-Op Day 14. Anti-embolism compression stockings to be worn daytime. Avoid submerged wound washing until surgical clearance.'
    }
  },
  {
    id: 'rec-sv-02',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    title: 'Operative Report & Surgical Procedure Protocol',
    category: 'surgery_details',
    date: '2026-10-29',
    issuingHospital: 'Sri Venkateswara Multi-Speciality Hospital',
    doctorName: 'Dr. Aravind Kumar, MS Ortho, MCh',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '592 KB',
    summary: 'Detailed surgical dictation outlining subarachnoid block anaesthesia, midline anterior incision with medial parapatellar arthrotomy, measured bone resections, trial reduction, and cemented implant fixation.',
    contentDetails: {
      procedure: 'Primary Right Total Knee Replacement (Cemented)',
      findings: 'Complete denudation of medial femoral condyle and tibial plateau. Bone cuts verified with intramedullary alignment rod. Optimal extension and flexion gaps achieved at 18 mm with 9 mm polyethylene insert.',
      impression: 'No intraoperative complications. Estimated blood loss: 110 mL. Pneumatic tourniquet time: 44 minutes. Tourniquet deflated with meticulous bipolar hemostasis.',
      notes: 'Implants used: Stryker Triathlon Size 5 Femoral Component, Size 4 Modular Tibial Baseplate, 9 mm X3 Polyethylene Insert.'
    }
  },
  {
    id: 'rec-sv-03',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    title: 'Outpatient Post-Op Prescription Order',
    category: 'prescription',
    date: '2026-10-31',
    issuingHospital: 'Sri Venkateswara Multi-Speciality Hospital',
    doctorName: 'Dr. Aravind Kumar, MS Ortho, MCh',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '245 KB',
    summary: 'Official hospital outpatient prescription sheet for post-arthroplasty analgesic, anticoagulant, and prophylactic antibiotic regimen dispensed at hospital central pharmacy.',
    contentDetails: {
      medications: [
        'Cefuroxime Axetil 500 mg — 1 tab PO BID x 7 days with food',
        'Enoxaparin (Clexane) 40 mg — 1 prefilled syringe SC daily at 09:00 AM x 14 days',
        'Paracetamol 1000 mg — 1 tab PO Q8H PRN for joint pain',
        'Pantoprazole 40 mg — 1 tab PO OD (before breakfast) x 14 days',
        'Calcium Citrate + Vitamin D3 — 1 tab PO daily after dinner'
      ],
      notes: 'Administer anticoagulant at fixed daily hour. Report any dark stools, bleeding gums, or excessive bruising immediately.'
    }
  },
  {
    id: 'rec-sv-04',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    title: 'Post-Operative Day 2 Laboratory Hematology & Coagulation Panel',
    category: 'lab_report',
    date: '2026-10-31',
    issuingHospital: 'Sri Venkateswara Multi-Speciality Hospital',
    doctorName: 'Diagnostic Laboratory Services',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '368 KB',
    summary: 'Routine post-surgical hematology and renal profile verifying postoperative hemoglobin stability and normal electrolyte balance prior to home discharge.',
    contentDetails: {
      labValues: [
        { test: 'Hemoglobin (Hb)', result: '12.4', unit: 'g/dL', reference: '13.0 - 17.0', flag: 'normal' },
        { test: 'Total Leukocyte Count (WBC)', result: '8,400', unit: '/mcL', reference: '4,000 - 11,000', flag: 'normal' },
        { test: 'Platelet Count', result: '248,000', unit: '/mcL', reference: '150,000 - 450,000', flag: 'normal' },
        { test: 'Serum Creatinine', result: '0.92', unit: 'mg/dL', reference: '0.7 - 1.2', flag: 'normal' },
        { test: 'Serum Potassium (K+)', result: '4.2', unit: 'mEq/L', reference: '3.5 - 5.0', flag: 'normal' },
        { test: 'Prothrombin Time (PT)', result: '12.8', unit: 'seconds', reference: '11.0 - 13.5', flag: 'normal' },
        { test: 'INR', result: '1.08', unit: 'ratio', reference: '0.8 - 1.2', flag: 'normal' }
      ],
      notes: 'Hematological parameters stable post-op. No transfusion required. Coagulation profile safe for planned low-molecular-weight heparin prophylaxis.'
    }
  },
  {
    id: 'rec-sv-05',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    title: 'Digital AP & Lateral Right Knee Radiograph Report',
    category: 'scan_imaging',
    date: '2026-10-30',
    issuingHospital: 'Sri Venkateswara Multi-Speciality Hospital',
    doctorName: 'Department of Radiology',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '1.2 MB',
    summary: 'Post-operative digital radiographs demonstrating accurate seating of right total knee prosthesis, anatomic mechanical axis restoration, and uniform cement mantle.',
    contentDetails: {
      procedure: 'Digital X-Ray Right Knee — Anteroposterior (AP) and Lateral Views',
      findings: 'Prosthetic femoral and tibial components in anatomic alignment. Valgus angle 6 degrees. Tibial slope 3 degrees posterior. Complete cement mantle without radiolucent lines at bone-implant interface. No periprosthetic fracture or soft tissue gas.',
      impression: 'Excellent radiographic alignment and component fixation following cemented right TKA.'
    }
  },
  {
    id: 'rec-sv-06',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    title: 'Attending Surgeon Clinical Consultation & Ward Round Note',
    category: 'consultation_note',
    date: '2026-10-31',
    issuingHospital: 'Sri Venkateswara Multi-Speciality Hospital',
    doctorName: 'Dr. Aravind Kumar, MS Ortho, MCh',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '298 KB',
    summary: 'Discharge morning bedside evaluation. Surgical dressing clean, dry, and intact. Good active quadriceps contraction demonstrated. Distal pulses palpable bilaterally.',
    contentDetails: {
      notes: 'Active knee extension to 5 degrees, active flexion to 70 degrees achieved bedside. Pedal pulses (dorsalis pedis) 2+ bilaterally. Sensation in all dermatomes intact. Cleared for discharge to home care with visiting physiotherapy protocol.'
    }
  },
  {
    id: 'rec-sv-07',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    title: 'Inpatient Physical Therapy Assessment & Mobility Clearance',
    category: 'physiotherapy',
    date: '2026-10-31',
    issuingHospital: 'Sri Venkateswara Multi-Speciality Hospital',
    doctorName: 'Physiotherapist Suresh, MPT Ortho',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '345 KB',
    summary: 'Functional mobility evaluation covering bed transfers, sit-to-stand, ambulation with front-wheeled walker, practice stairs, and home exercise instructions.',
    contentDetails: {
      procedure: 'Post-Arthroplasty Inpatient Rehabilitation Protocol Phase 1',
      findings: 'Able to transition from supine to sit independently. Stand-to-sit safe with armrests. Ambulated 50 feet with walker demonstrating good reciprocal gait. Negotiated 3 practice stairs with handrail.',
      impression: 'Patient cleared for home discharge. Home exercise prescription: ankle pumps 3x/day, isometric quad sets, heel slides to comfort.'
    }
  },

  // =========================================================================
  // 2. KAUVERY MEDICAL CENTRE — MEENAKSHI SUNDARAM (pat-kauv-1)
  // =========================================================================
  {
    id: 'rec-kauv-01',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    title: 'Surgical Discharge Summary — Day Care Laparoscopic Cholecystectomy',
    category: 'discharge_summary',
    date: '2026-10-31',
    issuingHospital: 'Kauvery Medical Centre',
    doctorName: 'Dr. Meenakshi Rajan, MS, FRCS',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '388 KB',
    summary: 'Discharge summary following uneventful four-port laparoscopic cholecystectomy for symptomatic cholelithiasis. Post-operative recovery smooth, oral fluids tolerated, ambulating independently.',
    contentDetails: {
      diagnosis: 'Symptomatic Cholelithiasis with Chronic Cholecystitis (ICD-10 K80.20)',
      procedure: 'Four-Port Laparoscopic Cholecystectomy',
      findings: 'Distended gallbladder with multiple cholesterol calculi (largest 12 mm). Calot’s triangle clearly dissected to critical view of safety. Cystic duct and artery doubly clipped with titanium clips and divided.',
      impression: 'Hemodynamically stable. Normal bowel sounds present. Patient cleared for home recovery with dietary counseling.',
      medications: [
        'Amoxicillin + Clavulanate 625 mg PO BID x 5 days',
        'Aceclofenac 100 mg + Paracetamol 325 mg PO BID after food x 3 days',
        'Rabeprazole 20 mg PO OD before breakfast x 7 days'
      ],
      notes: 'Follow low-fat, non-spicy diet for 2 weeks. Waterproof port dressings to remain in place for 5 days. Outpatient follow-up on Day 7.'
    }
  },
  {
    id: 'rec-kauv-02',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    title: 'Operative Report & Laparoscopic Video Dictation',
    category: 'surgery_details',
    date: '2026-10-30',
    issuingHospital: 'Kauvery Medical Centre',
    doctorName: 'Dr. Meenakshi Rajan, MS, FRCS',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '512 KB',
    summary: 'Full operative record documenting Veress needle insufflation, Hasson trocar placement, critical view of safety verification, electrocautery dissection from liver bed, and endobag specimen retrieval.',
    contentDetails: {
      procedure: 'Laparoscopic Cholecystectomy',
      findings: 'Gallbladder wall mildly thickened without acute gangrenous changes. Liver parenchyma normal. No aberrant biliary anatomy. Minimal blood loss (<20 mL).',
      impression: 'Procedure completed laparoscopically without conversion. Subhepatic suction drain not required.'
    }
  },
  {
    id: 'rec-kauv-03',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    title: 'Discharge Prescription & Post-Op Medication Chart',
    category: 'prescription',
    date: '2026-10-31',
    issuingHospital: 'Kauvery Medical Centre',
    doctorName: 'Dr. Meenakshi Rajan, MS, FRCS',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '215 KB',
    summary: 'Prescription orders for antibiotic coverage, pain management, and gastroprotection dispensed by Kauvery Hospital Pharmacy.',
    contentDetails: {
      medications: [
        'Amoxicillin + Clavulanate 625 mg — 1 tab PO BID x 5 days with meals',
        'Aceclofenac 100 mg + Paracetamol 325 mg — 1 tab PO BID PC x 3 days',
        'Rabeprazole 20 mg — 1 tab PO OD (before breakfast) x 7 days',
        'Syrup Lactulose 15 mL PO at bedtime PRN for constipation'
      ]
    }
  },
  {
    id: 'rec-kauv-04',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    title: 'Post-Operative Liver Function & Complete Blood Count Panel',
    category: 'lab_report',
    date: '2026-10-31',
    issuingHospital: 'Kauvery Medical Centre',
    doctorName: 'Kauvery Diagnostic Laboratories',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '342 KB',
    summary: 'Post-operative hepatic panel and CBC confirming normal total bilirubin and absence of biliary obstruction markers.',
    contentDetails: {
      labValues: [
        { test: 'Total Bilirubin', result: '0.8', unit: 'mg/dL', reference: '0.2 - 1.2', flag: 'normal' },
        { test: 'Direct Bilirubin', result: '0.2', unit: 'mg/dL', reference: '0.0 - 0.3', flag: 'normal' },
        { test: 'SGPT (ALT)', result: '32', unit: 'U/L', reference: '7 - 56', flag: 'normal' },
        { test: 'SGOT (AST)', result: '28', unit: 'U/L', reference: '10 - 40', flag: 'normal' },
        { test: 'Alkaline Phosphatase (ALP)', result: '88', unit: 'U/L', reference: '44 - 147', flag: 'normal' },
        { test: 'Total WBC Count', result: '7,800', unit: '/mcL', reference: '4,000 - 11,000', flag: 'normal' }
      ]
    }
  },
  {
    id: 'rec-kauv-05',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    title: 'Pre-Operative Whole Abdomen Ultrasound Report',
    category: 'scan_imaging',
    date: '2026-10-28',
    issuingHospital: 'Kauvery Medical Centre',
    doctorName: 'Department of Ultrasonography',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '890 KB',
    summary: 'High-resolution abdominal ultrasound documenting multiple mobile gallstones with acoustic shadowing and normal common bile duct diameter.',
    contentDetails: {
      findings: 'Gallbladder distended, demonstrating multiple echogenic foci with posterior acoustic shadowing, largest measuring 12 mm. Gallbladder wall thickness 3 mm. Common bile duct (CBD) measures 4.5 mm (normal caliber). No intrahepatic biliary radicle dilatation.'
    }
  },
  {
    id: 'rec-kauv-06',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    title: 'Clinical Ward Round & Dietary Counseling Note',
    category: 'consultation_note',
    date: '2026-10-31',
    issuingHospital: 'Kauvery Medical Centre',
    doctorName: 'Dr. Meenakshi Rajan, MS, FRCS',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '280 KB',
    summary: 'Bedside surgical review prior to discharge. Trocar sites dry and clean. Patient counseled on gentle walking, avoidance of heavy lifting, and dietary fiber intake.',
    contentDetails: {
      notes: 'Abdomen soft, non-tender away from port sites. No guarding or rigidity. Patient tolerated clear liquid and idli without nausea. Advised to report any jaundice, high fever, or severe shoulder pain.'
    }
  },
  {
    id: 'rec-kauv-07',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    title: 'Early Post-Op Mobilization & Breathing Therapy Assessment',
    category: 'physiotherapy',
    date: '2026-10-31',
    issuingHospital: 'Kauvery Medical Centre',
    doctorName: 'Physiotherapist Anitha, MPT Sports',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '315 KB',
    summary: 'Assessment of thoracic expansion, incentive spirometry usage, and safe bed-to-chair ambulation techniques.',
    contentDetails: {
      notes: 'Patient completed 10 repetitions of incentive spirometry (volume 1200 mL). Ambulated 100 meters along hospital corridor without dizziness. Instructed in splinted coughing techniques using a pillow over abdomen.'
    }
  },

  // =========================================================================
  // 3. CHENNAI INSTITUTE OF ORTHOPAEDICS — ARJUN KUMAR (pat-cio-1)
  // =========================================================================
  {
    id: 'rec-cio-01',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-1',
    patientName: 'Arjun Kumar',
    title: 'Surgical Discharge Summary — Arthroscopic ACL Reconstruction',
    category: 'discharge_summary',
    date: '2026-10-28',
    issuingHospital: 'Chennai Institute of Orthopaedics',
    doctorName: 'Dr. Pradeep Subramanian, MS Ortho, DNB',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '460 KB',
    summary: 'Clinical discharge record following arthroscopic anatomical ACL reconstruction with quadruple semitendinosus autograft and partial medial meniscectomy. Post-op knee brace locked at 0 degrees extension.',
    contentDetails: {
      diagnosis: 'Complete Right ACL Tear with Bucket-Handle Medial Meniscus Tear',
      procedure: 'Right Knee Arthroscopic ACL Reconstruction with Hamstring Autograft & Partial Meniscectomy',
      findings: 'Complete mid-substance ACL disruption confirmed on diagnostic arthroscopy. Unstable flap of posterior horn medial meniscus resected to smooth bleeding rim. Quadruple hamstring autograft sized to 8.5 mm diameter, fixed with femoral Endobutton and tibial bioabsorbable interference screw.',
      impression: 'Stable graft construct verified through full range of motion. No impingement on notchplasty. Full extension achieved bedside.',
      medications: [
        'Etoricoxib 90 mg PO Once daily after food x 5 days',
        'Tramadol 37.5 mg + Paracetamol 325 mg PO Q8H PRN for breakthrough pain',
        'Ecosprin (Aspirin) 75 mg PO Once daily with food x 14 days',
        'Pantoprazole 40 mg PO Morning empty stomach x 14 days'
      ],
      notes: 'Keep knee immobilizer locked in extension at all times except during supervised physiotherapy. Flat-foot crutch walking permitted. Suture removal Day 14.'
    }
  },
  {
    id: 'rec-cio-02',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-1',
    patientName: 'Arjun Kumar',
    title: 'Arthroscopic Procedure Protocol & Graft Dictation',
    category: 'surgery_details',
    date: '2026-10-27',
    issuingHospital: 'Chennai Institute of Orthopaedics',
    doctorName: 'Dr. Pradeep Subramanian, MS Ortho, DNB',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '620 KB',
    summary: 'Comprehensive operative log detailing arthroscopic portal establishment, meniscal debridement, femoral and tibial socket reaming via transportal technique, graft passage, and tensioning at 30 degrees flexion.',
    contentDetails: {
      procedure: 'Anatomic ACL Reconstruction with Autologous Hamstring Graft',
      findings: 'Lateral meniscus intact. Grade I chondral scuffing on medial femoral condyle. Femoral tunnel drilled at 2:00 clock position. Graft pre-tensioned to 20 lbs on graft board.',
      impression: 'Rigid fixation achieved. Negative Lachman and negative Pivot Shift test post-fixation.'
    }
  },
  {
    id: 'rec-cio-03',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-1',
    patientName: 'Arjun Kumar',
    title: 'Sports Medicine Outpatient Prescription',
    category: 'prescription',
    date: '2026-10-28',
    issuingHospital: 'Chennai Institute of Orthopaedics',
    doctorName: 'Dr. Pradeep Subramanian, MS Ortho, DNB',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '235 KB',
    summary: 'Prescription for targeted analgesia, anti-inflammatory coverage, and deep vein thrombosis prophylaxis.',
    contentDetails: {
      medications: [
        'Etoricoxib 90 mg — 1 tab PO OD PC x 5 days',
        'Tramadol + Paracetamol (Ultracet) — 1 tab PO Q8H PRN for acute pain',
        'Ecosprin 75 mg — 1 tab PO OD with lunch x 14 days',
        'Pantoprazole 40 mg — 1 tab PO OD before breakfast x 14 days'
      ]
    }
  },
  {
    id: 'rec-cio-04',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-1',
    patientName: 'Arjun Kumar',
    title: 'Pre-Operative 3T High-Field Knee MRI Report',
    category: 'scan_imaging',
    date: '2026-10-24',
    issuingHospital: 'Chennai Institute of Orthopaedics',
    doctorName: 'Dr. Archana Rao, MD Radiodiagnosis',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '1.4 MB',
    summary: 'Magnetic resonance imaging verifying complete disruption of ACL fibers with characteristic bone contusion pattern in lateral femoral condyle and posterior lateral tibial plateau.',
    contentDetails: {
      findings: 'Complete tear of anterior cruciate ligament with non-visualization of normal low signal fibers. Complex tear of posterior horn of medial meniscus. PCL, MCL, and LCL intact. Significant joint effusion present.'
    }
  },
  {
    id: 'rec-cio-05',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-1',
    patientName: 'Arjun Kumar',
    title: 'Pre-Operative Hematology & Coagulation Screening',
    category: 'lab_report',
    date: '2026-10-26',
    issuingHospital: 'Chennai Institute of Orthopaedics',
    doctorName: 'CIO Clinical Pathology Lab',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '310 KB',
    summary: 'Standard pre-surgical coagulation parameters, CBC, and viral markers confirming anesthetic clearance.',
    contentDetails: {
      labValues: [
        { test: 'Hemoglobin (Hb)', result: '14.8', unit: 'g/dL', reference: '13.0 - 17.0', flag: 'normal' },
        { test: 'WBC Count', result: '6,900', unit: '/mcL', reference: '4,000 - 11,000', flag: 'normal' },
        { test: 'Platelet Count', result: '295,000', unit: '/mcL', reference: '150,000 - 450,000', flag: 'normal' },
        { test: 'Serum Creatinine', result: '0.85', unit: 'mg/dL', reference: '0.7 - 1.2', flag: 'normal' },
        { test: 'PT / INR', result: '1.02', unit: 'ratio', reference: '0.8 - 1.2', flag: 'normal' }
      ]
    }
  },
  {
    id: 'rec-cio-06',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-1',
    patientName: 'Arjun Kumar',
    title: 'Attending Sports Surgeon Review & Protocol Handover',
    category: 'consultation_note',
    date: '2026-10-28',
    issuingHospital: 'Chennai Institute of Orthopaedics',
    doctorName: 'Dr. Pradeep Subramanian, MS Ortho, DNB',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '290 KB',
    summary: 'Clinical discharge review. Patient demonstrated satisfactory quadriceps set with superior patellar glide. Cryocuff application demonstrated.',
    contentDetails: {
      notes: 'Emphasized that graft is strongest at time of fixation and will undergo ligamentization over next 12 weeks. High compliance with brace locking is essential to prevent graft stretching.'
    }
  },
  {
    id: 'rec-cio-07',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-1',
    patientName: 'Arjun Kumar',
    title: 'ACL Rehabilitation Phase 1 Protocol & Exercise Guide',
    category: 'physiotherapy',
    date: '2026-10-28',
    issuingHospital: 'Chennai Institute of Orthopaedics',
    doctorName: 'Physiotherapist Vignesh, MPT Sports',
    isUploaded: false,
    fileType: 'pdf',
    fileSize: '410 KB',
    summary: 'Phase 1 rehabilitation roadmap focusing on terminal extension restoration, patellar mobilization, and isometric quadriceps strengthening.',
    contentDetails: {
      procedure: 'Post-ACL Reconstruction Rehab Phase 1 (Weeks 1 - 2)',
      findings: 'Patient achieved passive extension to 0 degrees with towel under heel. Quad sets generating good patellar elevation. Crutch gait safe.',
      impression: 'Goals: Maintain 0 degrees extension, achieve 90 degrees flexion by Day 10, eliminate quadriceps lag on straight leg raise.'
    }
  }
];
