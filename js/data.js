/*
  EDIT THIS FILE to change what the portfolio says.
  Nothing here needs a build step: save, and refresh the browser.

  A project looks like this:
    title    Name of the project
    kind     "Funnel", "Automation", "Website" or "Web app"
    client   Who it was for
    year     When you built it
    role     What YOU did. Keep it accurate: clients ask about this.
    summary  Two or three sentences
    tools    List of tools
    image    File in assets/projects/, or null to show no screenshot
    link     Public URL, or null for no button
    linkText Button label
    flow     Steps, in order. type is "start", "check" or "do".
             Add  otherwise: "..."  to a "check" for the other branch.
    show     false hides the project without deleting it
*/

const PROFILE = {
  email: "jasoninosante26@gmail.com",
  // Shown beside the email button, in this order. A link left as null stays hidden.
  links: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/jason-evio-inosante-7936a9356" },
    { name: "GitHub", url: "https://github.com/Lazyier26" },
    { name: "Credly", url: null },
    { name: "Facebook", url: null }, // a professional page, not your personal profile
  ],
};

const PROJECTS = [
  {
    title: "Event registration with one-time discount codes",
    kind: "Funnel",
    client: "Xcel Hub Training Services",
    year: "2026",
    role: "Built the funnel and its workflow",
    summary:
      "One registration page that works for any event. Each person who signs up gets a ticket by email with their name and a discount code that works once. If a code cannot be created, the team is told straight away.",
    tools: ["GoHighLevel", "Forms", "Coupons", "Email"],
    image: "event-registration.webp",
    link: "https://www.xcelhubtrainingservices.com/freetraining",
    linkText: "Open the funnel",
    flow: [
      { type: "start", text: "Registration form is submitted" },
      { type: "check", text: "Has this person had a ticket before?", otherwise: "Yes: stop, so nobody gets two codes" },
      { type: "do", text: "Create a one-time discount code" },
      { type: "check", text: "Was the code created?", otherwise: "No: tag the contact and alert the team" },
      { type: "do", text: "Save the code to the contact" },
      { type: "do", text: "Email the ticket with name and code" },
    ],
    show: true,
  },
  {
    title: "Public workshops in four cities",
    kind: "Automation",
    client: "Xcel Hub Training Services",
    year: "2026",
    role: "Built the payment and confirmation workflow",
    summary:
      "Buyers choose a city and a date, or a package. The workflow reads what they paid for, sends the confirmation that matches their workshop, and reminds the admin to reserve the seat.",
    tools: ["GoHighLevel", "Payments", "Email"],
    image: "public-workshops.webp",
    // The page is live, but dates, prices and slots currently show as "TBA" and "??".
    // When it is filled in, set: "https://www.xcelhubtrainingservices.com/public"
    link: null,
    linkText: "Open the page",
    flow: [
      { type: "start", text: "Payment is received" },
      { type: "check", text: "Single schedule or package?", otherwise: "Package: sort by city only" },
      { type: "check", text: "Which city and date?" },
      { type: "do", text: "Email the matching confirmation" },
      { type: "do", text: "Remind the admin to reserve the seat" },
    ],
    show: true,
  },
  {
    title: "Free AI webinar sign-up",
    kind: "Funnel",
    client: "Xcel Hub Training Services",
    year: "2026",
    role: "Set up the registration workflow and booking calendar",
    summary:
      "Registration for a live 90-minute webinar on Zoom. Registrants get the meeting details as soon as they sign up, then a reminder the day before and another an hour before it starts.",
    tools: ["GoHighLevel", "Calendars", "Zoom", "Email"],
    image: "ai-webinar.webp",
    link: "https://www.xcelhubtrainingservices.com/free-ai-webinar",
    linkText: "Open the page",
    flow: [
      { type: "start", text: "Webinar form is submitted" },
      { type: "do", text: "Tag the contact" },
      { type: "do", text: "Email the Zoom details" },
      { type: "do", text: "Remind them 24 hours before" },
      { type: "do", text: "Remind them 1 hour before" },
    ],
    show: true,
  },
  {
    title: "Certificates that match attendance",
    kind: "Automation",
    client: "Xcel Hub Training Services",
    year: "2026",
    role: "Designed the workflow and certificate template",
    summary:
      "For a two-day webinar, the certificate has to show the right number of hours. One day attended means 4 hours; both days means a single 8-hour certificate, sent after the second day.",
    tools: ["GoHighLevel", "Certificates", "Forms"],
    image: null,
    link: null,
    linkText: "",
    flow: [
      { type: "start", text: "Attendance form is submitted" },
      { type: "check", text: "One day or both?", otherwise: "Both: one certificate for 8 hours" },
      { type: "do", text: "Tag the contact and wait" },
      { type: "do", text: "Issue the 4-hour certificate" },
      { type: "do", text: "Email it to the attendee" },
    ],
    show: true,
  },
  {
    title: "Xcel Hub company website",
    kind: "Website",
    client: "Xcel Hub Training Services",
    year: "2026",
    role: "Website development, with the Xcel Hub team",
    summary:
      "The main site for a computer training center in Cubao, Quezon City. It covers training schedules, tutorials, workshops, client galleries and enquiries.",
    tools: ["GoHighLevel"],
    image: "xcel-hub-website.webp",
    link: "https://www.xcelhubtrainingservices.com/",
    linkText: "Visit the website",
    flow: [],
    show: true,
  },
  {
    title: "APPRAISE",
    kind: "Web app",
    client: "a PUP Institute of Technology capstone",
    year: "2026",
    role: "Application development, in a student team",
    summary:
      "A learning system that teaches human-computer interaction through six game modes: Streak, Schedule Quiz, Puzzle, Identify Me, Trivia Tower and Quiz Bee. Students, teachers and administrators each have their own area, with live notifications and one-time codes sent by email.",
    tools: ["Python", "Flask", "PostgreSQL", "JavaScript", "Socket.IO", "JWT"],
    image: null,
    link: null,
    linkText: "",
    flow: [],
    show: true,
  },
  {
    title: "Unified Internship Program website",
    kind: "Website",
    client: "UIP Inc.",
    year: "2025",
    role: "Team leader, frontend and backend",
    summary:
      "Internship information and online registration for students. Applicants fill in one form and attach their documents. Built with Liecha Isidto and Trishabelle Aviles.",
    tools: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "uip-website.webp",
    link: "https://github.com/Lazyier26/UIP-Version1",
    linkText: "See the code",
    flow: [],
    show: true,
  },

  /*
    ALSO IN YOUR GHL ACCOUNT. You were the last person to edit these, but a
    colleague created them or the creator is not recorded. Add one only if you
    really worked on it.
      Corporate Funnel                    /corporate
      PC Lit Cubao Workshops              /cubaotutorials
      Google Sheets and Data Studio 299   /google-sheets-and-data-studio-promo
      FREE Webinar Oct 5                  /webinaroct5
      Digital Skills, On-Site Training    /digitalskills632815-6259
      Xcel Hub website revamp             (not on a domain yet)
  */
];

const SKILLS = [
  { name: "Funnels and automation", detail: "GoHighLevel pages, forms, workflows, calendars, payments, certificates" },
  { name: "Web development", detail: "HTML, CSS, JavaScript, Python with Flask, PHP, PostgreSQL, MySQL" },
  { name: "Interface design", detail: "Figma" },
  { name: "Data and reporting", detail: "Google Looker Studio, Excel" },
  { name: "IT support", detail: "Computer hardware" },
];
