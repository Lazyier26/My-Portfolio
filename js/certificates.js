/*
  EDIT THIS FILE to change the Certificates and badges page.

  HIGHLIGHTS are shown large at the top. CERTIFICATES are listed below, by group.
    image  File in assets/certificates/, or null to list it without a picture
    show   false hides an entry without deleting it
*/

const HIGHLIGHTS = [
  {
    title: "Microsoft Office Specialist: Excel Associate",
    issuer: "Microsoft, through Certiport",
    date: "August 7, 2026",
    valid: "Valid for 5 years",
    summary:
      "An international certification earned by passing Microsoft's Excel exam for Microsoft 365 Apps. It shows I can build and edit workbooks with several sheets, and present data clearly in charts, budgets and performance reports.",
    skills: ["Excel", "Data entry and reporting", "Charts"],
    image: "microsoft-excel-associate.webp",
    size: [1300, 1005],
    link: "https://verify.certiport.com",
    linkText: "Verify with code rwos-uSze",
  },
  {
    title: "Visual Graphic Design NC III",
    issuer: "TESDA, Philippines",
    date: "June 5, 2023",
    valid: "Valid until June 4, 2028",
    summary:
      "A national certificate for people assessed as competent in design work. It covers logos, print media, user experience, user interfaces, product packaging, and booth and window displays.",
    skills: ["UI and UX design", "Logo design", "Print and packaging"],
    image: "tesda-visual-graphic-design.webp",
    size: [1100, 1090],
  },
  {
    title: "Computer Systems Servicing NC II",
    issuer: "TESDA, Philippines",
    date: "June 1, 2023",
    valid: "Valid until May 31, 2028",
    summary:
      "A national certificate for hands-on IT support. It covers installing and configuring computers, setting up networks and servers, and maintaining and repairing them.",
    skills: ["Hardware repair", "Networks", "Servers"],
    image: "tesda-computer-systems-servicing.webp",
    size: [1100, 1090],
  },
];

const BADGES = [
  {
    title: "Microsoft Office Specialist: Excel Associate (Microsoft 365 Apps)",
    issuer: "Microsoft, on Credly",
    date: "August 2026",
    summary: "The digital badge for the certification above. It confirms a working knowledge of Excel and the ability to complete tasks independently.",
    // Paste your public Credly badge link here to add a button.
    link: null,
    show: true,
  },
  {
    title: "Data Analysis Badge",
    issuer: "Xcel Hub Training Services",
    date: "November 2026",
    summary: "A digital badge for data analysis, awarded by Xcel Hub.",
    link: null, // Open the badge email, press "View Badge", and paste that page's address here.
    show: true,
  },
  // Hidden: sent in the same minute as a test of the USC webinar workflow.
  { title: "Data Management Badge", issuer: "Xcel Hub Training Services", date: "December 2026", summary: "", link: null, show: false },
];

const GROUPS = ["Xcel Hub training", "Internship", "AI and technology", "Design and data", "Career and community"];

