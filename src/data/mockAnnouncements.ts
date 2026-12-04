import { AnnouncementOpportunity, Innovation } from '@/types/innovategram';

export const demoOpportunities: AnnouncementOpportunity[] = [
  {
    id: 'OPP-DEMO-2026-01',
    title: {
      en: 'Agricultural Innovation Support Programme',
      hi: 'कृषि नवाचार सहायता कार्यक्रम',
      gu: 'કૃષિ આવિષ્કાર સહાય કાર્યક્રમ'
    },
    institution: 'Gujarat Agricultural Innovation Centre',
    shortDescription: {
      en: 'Seeking practical innovations that improve irrigation efficiency, reduce agricultural waste and address farming challenges.',
      hi: 'सिंचाई दक्षता बढ़ाने, कृषि अपशिष्ट कम करने और खेती की चुनौतियों को हल करने वाले व्यावहारिक नवाचारों की तलाश।',
      gu: 'સિંચાઈ કાર્યક્ષમતા વધારતા, ખેતીનો કચરો ઘટાડતા અને ખેતીની સમસ્યાઓ ઉકેલતા વ્યવહારુ આવિષ્કારોની શોધ.'
    },
    fullDescription: {
      en: 'The Gujarat Agricultural Innovation Centre invites grassroots inventors, farmers, and rural mechanics to apply for technical mentorship, field trials across Krishi Vigyan Kendras, and prototype refinement grants for practical farming tools and irrigation technologies.',
      hi: 'गुजरात कृषि नवाचार केंद्र जमीनी आविष्कारकों, किसानों और ग्रामीण मैकेनिकों को कृषि विज्ञान केंद्रों में फील्ड परीक्षण, तकनीकी मार्गदर्शन और प्रोटोटाइप अनुदान के लिए आमंत्रित करता है।',
      gu: 'ગુજરાત કૃષિ આવિષ્કાર કેન્દ્ર ગ્રામીણ શોધકો, ખેડૂતો અને કારીગરોને કૃષિ વિજ્ઞાન કેન્દ્રો ખાતે ફિલ્ડ ટ્રાયલ, તકનીકી માર્ગદર્શન અને પ્રોટોટાઇપ સહાય માટે આમંત્રિત કરે છે.'
    },
    sector: 'Agriculture',
    sectorLabel: 'Agriculture',
    location: 'Gujarat',
    postedDate: '2026-11-10',
    deadline: '2026-12-31',
    eligibility: {
      en: 'Individual rural innovators, farmers, mechanics, or village-level groups with a working idea or prototype in agriculture.',
      hi: 'कृषि क्षेत्र में कार्यशील विचार या प्रोटोटाइप रखने वाले व्यक्तिगत ग्रामीण आविष्कारक, किसान या ग्राम समूह।',
      gu: 'ખેતી ક્ષેત્રમાં વ્યવહારુ વિચાર કે પ્રોટોટાઇપ ધરાવતા વ્યક્તિગત ગ્રામીણ શોધકો, ખેડૂતો અથવા જૂથો.'
    },
    supportOffered: {
      en: 'Field validation support, workshop fabrication access, and up to ₹2.5 Lakh prototype grant.',
      hi: 'फील्ड सत्यापन सहायता, कार्यशाला निर्माण सुविधा और ₹2.5 लाख तक का प्रोटोटाइप अनुदान।',
      gu: 'ફિલ્ડ ચકાસણી સહાય, વર્કશોપ સુવિધા અને ₹૨.૫ લાખ સુધીની પ્રોટોટાઇપ સહાય.'
    },
    keywords: ['irrigation', 'farming', 'agricultural', 'waste', 'weeder', 'crop', 'soil', 'solar'],
    isDemo: true
  },
  {
    id: 'OPP-DEMO-2026-02',
    title: {
      en: 'Water Conservation Innovation Challenge',
      hi: 'जल संरक्षण नवाचार चुनौती',
      gu: 'જળ સંરક્ષણ આવિષ્કાર ચેલેન્જ'
    },
    institution: 'State Water Innovation Incubator',
    shortDescription: {
      en: 'Looking for affordable solutions for water conservation, groundwater monitoring and efficient water usage.',
      hi: 'जल संरक्षण, भूजल निगरानी और कुशल जल उपयोग के लिए किफायती समाधानों की तलाश।',
      gu: 'જળ સંરક્ષણ, ભૂગર્ભજળ દેખરેખ અને કાર્યક્ષમ પાણીના ઉપયોગ માટે પરવડે તેવા ઉકેલોની શોધ.'
    },
    fullDescription: {
      en: 'State Water Innovation Incubator is scouting low-cost rural solutions for rainwater harvesting, micro-irrigation, portable water testing, and village-level groundwater management for semi-arid districts.',
      hi: 'राज्य जल नवाचार इनक्यूबेटर अर्ध-शुष्क जिलों के लिए वर्षा जल संचयन, सूक्ष्म सिंचाई, पोर्टेबल जल जांच और ग्राम-स्तरीय भूजल प्रबंधन के किफायती समाधानों की खोज कर रहा है।',
      gu: 'સ્ટેટ વોટર ઇનોવેશન ઇન્ક્યુબેટર અર્ધ-સૂકા જિલ્લાઓ માટે વરસાદી પાણી સંગ્રહ, સૂક્ષ્મ સિંચાઈ, પોર્ટેબલ પાણી પરીક્ષણ અને જળ સંરક્ષણના ઓછા ખર્ચના ઉકેલો શોધી રહ્યું છે.'
    },
    sector: 'Water and Sanitation',
    sectorLabel: 'Water & Environment',
    location: 'Gujarat',
    postedDate: '2026-11-15',
    deadline: '2027-01-15',
    eligibility: {
      en: 'Open to rural creators, students, and community technicians developing water-saving or water-monitoring innovations.',
      hi: 'जल बचत या जल गुणवत्ता निगरानी नवाचार विकसित करने वाले ग्रामीण आविष्कारकों, छात्रों और तकनीशियनों के लिए खुला।',
      gu: 'પાણી બચાવવા અથવા પાણીની ગુણવત્તા ચકાસવાના આવિષ્કાર બનાવતા ગ્રામીણ શોધકો, વિદ્યાર્થીઓ અને ટેકનિશિયનો માટે ખુલ્લું.'
    },
    supportOffered: {
      en: 'Laboratory testing, pilot deployment in 10 gram panchayats, and incubation mentorship.',
      hi: 'प्रयोगशाला परीक्षण, 10 ग्राम पंचायतों में पायलट तैनाती और इनक्यूबेशन मार्गदर्शन।',
      gu: 'લેબોરેટરી પરીક્ષણ, ૧૦ ગ્રામ પંચાયતોમાં પાયલોટ અમલીકરણ અને ઇન્ક્યુબેશન માર્ગદર્શન.'
    },
    keywords: ['water', 'irrigation', 'groundwater', 'filtration', 'drip', 'quality', 'conservation'],
    isDemo: true
  },
  {
    id: 'OPP-DEMO-2026-03',
    title: {
      en: 'Affordable Healthcare Solutions Programme',
      hi: 'किफायती स्वास्थ्य सेवा समाधान कार्यक्रम',
      gu: 'પરવડે તેવા આરોગ્ય ઉકેલો કાર્યક્રમ'
    },
    institution: 'Health Technology Incubation Centre',
    shortDescription: {
      en: 'Inviting innovations that improve accessibility and affordability of healthcare solutions.',
      hi: 'स्वास्थ्य सेवाओं की पहुंच और किफायत में सुधार करने वाले नवाचारों को आमंत्रित किया जाता है।',
      gu: 'આરોગ્ય સેવાઓની પહોંચ અને પરવડે તેવી કિંમતમાં સુધારો કરતા આવિષ્કારોને આમંત્રણ.'
    },
    fullDescription: {
      en: 'Health Technology Incubation Centre supports frugal medical devices, assistive aids for elders and persons with disabilities, and low-cost diagnostic tools built for rural clinics and ASHA health workers.',
      hi: 'स्वास्थ्य प्रौद्योगिकी इनक्यूबेशन केंद्र ग्रामीण क्लीनिकों और आशा कार्यकर्ताओं के लिए बने किफायती चिकित्सा उपकरणों, सहायक उपकरणों और जांच साधनों का समर्थन करता है।',
      gu: 'હેલ્થ ટેકનોલોજી ઇન્ક્યુબેશન સેન્ટર ગ્રામીણ ક્લિનિક અને આશા કાર્યકરો માટે બનેલા ઓછા ખર્ચના તબીબી અને સહાયક સાધનોને સહાય પૂરી પાડે છે.'
    },
    sector: 'Healthcare',
    sectorLabel: 'Healthcare',
    location: 'India (National)',
    postedDate: '2026-11-18',
    deadline: '2027-01-31',
    eligibility: {
      en: 'Grassroots innovators, local fabricators, and health workers building affordable care or assistive tools.',
      hi: 'किफायती स्वास्थ्य देखभाल या सहायक उपकरण बनाने वाले जमीनी आविष्कारक और स्वास्थ्य कार्यकर्ता।',
      gu: 'પરવડે તેવા આરોગ્ય કે સહાયક સાધનો બનાવતા ગ્રામીણ શોધકો અને આરોગ્ય કાર્યકરો.'
    },
    supportOffered: {
      en: 'Clinical calibration mentorship, safety certification guidance, and seed pilot funding.',
      hi: 'क्लिनिकल कैलिब्रेशन मार्गदर्शन, सुरक्षा प्रमाणन सहायता और सीड पायलट फंडिंग।',
      gu: 'ક્લિનિકલ કેલિબ્રેશન માર્ગદર્શન, સલામતી પ્રમાણપત્ર સહાય અને પાયલોટ ફંડિંગ.'
    },
    keywords: ['health', 'medical', 'assistive', 'grip', 'oximeter', 'patient', 'care', 'clinic'],
    isDemo: true
  }
];

