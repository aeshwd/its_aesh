const SITE_DATA = {
  profile: {
    name: "Aesh Goswami",
    phone: "+91 7626915690",
    email: "aeshgoswamiwd@gmail.com",
    photo: "profile.jpeg"
  },
  journey: [
    {
      year: "Class 1st – 6th",
      title: "Dream Land Public School, Jammu",
      location: "Jammu, J&K, India",
      description: "Built my foundational academic base and early discipline at Dream Land Public School—recognized in Jammu for strong primary education, personal mentorship, and co-curricular encouragement."
    },
    {
      year: "Class 6th – 8th",
      title: "Kendriya Vidyalaya (KV), Jammu",
      location: "Jammu, J&K, India",
      description: "Studied under the prestigious Kendriya Vidyalaya Sangathan (central government school network known nationwide for high CBSE academic benchmarks, science exhibitions, and disciplined all-round growth)."
    },
    {
      year: "Class 9th – 12th",
      title: "Dass & Brown World School, Ferozepur",
      location: "Ferozepur, Punjab, India",
      description: "Completed senior secondary schooling at Dass & Brown World School—ranked among Punjab's premier CBSE institutions and celebrated for global exposure, modern infrastructure, and leadership development."
    },
    {
      year: "Higher Education • Tech",
      title: "Bachelor of Computer Applications (BCA) — Manipal University Jaipur",
      location: "Jaipur, Rajasthan, India",
      description: "Pursued BCA from Manipal University Jaipur (NAAC A+ accredited university), mastering computer programming, software architecture, databases, and modern web technologies."
    },
    {
      year: "International Diploma • Canada",
      title: "Diploma in Website Developing — University of British Columbia (UBC)",
      location: "British Columbia, Canada",
      description: "Earned a specialized Diploma in Website Developing from the University of British Columbia—consistently ranked among the top 3 universities in Canada and top 40 globally—sharpening full-stack frontend and UI/UX engineering skills."
    },
    {
      year: "2025 – Present • Medical",
      title: "MBBS — North Caucasian State Academy (NCSA)",
      location: "Cherkessk, Russian Federation",
      description: "Enrolled in the MBBS program at North Caucasian State Academy from 2025—a respected federal medical institution in Russia recognized by WHO and NMC, gaining clinical foundations and international medical experience."
    },
    {
      year: "Ventures & Leadership",
      title: "Founder — SkylineSyntax Enterprises, Medrus & Fast N Furious Badminton Academy",
      location: "India & Global",
      description: "Alongside academics, founded Udyam-registered web agency SkylineSyntax Enterprises, foreign medical guide Medrus, and Fast N Furious Badminton Academy."
    }
  ],
  visasAndTravel: [
    {
      country: "Russian Federation",
      code: "RUS",
      flag: "🇷🇺",
      visaType: "Student & Multi-Entry Visa",
      year: "2025 – Present",
      cities: "Cherkessk • Mineralnye Vody • Moscow",
      highlights: "Pursuing MBBS at North Caucasian State Academy from 2025, experiencing Caucasus mountain culture and international medical training."
    },
    {
      country: "Canada",
      code: "CAN",
      flag: "🇨🇦",
      visaType: "Canadian Study / Travel Record",
      year: "Academic Milestone",
      cities: "Vancouver • British Columbia",
      highlights: "Associated with Diploma in Website Developing at the University of British Columbia (UBC) and North American exposure."
    },
    {
      country: "United Arab Emirates",
      code: "UAE",
      flag: "🇦🇪",
      visaType: "UAE Visa / International Hub",
      year: "2025 – 2026",
      cities: "Dubai (DXB)",
      highlights: "International transit hub and city exploration connecting Eurasia, North America, and South Asia."
    },
    {
      country: "India",
      code: "IND",
      flag: "🇮🇳",
      visaType: "Home Base & Origin",
      year: "Permanent",
      cities: "Jammu • Ferozepur • Jaipur • New Delhi • Bathinda",
      highlights: "Completed schooling across Jammu & Ferozepur, BCA at Manipal University Jaipur, and built SkylineSyntax Enterprises & Fast N Furious Badminton Academy."
    },
    {
      country: "Netherlands",
      code: "NLD",
      flag: "🇳🇱",
      visaType: "Schengen / European Visa",
      year: "European Log",
      cities: "Amsterdam • Rotterdam",
      highlights: "European travel across Dutch transit hubs, architecture, and international corridors."
    },
    {
      country: "Germany",
      code: "DEU",
      flag: "🇩🇪",
      visaType: "Schengen / European Visa",
      year: "European Log",
      cities: "Frankfurt • Berlin • Munich",
      highlights: "Central European travel experience across major aviation and academic hubs."
    },
    {
      country: "United Kingdom",
      code: "GBR",
      flag: "🇬🇧",
      visaType: "UK Visit / Entry Visa",
      year: "International",
      cities: "London • Manchester",
      highlights: "UK travel record exploring historic landmarks and global academic networks."
    }
  ],
  certificates: [
    {
      id: "cert-bdm-1",
      title: "School Games Federation of India (SGFI) — Under-14 Badminton (Participation)",
      issuer: "School Games Federation of India (SGFI)",
      category: "Leadership",
      date: "2017–18",
      credentialId: "certificates/Certificate 1",
      fileUrl: "certificate1.jpg",
      description: "Participation certificate in the School Games Federation of India (SGFI) Under-14 Badminton category for 2017–18."
    },
    {
      id: "cert-bdm-2",
      title: "Yonex Sunrise North Zone Badminton Championship — Udaipur",
      issuer: "Yonex Sunrise / North Zone Badminton",
      category: "Leadership",
      date: "2018",
      credentialId: "Certificate 2",
      fileUrl: "certificates/certificate2.jpg",
      description: "Yonex Sunrise North Zone Badminton Championship held in Udaipur (2018)."
    },
    {
      id: "cert-bdm-3",
      title: "30th Sub-Junior National Badminton Championship — Andhra Pradesh",
      issuer: "Sub-Junior National Badminton",
      category: "Leadership",
      date: "2016",
      credentialId: "Certificate 3",
      fileUrl: "certificates/certificate3.jpg",
      description: "30th Sub-Junior National Badminton Championship held in Andhra Pradesh (2016)."
    },
    {
      id: "cert-bdm-4",
      title: "28th Sub-Junior National Badminton Championship — Rohtak",
      issuer: "Sub-Junior National Badminton",
      category: "Leadership",
      date: "2014",
      credentialId: "Certificate 4",
      fileUrl: "certificates/certificate4.jpg",
      description: "28th Sub-Junior National Badminton Championship held in Rohtak (2014)."
    },
    {
      id: "cert-bdm-5",
      title: "Sub-Junior National Badminton Championship — Andhra Pradesh",
      issuer: "Sub-Junior National Badminton",
      category: "Leadership",
      date: "2017",
      credentialId: "Certificate 5",
      fileUrl: "certificates/certificate5.jpg",
      description: "Sub-Junior National Badminton Championship held in Andhra Pradesh (2017)."
    },
    {
      id: "cert-bdm-6",
      title: "Junior Open Prize Money Badminton Championship — Jalandhar",
      issuer: "Junior Open Prize Money Badminton",
      category: "Leadership",
      date: "Tournament Record",
      credentialId: "Certificate 6",
      fileUrl: "certificates/certificate6.jpg",
      description: "Junior Open Prize Money Badminton Championship held in Jalandhar."
    },
    {
      id: "cert-bdm-7",
      title: "Yonex Sunrise Sub-Junior National Badminton Championship — Bengaluru",
      issuer: "Yonex Sunrise / National Badminton",
      category: "Leadership",
      date: "2018",
      credentialId: "Certificate 7",
      fileUrl: "certificates/certificate7.jpg",
      description: "Yonex Sunrise Sub-Junior National Badminton Championship held in Bengaluru (2018)."
    },
    {
      id: "cert-bdm-8a",
      title: "Sub-Junior National Badminton Championship — Cuttack",
      issuer: "Sub-Junior National Badminton",
      category: "Leadership",
      date: "2013",
      credentialId: "Certificate 8 (1st)",
      fileUrl: "certificates/certificate8.jpg",
      description: "Sub-Junior National Badminton Championship held in Cuttack (2013)"
    },
    {
      id: "cert-bdm-8b",
      title: "Kendriya Vidyalaya Sangathan (KVS) Bhopal Region — 2nd Prize, Ujjain",
      issuer: "Kendriya Vidyalaya Sangathan (Bhopal Region)",
      category: "Leadership",
      date: "Regional Meet",
      credentialId: "Certificate 8 (2nd)",
      fileUrl: "certificates/certificate8 (1).jpg",
      description: "2nd Prize at Ujjain under Kendriya Vidyalaya Sangathan Bhopal Region" 
    },
    {
      id: "cert-bdm-9",
      title: "Kendriya Vidyalaya Sangathan (KVS) — New Delhi",
      issuer: "Kendriya Vidyalaya Sangathan",
      category: "Leadership",
      date: "2016",
      credentialId: "Certificate 9",
      fileUrl: "certificates/certificate9.jpg",
      description: "Kendriya Vidyalaya Sangathan championship in New Delhi (2016)."
    },
    {
      id: "cert-bdm-10",
      title: "Sub-Junior Badminton Championship — Andhra Pradesh",
      issuer: "Sub-Junior Badminton Championship",
      category: "Leadership",
      date: "2015",
      credentialId: "Certificate 10",
      fileUrl: "certificates/certificate10.jpg",
      description: "Sub-Junior Badminton Championship held in Andhra Pradesh (2015)."
    },
    {
      id: "cert-bdm-11",
      title: "Newspaper Cutting I",
      issuer: "Print Media Archive",
      category: "Leadership",
      date: "Press Clipping",
      credentialId: "Certificate 11",
      fileUrl: "certificates/certificate11.jpg",
      description: "Newspaper cutting archive entry I."
    },
    {
      id: "cert-bdm-12",
      title: "Newspaper Cutting II",
      issuer: "Print Media Archive",
      category: "Leadership",
      date: "Press Clipping",
      credentialId: "Certificate 12",
      fileUrl: "certificates/certificate12.jpg",
      description: "Newspaper cutting archive entry II."
    },
    {
      id: "cert-bdm-13",
      title: "Newspaper Cutting III",
      issuer: "Print Media Archive",
      category: "Leadership",
      date: "Press Clipping",
      credentialId: "Certificate 13",
      fileUrl: "certificates/certificate13.jpg",
      description: "Newspaper cutting archive entry III."
    },
    {
      id: "cert-bdm-14",
      title: "Badminton & Sports Archive — Certificate 14",
      issuer: "Sports & Credentials Archive",
      category: "Leadership",
      date: "Archive Record",
      credentialId: "Certificate 14",
      fileUrl: "certificates/certificate14.jpg",
      description: "Certificate 14 record in the badminton and sports archive."
    },
    {
      id: "cert-tech-1",
      title: "Diploma in Website Developing",
      issuer: "University of British Columbia (UBC), Canada",
      category: "Tech",
      date: "2025",
      credentialId: "UBC-WD-CAN",
      fileUrl: "certificates/ubc-web-diploma.pdf",
      pendingRelease: true,
      stampText: "TO BE PUBLISHED AS SOON AS POSSIBLE",
      description: "Diploma in Website Developing credential from the University of British Columbia (Canada). File release is pending and will be published as soon as possible."
    },
    {
      id: "cert-med-1",
      title: "STOP THE BLEED® Emergency Trauma & First Aid",
      issuer: "American College of Surgeons",
      category: "Medical",
      date: "2026",
      credentialId: "STB-2026-AG",
      pendingRelease: true,
      stampText: "TO BE PUBLISHED AS SOON AS POSSIBLE",
      fileUrl: "certificates/stop-the-bleed.pdf",
      description: "Certified in life-saving hemorrhage control, tourniquet application, and emergency trauma response."
    },
    {
      id: "cert-med-2",
      title: "Cardiopulmonary Resuscitation (CPR) Certificate",
      issuer: "Emergency & Clinical Training",
      category: "Medical",
      date: "2026",
      credentialId: "CPR-2026-AG",
      pendingRelease: true,
      stampText: "TO BE PUBLISHED AS SOON AS POSSIBLE",
      fileUrl: "certificates/cpr-certificate.pdf",
      description: "Certified in adult and pediatric cardiopulmonary resuscitation (CPR), airway support, and emergency resuscitation protocols."
    }
  ]
};