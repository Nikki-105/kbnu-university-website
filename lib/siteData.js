// Central content model for KBN University (Khaja Bandanawaz University, Kalaburagi)
// Edit this file to update copy across the whole site — it also feeds the
// AI search index and the AI program-recommender's context.

export const university = {
  name: "Khaja Bandanawaz University",
  shortName: "KBNU",
  tagline: "Educating Humanity",
  founded: 2018,
  city: "Kalaburagi (Gulbarga), Karnataka, India",
  status: "Religious minority university, established by Act No. 18 of the Karnataka State Legislature",
  email: "admissions@kbn.university",
  phone: "+91 90351 22065",
  address: "KBNU Campus, Rauza-e-Buzurg, Kalaburagi, Karnataka 585104",
};

export const stats = [
  { label: "Established", value: "2018" },
  { label: "Faculties", value: "9" },
  { label: "Programs Offered", value: "50+" },
  { label: "Campus Area", value: "56,676 m²" },
];

export const faculties = [
  {
    slug: "medicine",
    name: "Faculty of Medical Sciences",
    summary:
      "MBBS and allied health programs built around clinical training in a fully equipped 500+ bed teaching hospital.",
    programs: ["MBBS", "MD (Doctor of Medicine)", "Allied Health Sciences"],
    keywords: "Medicine Medical MBBS Doctor Surgery Physician Clinical Hospital Healthcare",
    icon: "stethoscope",
  },
  {
    slug: "engineering",
    name: "Faculty of Engineering & Technology",
    summary:
      "Undergraduate and postgraduate engineering with labs across Computer Science, Civil, Mechanical, AI and Electronics.",
    programs: ["B.E. / B.Tech", "M.Tech", "Diploma in Engineering"],
    keywords: "Engineering Technology B.Tech B.E. Computer Science Software AI Robotics Mechanical Civil",
    icon: "cpu",
  },
  {
    slug: "nursing",
    name: "Faculty of Nursing",
    summary:
      "Hands-on nursing education paired with hospital placements, intensive care training and community health.",
    programs: ["B.Sc. Nursing", "M.Sc. Nursing", "GNM"],
    keywords: "Nursing Nurse Health Clinical Patient Care B.Sc Nursing",
    icon: "heart-pulse",
  },
  {
    slug: "law",
    name: "Faculty of Law",
    summary:
      "A five-year integrated law program and postgraduate law studies grounded in moot court practice and legal scholarship.",
    programs: ["BA LLB (Hons)", "LLM"],
    keywords: "Law Lawyer Legal BA LLB LLM Moot Court Judiciary Corporate Law",
    icon: "scale",
  },
  {
    slug: "education",
    name: "Faculty of Education",
    summary:
      "Teacher-training programs preparing educators and pedogogical experts for schools across Karnataka and beyond.",
    programs: ["B.Ed", "M.Ed"],
    keywords: "Education Teaching B.Ed M.Ed School Pedagogy Teacher Training",
    icon: "graduation-cap",
  },
  {
    slug: "commerce-management",
    name: "Faculty of Commerce & Management",
    summary:
      "Business, finance, accounting and executive management education with an emphasis on global entrepreneurship.",
    programs: ["B.Com", "BBA", "MBA"],
    keywords: "Commerce Management Business B.Com BBA MBA Finance Accountancy Marketing",
    icon: "briefcase",
  },
  {
    slug: "sciences",
    name: "Faculty of Sciences",
    summary:
      "Core and applied science degrees across physics, chemistry, biotechnology, mathematics and computer applications.",
    programs: ["B.Sc.", "M.Sc."],
    keywords: "Sciences Physics Chemistry Biology Maths Biotechnology B.Sc M.Sc Lab Research",
    icon: "flask-conical",
  },
  {
    slug: "arts-humanities",
    name: "Faculty of Arts, Humanities & Social Sciences",
    summary:
      "Liberal-arts programs spanning literature, history, sociology, psychology and mass communication.",
    programs: ["B.A.", "M.A.", "Mass Communication & Media"],
    keywords: "Arts Humanities Social Sciences Sociology Journalism Media Communication B.A M.A",
    icon: "book-open",
  },
  {
    slug: "languages",
    name: "Faculty of Languages",
    summary:
      "Language and linguistics programs including Arabic, Urdu, Persian, Deccani studies, Kannada and English literature.",
    programs: ["B.A. Languages", "M.A. Languages"],
    keywords: "Languages Arabic Urdu English Kannada Linguistics Literature Heritage",
    icon: "languages",
  },
];