const CERTIFICATES = [
  { group: "Xcel Hub training", title: "Microsoft Excel and Google Sheets Data Analytics Training", issuer: "GAL220 Business Support Services (Xcel Hub)", date: "April 2026", image: "xcel-hub-data-analytics.webp",
    summary: "A 3-day, 24-hour training in person with a Microsoft Certified Trainer. It covered data management and analysis, dashboard automation, formula syntax, and solving formula problems with AI." },
  { group: "Xcel Hub training", title: "Basic Google Looker Studio Dashboarding and Data Visualization", issuer: "GAL220 Business Support Services (Xcel Hub)", date: "February 2026", image: "xcel-hub-looker-studio.webp",
    summary: "A 4-hour virtual training on building dashboards and charts in Looker Studio." },
  { group: "Xcel Hub training", title: "Stop Fixing Formulas. Fix Your Data.", issuer: "Xcel Hub Training Services", date: "October 2026", image: null,
    summary: "Certificate of participation for a 2-hour live webinar on organizing spreadsheet data properly." },

  { group: "Internship", title: "300-hour internship", issuer: "Unified Internship Program (UIP) Inc.", date: "October 2025", image: "uip-internship.webp",
    summary: "Certificate of completion for 300 hours of internship through UIP, placed at Melham Construction Corporation." },

  { group: "AI and technology", title: "Asia AI Summit for Education 2026", issuer: "CUMULi Training Center", date: "July 2026", image: null,
    summary: "A two-day online summit on responsible AI, cybersecurity, digital citizenship and AI literacy, with speakers from Indonesia, India, Japan and the Philippines." },
  { group: "AI and technology", title: "AI-Tech Forward", issuer: "PUP Institute of Technology", date: "June 2026", image: "ai-tech-forward.webp",
    summary: "A two-day academic webinar on new ideas across engineering, information technology and management systems." },
  { group: "AI and technology", title: "AI for Education", issuer: "PUP Technology Festival 2025", date: "October 2025", image: "pup-ai-education.webp",
    summary: "Lecture Series 4, on using AI in teaching and learning." },
  { group: "AI and technology", title: "Digital Access and Inclusion", issuer: "PUP Technology Festival 2025", date: "October 2025", image: "pup-digital-inclusion.webp",
    summary: "Lecture Series 3, on making technology available to and usable by everyone." },
  { group: "AI and technology", title: "Introduction to Artificial Intelligence", issuer: "PUP Alumni Relations and Career Development Office", date: "April 2024", image: "pup-intro-ai.webp",
    summary: "A career development talk introducing artificial intelligence." },

  { group: "Design and data", title: "EXCELerate Smarter", issuer: "Integrated Office Solutions, Inc.", date: "February 2026", image: "excelerate-smarter.webp",
    summary: "A webinar on putting SUMIFS, COUNTIFS and AVERAGEIFS to practical use in data analysis." },
  { group: "Design and data", title: "Adobe Creative Cloud for Students and Employees", issuer: "PUP Technology Festival 2025", date: "October 2025", image: "pup-adobe-creative-cloud.webp",
    summary: "Lecture Series 5, on Adobe's creative tools for study and work." },
  { group: "Design and data", title: "Microsoft 365 Talk for Students and Employees", issuer: "PUP Technology Festival 2025", date: "October 2025", image: "pup-microsoft-365.webp",
    summary: "Lecture Series 2, on Microsoft 365 for study and work." },
  { group: "Design and data", title: "Graphic design training with Adobe Illustrator", issuer: "Ynzal Marketing Corporation", date: "September 2025", image: null,
    summary: "Certificate of completion for an Adobe webinar on graphic design for students." },

  { group: "Career and community", title: "Role Call: Gender-Responsive Spaces", issuer: "PUP Office Management and Information Technology Department", date: "June 2026", image: "role-call.webp",
    summary: "A webinar on building inclusive teams by giving everyone a clear role, using the RASCI method." },
  { group: "Career and community", title: "Draw the Line", issuer: "350 Pilipinas and PUP", date: "September 2025", image: "draw-the-line.webp",
    summary: "A campus event on climate solutions led by young people and their communities." },
  { group: "Career and community", title: "Participatory planning for urban communities", issuer: "PUP Alumni Webinar Series", date: "October 2024", image: "pup-urban-communities.webp",
    summary: "Training and workshop on involving communities in planning for sustainable development." },
  { group: "Career and community", title: "Resume writing and interview tips", issuer: "PUP Alumni Relations and Career Development Office", date: "June 2024", image: "pup-resume-interview.webp",
    summary: "A career development talk that also covered what employers look for in new graduates." },
  { group: "Career and community", title: "Passion and Purpose", issuer: "PUP Alumni Webinar Series", date: "April 2024", image: "pup-passion-purpose.webp",
    summary: "An alumni webinar from the Balik Sintang Paaralan series." },
  { group: "Career and community", title: "NSTPeace", issuer: "PUP National Service Training Program", date: "March 2024", image: "nstpeace.webp",
    summary: "An online discussion on peace education and community service, held for PUP's 120th anniversary." },
  { group: "Career and community", title: "COVID-19 preventive measures in the workplace", issuer: "TESDA Online Program", date: "May 2023", image: "tesda-covid-workplace.webp",
    summary: "An online course on keeping a workplace safe." },
  { group: "Career and community", title: "Pinas Forward GenLit webinar", issuer: "Pinas Forward Academy", date: "June 2021", image: "pinas-forward.webp",
    summary: "Certificate of participation for the June 18 GenLit webinar." },
];
