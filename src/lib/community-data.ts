import { CommunityPost } from '@/types/surgiwise';

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  // =========================================================================
  // SRI VENKATESWARA HOSPITAL COMMUNITY POSTS
  // =========================================================================
  {
    id: 'post-sv-01',
    orgId: 'sv-hospital',
    title: 'Day 12 after Total Knee Replacement: Reached 90 degrees flexion today!',
    content: 'Just wanted to share an encouraging milestone that felt impossible on Day 3! Last week I was struggling with swelling and could barely bend to 45 degrees. Following Physiotherapist Suresh’s advice on continuous cryotherapy elevation and doing ankle pumps 3 times a day turned the corner. Hang in there everyone in the early days — the progress accelerates!',
    category: 'recovery_stories',
    authorName: 'Karthik R.',
    isAnonymous: false,
    authorRole: 'patient',
    timeAgo: '4 hours ago',
    reactions: {
      helpful: 22,
      supportive: 31,
      celebrate: 40
    },
    userReactions: {
      helpful: true,
      celebrate: true
    },
    moderationStatus: 'approved',
    comments: [
      {
        id: 'comm-sv-01-1',
        authorName: 'Dr. Aravind Kumar',
        isAnonymous: false,
        authorRole: 'clinician',
        isVerifiedClinician: true,
        clinicianTitle: 'Senior Consultant Joint Replacement Surgeon',
        timeAgo: '3 hours ago',
        content: 'Fantastic milestone, Karthik! Reaching 90 degrees active flexion by week two is a strong indicator of implant stability and soft-tissue balance. Keep up the disciplined swelling management and don’t overdo resistance walking just yet.',
        likesCount: 18,
        userLiked: true
      },
      {
        id: 'comm-sv-01-2',
        authorName: 'RecoveringGrandpa',
        isAnonymous: true,
        authorRole: 'patient',
        timeAgo: '2 hours ago',
        content: 'Thank you for this encouragement! I am on Day 5 and was feeling so discouraged by morning stiffness. Seeing your progress gives me hope.',
        likesCount: 9,
        userLiked: false
      }
    ]
  },
  {
    id: 'post-sv-02',
    orgId: 'sv-hospital',
    title: 'Managing post-op swelling: Wedge pillow positioning tweaks that worked',
    content: 'Physiotherapist Suresh emphasized that true elevation means keeping the operated leg higher than heart level, not just propped on a low sofa cushion. I found using a firm wedge pillow with a towel roll under the ankle (never under the knee!) prevented flexion contractures while bringing the swelling down dramatically within 48 hours.',
    category: 'exercise_rehab',
    authorName: 'Physiotherapist Suresh',
    isAnonymous: false,
    authorRole: 'clinician',
    isVerifiedClinician: true,
    clinicianTitle: 'Senior Inpatient Physiotherapist, MPT Ortho',
    timeAgo: '1 day ago',
    reactions: {
      helpful: 48,
      supportive: 19,
      celebrate: 25
    },
    userReactions: {
      helpful: true
    },
    moderationStatus: 'approved',
    comments: [
      {
        id: 'comm-sv-02-1',
        authorName: 'Priya R.',
        isAnonymous: false,
        authorRole: 'patient',
        timeAgo: '18 hours ago',
        content: 'The tip about never putting a pillow directly behind the knee joint was crucial. Dr. Aravind stressed that achieving full terminal extension is the key to normal walking later.',
        likesCount: 12,
        userLiked: false
      }
    ]
  },
  {
    id: 'post-sv-03',
    orgId: 'sv-hospital',
    title: 'Gentle South Indian protein recovery foods for early post-op days',
    content: 'After surgery, your body requires more amino acids and collagen building blocks to seal incisions and heal muscle tissue. What gentle, easily digestible foods worked best for your appetite? In our household, warm moong dal kanji with grated ginger, soft steamed idlis with mild sambar, and tender coconut water were very soothing when post-anaesthetic appetite was low.',
    category: 'nutrition_healing',
    authorName: 'K. Anandhi (Caregiver)',
    isAnonymous: false,
    authorRole: 'caregiver',
    timeAgo: '2 days ago',
    reactions: {
      helpful: 35,
      supportive: 28,
      celebrate: 14
    },
    userReactions: {
      supportive: true
    },
    moderationStatus: 'approved',
    comments: [
      {
        id: 'comm-sv-03-1',
        authorName: 'Nurse Revathi',
        isAnonymous: false,
        authorRole: 'clinician',
        isVerifiedClinician: true,
        clinicianTitle: 'Senior Surgical Ward Sister & Triage Lead',
        timeAgo: '1 day ago',
        content: 'Excellent suggestions! Moong dal kanji provides easily absorbed proteins without heavy fats that could burden the digestive system while on pain medications. Maintaining good hydration also prevents constipation.',
        likesCount: 16,
        userLiked: true
      }
    ]
  },

  // =========================================================================
  // KAUVERY HOSPITAL COMMUNITY POSTS
  // =========================================================================
  {
    id: 'post-kauv-01',
    orgId: 'kauvery-hospital',
    title: 'Laparoscopic Cholecystectomy: When did your shoulder tip pain subside?',
    content: 'I had my gallbladder removed laparoscopically 3 days ago. The port sites themselves are very manageable, but I experienced noticeable ache in my right shoulder tip yesterday. Nurse Lakshmi explained this is referred pain from residual CO2 gas under the diaphragm. Slow pacing around the living room and using a warm heat pack on the shoulder helped relieve it.',
    category: 'recovery_stories',
    authorName: 'Meenakshi S.',
    isAnonymous: false,
    authorRole: 'patient',
    timeAgo: '5 hours ago',
    reactions: {
      helpful: 29,
      supportive: 18,
      celebrate: 12
    },
    userReactions: {
      helpful: true
    },
    moderationStatus: 'approved',
    comments: [
      {
        id: 'comm-kauv-01-1',
        authorName: 'Dr. Meenakshi Rajan',
        isAnonymous: false,
        authorRole: 'clinician',
        isVerifiedClinician: true,
        clinicianTitle: 'Chief Consultant Laparoscopic Surgeon',
        timeAgo: '3 hours ago',
        content: 'Very well managed, Meenakshi! Diaphragmatic peritoneal stretching from laparoscopy gas usually peaks around Day 2 and resolves completely by Day 4 or 5. Frequent short strolls are the best physiological remedy.',
        likesCount: 21,
        userLiked: true
      }
    ]
  },
  {
    id: 'post-kauv-02',
    orgId: 'kauvery-hospital',
    title: 'Safe showering with waterproof port dressings: Tips from my clinic nurse',
    content: 'For anyone wondering about bathing after day care surgery: my surgical team at Kauvery applied waterproof film dressings over all 4 trocar sites. Brief standing showers with back turned to the water stream are fine, but do NOT soak in a bathtub or scrub the sites. Gently pat dry with a clean fresh towel.',
    category: 'general_questions',
    authorName: 'Saravanan M.',
    isAnonymous: false,
    authorRole: 'patient',
    timeAgo: '1 day ago',
    reactions: {
      helpful: 34,
      supportive: 14,
      celebrate: 16
    },
    userReactions: {
      helpful: true
    },
    moderationStatus: 'approved',
    comments: [
      {
        id: 'comm-kauv-02-1',
        authorName: 'Nurse Lakshmi',
        isAnonymous: false,
        authorRole: 'clinician',
        isVerifiedClinician: true,
        clinicianTitle: 'Senior Clinical Care Coordinator',
        timeAgo: '20 hours ago',
        content: 'Exactly right, Saravanan. If any dressing corner begins lifting or becomes loose, contact our nursing desk for a replacement waterproof patch rather than removing it completely.',
        likesCount: 15,
        userLiked: false
      }
    ]
  },

  // =========================================================================
  // CHENNAI INSTITUTE OF ORTHOPAEDICS COMMUNITY POSTS
  // =========================================================================
  {
    id: 'post-cio-01',
    orgId: 'cio-ortho',
    title: 'ACL Reconstruction Day 6: The mental hurdle of trusting the knee brace',
    content: 'Reaching Day 6 after hamstring autograft ACL surgery. The biggest mental barrier was trusting my leg to take weight while the brace was locked at 0 degrees. Physiotherapist Vignesh walked me through flat-foot crutch stepping yesterday and showed me that the graft is rigidly locked in place with the Endobutton. If you are nervous about standing up, take it one step at a time!',
    category: 'emotional_support',
    authorName: 'Arjun K.',
    isAnonymous: false,
    authorRole: 'patient',
    timeAgo: '6 hours ago',
    reactions: {
      helpful: 41,
      supportive: 37,
      celebrate: 29
    },
    userReactions: {
      helpful: true,
      supportive: true
    },
    moderationStatus: 'approved',
    comments: [
      {
        id: 'comm-cio-01-1',
        authorName: 'Dr. Pradeep Subramanian',
        isAnonymous: false,
        authorRole: 'clinician',
        isVerifiedClinician: true,
        clinicianTitle: 'Chief of Arthroscopy & Sports Medicine',
        timeAgo: '4 hours ago',
        content: 'Great mindset, Arjun! Kinesiophobia (fear of movement) is very common in young athletes after ACL repair. The locked extension brace protects the graft construct from shear forces. Keep up the disciplined isometric quadriceps sets.',
        likesCount: 27,
        userLiked: true
      }
    ]
  },
  {
    id: 'post-cio-02',
    orgId: 'cio-ortho',
    title: 'Combating post-op sleep disruption: What worked for sleeping with a full knee brace',
    content: 'Sleeping flat on your back with a full-length hinged knee brace locked in extension can be awkward for side sleepers. I found that placing a body pillow parallel to my torso and resting my arms comfortably kept me from trying to roll over during the night. Has anyone found other positions that helped?',
    category: 'general_questions',
    authorName: 'Sprinter2026',
    isAnonymous: true,
    authorRole: 'patient',
    timeAgo: '1 day ago',
    reactions: {
      helpful: 33,
      supportive: 24,
      celebrate: 11
    },
    userReactions: {
      helpful: true
    },
    moderationStatus: 'approved',
    comments: [
      {
        id: 'comm-cio-02-1',
        authorName: 'Physiotherapist Vignesh',
        isAnonymous: false,
        authorRole: 'clinician',
        isVerifiedClinician: true,
        clinicianTitle: 'Sports Rehabilitation Lead',
        timeAgo: '18 hours ago',
        content: 'If side sleeping is necessary, you can lie on the non-operated side ONLY with a thick, firm pillow placed between both knees and lower legs to maintain parallel alignment and prevent rotational torque on the operated joint.',
        likesCount: 19,
        userLiked: true
      }
    ]
  }
];