export const researchAreas = [
  {
    title: "Public Health & Community Medicine",
    body: "Clinical and epidemiological research carried out through the teaching hospital and community outreach camps across Kalaburagi district.",
  },
  {
    title: "Applied Engineering & Computing",
    body: "Applied labs in embedded systems, renewable energy and computer science, several running joint projects with regional industry partners.",
  },
  {
    title: "Islamic Studies & Sufi Heritage",
    body: "Scholarship connected to the legacy of Khaja Bandanawaz Gesudaraz and the region's Deccani intellectual history.",
  },
  {
    title: "Social Sciences & Minority Education",
    body: "Studies on access to higher education, minority-institution governance and regional development in North Karnataka.",
  },
];

export const studentLife = [
  {
    title: "Hostels",
    body: "Separate, well-furnished hostel blocks for men and women with dining halls and common study rooms.",
  },
  {
    title: "Sports",
    body: "The Khaja Bandanawaz House of Sports offers stadium facilities for cricket, football, athletics, and indoor games.",
  },
  {
    title: "Health Facilities",
    body: "An on-campus health centre backed by the university's own teaching hospital for emergencies.",
  },
  {
    title: "Clubs & Societies",
    body: "Cultural, literary, NCC/NSS and departmental clubs running events through the academic year.",
  },
  {
    title: "Wellness & Counseling",
    body: "A Counseling & Wellness Centre supporting student mental health, alongside an Anti-Ragging Cell and Grievance Redressal Committee.",
  },
  {
    title: "Library",
    body: "Faculty-wise libraries stocked with texts and journals across Medicine, Engineering, Science, Commerce and Arts.",
  },
];

export const admissionsSteps = [
  {
    title: "Choose your program",
    body: "Explore faculties and shortlist a UG, PG, diploma or PhD program that fits your interests.",
  },
  {
    title: "Check eligibility",
    body: "Review the qualifying marks and entrance-exam requirements listed for your chosen program.",
  },
  {
    title: "Submit application",
    body: "Complete the online application with academic records and required documents.",
  },
  {
    title: "Entrance / merit review",
    body: "Depending on the program, appear for the relevant entrance exam or be evaluated on merit.",
  },
  {
    title: "Confirm your seat",
    body: "Pay the admission fee and complete document verification to lock in your seat.",
  },
];

// Flat content index used by the client-side AI-assisted search (Fuse.js).
export const searchIndex = [
  { title: "About KBNU", url: "/about", section: "About", body: "History, chancellor, vision, governance, act and statutes of Khaja Bandanawaz University Kalaburagi." },
  { title: "Admissions & Fee Structure", url: "/admissions", section: "Admissions", body: "Admission process 2026, guidelines, PhD admissions, fee structure, fee refund policy." },
  { title: "Research at KBNU", url: "/research", section: "Research", body: "Research areas, publications, academic collaborations, labs, innovation." },
  { title: "Student Life & Hostels", url: "/student-life", section: "Campus", body: "Hostels, sports facilities, health facilities, wellness center, clubs, dining." },
  { title: "Contact KBNU", url: "/contact", section: "Contact", body: "Contact details, campus address, phone, email, map, Kalaburagi." },
  { title: "Academics Overview", url: "/academics", section: "Academics", body: "All faculties and programs offered at KBNU: Medicine, MBBS, Engineering, Nursing, Law, Education, Commerce, Sciences, Arts, Languages." },
  ...faculties.map((f) => ({
    title: f.name,
    url: `/academics#${f.slug}`,
    section: "Academics",
    body: `${f.summary} Programs: ${f.programs.join(", ")}. Keywords: ${f.keywords || ""}`,
  })),
];