export const demoAnnouncementInnovations: Innovation[] = [
  {
    id: 'KHJ-DEMO-2026-01',
    title: {
      en: 'Low-Cost Solar-Powered Irrigation Controller',
      hi: 'कम लागत वाला सौर-ऊर्जा चालित सिंचाई नियंत्रक',
      gu: 'ઓછા ખર્ચનું સોલાર સંચાલિત સિંચાઈ નિયંત્રક'
    },
    problem: {
      en: 'High electricity and water consumption in irrigation.',
      hi: 'सिंचाई में अत्यधिक बिजली और पानी की खपत।',
      gu: 'સિંચાઈમાં વીજળી અને પાણીનો વધુ પડતો વપરાશ.'
    },
    solution: {
      en: 'A low-cost irrigation controller designed to regulate water supply using solar-powered automation.',
      hi: 'सौर-ऊर्जा चालित स्वचालन के माध्यम से पानी की आपूर्ति नियंत्रित करने वाला कम लागत का सिंचाई नियंत्रक।',
      gu: 'સોલાર સંચાલિત ઓટોમેશન દ્વારા પાણીનો પુરવઠો નિયંત્રિત કરતું ઓછા ખર્ચનું સિંચાઈ નિયંત્રક.'
    },
    originalLanguage: 'gu',
    originalTranscript: 'ખેતરમાં મોટર અને પાણી બચાવવા માટે અમે સોલાર પેનલથી ચાલતું સસ્તું સિંચાઈ કંટ્રોલર બનાવ્યું છે.',
    media: [
      {
        id: 'demo-m1',
        type: 'photo',
        url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
        caption: 'Solar-powered automated valve controller unit (Demonstration Record)'
      }
    ],
    sector: 'Agriculture',
    subsector: 'Renewable Energy / Smart Irrigation',
    stage: 'Prototype',
    status: 'Pending Review',
    location: {
      state: 'Gujarat',
      district: 'Anand',
      villageOrTown: 'Anand',
      lat: 22.5645,
      lng: 72.9289,
      isApproximate: true
    },
    innovatorName: 'Rajesh Patel',
    innovatorContactProtected: true,
    innovatorPhoneMasked: '+91 98251 •••••',
    submissionDate: '2026-11-22',
    submissionType: 'combined',
    aiConfidenceScore: 93,
    keywords: ['solar', 'irrigation', 'controller', 'automation', 'agriculture', 'renewable energy'],
    potentialApplications: ['Smallholder farms', 'Drip irrigation scheduling', 'Off-grid borewells'],
    isSampleData: true
  },
  {
    id: 'KHJ-DEMO-2026-02',
    title: {
      en: 'Portable Water Quality Monitoring Device',
      hi: 'पोर्टेबल जल गुणवत्ता निगरानी उपकरण',
      gu: 'પોર્ટેબલ પાણીની ગુણવત્તા તપાસતું સાધન'
    },
    problem: {
      en: 'Limited access to affordable water-quality monitoring.',
      hi: 'किफायती जल-गुणवत्ता निगरानी की सीमित उपलब्धता।',
      gu: 'પરવડે તેવી પાણીની ગુણવત્તા તપાસવાની સુવિધાનો અભાવ.'
    },
    solution: {
      en: 'A portable device intended to help users monitor basic water-quality parameters.',
      hi: 'उपयोगकर्ताओं को पानी की बुनियादी गुणवत्ता मापदंडों की निगरानी में मदद करने वाला पोर्टेबल उपकरण।',
      gu: 'વપરાશકર્તાઓને પાણીના મૂળભૂત ગુણવત્તા માપદંડો તપાસવામાં મદદ કરતું પોર્ટેબલ સાધન.'
    },
    originalLanguage: 'gu',
    originalTranscript: 'ગામડામાં પીવાના પાણીની શુદ્ધતા તરત તપાસવા માટે અમે હાથમાં રહી શકે તેવું નાનું સાધન બનાવ્યું છે.',
    media: [
      {
        id: 'demo-m2',
        type: 'photo',
        url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
        caption: 'Handheld water sensor probe prototype (Demonstration Record)'
      }
    ],
    sector: 'Water and Sanitation',
    subsector: 'Water & Environment',
    stage: 'Prototype',
    status: 'Pending Review',
    location: {
      state: 'Gujarat',
      district: 'Vadodara',
      villageOrTown: 'Vadodara',
      lat: 22.3072,
      lng: 73.1812,
      isApproximate: true
    },
    innovatorName: 'Meera Shah',
    innovatorContactProtected: true,
    innovatorPhoneMasked: '+91 98790 •••••',
    submissionDate: '2026-11-24',
    submissionType: 'voice',
    aiConfidenceScore: 91,
    keywords: ['water quality', 'portable', 'monitoring', 'groundwater', 'environment'],
    potentialApplications: ['Gram panchayat water testing', 'Rural schools', 'Borewell safety checks'],
    isSampleData: true
  },
  {
    id: 'KHJ-DEMO-2026-03',
    title: {
      en: 'Affordable Assistive Grip Mechanism',
      hi: 'किफायती सहायक ग्रिप तंत्र',
      gu: 'પરવડે તેવી સહાયક ગ્રિપ મિકેનિઝમ'
    },
    problem: {
      en: 'Difficulty gripping everyday objects for people with reduced hand strength.',
      hi: 'कम हाथ की ताकत वाले लोगों के लिए रोजमर्रा की वस्तुओं को पकड़ने में कठिनाई।',
      gu: 'હાથની નબળી પકડ ધરાવતા લોકો માટે રોજિંદી વસ્તુઓ પકડવામાં મુશ્કેલી.'
    },
    solution: {
      en: 'A mechanical attachment designed to improve grip and usability during everyday activities.',
      hi: 'दैनिक गतिविधियों के दौरान पकड़ और उपयोगिता में सुधार के लिए डिज़ाइन किया गया एक यांत्रिक उपकरण।',
      gu: 'રોજિંદા કાર્યો દરમિયાન પકડ અને સરળતા સુધારવા માટે બનાવેલ યાંત્રિક સાધન.'
    },
    originalLanguage: 'hi',
    originalTranscript: 'जिन बुजुर्गों या मरीजों के हाथ की पकड़ कमजोर होती है, उनके लिए रोज के काम आसान बनाने वाला सस्ता यांत्रिक ग्रिप बनाया है।',
    media: [
      {
        id: 'demo-m3',
        type: 'photo',
        url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
        caption: 'Mechanical assistive grip attachment concept (Demonstration Record)'
      }
    ],
    sector: 'Assistive Technology',
    subsector: 'Healthcare / Assistive Technology',
    stage: 'Idea',
    status: 'Pending Review',
    location: {
      state: 'Gujarat',
      district: 'Ahmedabad',
      villageOrTown: 'Ahmedabad',
      lat: 23.0225,
      lng: 72.5714,
      isApproximate: true
    },
    innovatorName: 'Amit Parmar',
    innovatorContactProtected: true,
    innovatorPhoneMasked: '+91 94260 •••••',
    submissionDate: '2026-11-25',
    submissionType: 'photo',
    aiConfidenceScore: 89,
    keywords: ['assistive', 'grip', 'healthcare', 'mobility', 'elderly'],
    potentialApplications: ['Rehabilitation centers', 'Elderly daily living', 'Rural health clinics'],
    isSampleData: true
  }
];
