
import React from 'react';
import { 
  Building2, 
  ReceiptIndianRupee, 
  ShieldCheck, 
  FileSignature, 
  WalletCards, 
  Briefcase,
  MessageSquare,
  LayoutDashboard,
  Mail,
  PieChart,
  BadgePercent,
  Nfc,
  Box,
  Rocket,
  Utensils,
  Store,
  Globe,
  Fingerprint,
  UserCheck,
  Calculator,
  GanttChart,
  Megaphone,
  Sparkles,
  Banknote,
  FileText,
  Download,
  Lightbulb,
  ExternalLink,
  Trophy,
  GraduationCap,
  Mic2,
  Medal,
  Award,
  Search,
  CheckCircle
} from 'lucide-react';

export const COMPANY_NAME = "YOUR STARTUP CA";
export const TAGLINE = "More Than Just an Accountant";
export const FOUNDER = "CA Yashank Rajawat";
export const LOCATION = "Udaipur, Rajasthan";
export const PHONE_NUMBER = "6350651667";

/**
 * Generates a WhatsApp link with an encoded pre-filled message.
 */
export const getWhatsAppLink = (message?: string) => {
  const baseUrl = `https://wa.me/91${PHONE_NUMBER}`;
  if (!message) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
};

export const WHATSAPP_LINK = getWhatsAppLink("Hello! I'm interested in Your Startup CA services. Can you please guide me?");

export const FOUNDER_ACCOLADES = [
  { icon: Mic2, label: "ICAI Speaker", description: "Expert speaker on modern taxation and startup compliance at various ICAI forums." },
  { icon: Trophy, label: "Olympiad Winner", description: "Consistently ranked at top levels in competitive mathematics and logic olympiads." },
  { icon: Medal, label: "National Chess Player", description: "Represented at national levels, bringing strategic depth to financial advisory." },
  { icon: Award, label: "ICAI Indoor Chess Champion", description: "Crowned Indoor Chess Champion at ICAI, showcasing analytical prowess and strategic thinking." },
  { icon: GraduationCap, label: "IIM Indore Alumni", description: "Completed specialized management programmes and internships at IIM Indore." }
];

export const CERTIFICATES = [
  { 
    title: "Product Management Professional", 
    issuer: "LinkedIn Learning | Aha!", 
    skills: "Product Roadmap, Strategy",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "Six Sigma: Green Belt", 
    issuer: "LinkedIn Learning", 
    skills: "Process Optimization, Quality",
    image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "Data Science Professional", 
    issuer: "KNIME", 
    skills: "AI for Business, Data Science",
    image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "Robust Financial Modeling", 
    issuer: "Corporate Finance", 
    skills: "Valuation, Financial Analysis",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "Audit and Due Diligence", 
    issuer: "LinkedIn Learning", 
    skills: "Auditing, Operational Best Practices",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "Finance Foundations: Income Tax", 
    issuer: "LinkedIn Learning", 
    skills: "Taxation Law, Compliance",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "Master Key Financial Analyst Skills", 
    issuer: "LinkedIn Learning", 
    skills: "Modeling, Projections",
    image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "Making Business Projections", 
    issuer: "PMI Authorized Partner", 
    skills: "Financial Projection, Planning",
    image: "https://images.unsplash.com/photo-1512433990356-47a61d3d9af7?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "BA & PM Collaboration", 
    issuer: "IIBA Endorsed", 
    skills: "Cross-functional, Management",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
  }
];

export const SERVICES = [
  {
    id: "reg",
    category: "Registration & Incorporation",
    icon: Building2,
    items: [
      { title: "Pvt Ltd Registration", description: "Complete incorporation: DIN, DSC, Name Approval, MOA/AOA.", whatsappMsg: "Hi, I want to register a Private Limited Company. Please share the documents required and the timeline." },
      { title: "LLP Registration", description: "Partnership setup with Agreement drafting & filing.", whatsappMsg: "Hello, I'm interested in LLP Registration. Can you help me with the partnership agreement drafting?" },
      { title: "Partnership Firm", description: "Traditional partnership deed drafting & registration.", whatsappMsg: "Hi, I need to register a traditional Partnership Firm. What is the process for deed registration?" },
      { title: "Sole Proprietorship", description: "Gumasta, Trade License, PAN/TAN for proprietors.", whatsappMsg: "Hey, I want to start a Sole Proprietorship. I need help with Gumasta and Trade License setup." },
      { title: "Startup India", description: "DPIIT recognition for startups to avail tax benefits & incentives.", whatsappMsg: "Hello! I want to get DPIIT recognition for my startup under Startup India. Can you guide me through the benefits?" },
      { title: "MSME/Udyam", description: "Registration under MSME Act for government scheme benefits.", whatsappMsg: "Hi, I need help with MSME/Udyam registration to avail government benefits. What details do you need?" }
    ]
  },
  {
    id: "tax",
    category: "Tax Compliance & Filing",
    icon: ReceiptIndianRupee,
    items: [
      { title: "ITR Filing", description: "For individuals, businesses, companies (ITR-1 to ITR-7).", whatsappMsg: "Hi, I need to file my Income Tax Return (ITR). Can you please help me with the filing process?" },
      { title: "Personal Tax Planning", description: "Tax-saving strategies, deductions optimization.", whatsappMsg: "Hello, I'm looking for professional Tax Planning and saving strategies for this financial year." },
      { title: "TDS Return Filing", description: "Quarterly TDS returns (24Q, 26Q, 27Q, 27EQ).", whatsappMsg: "Hey, I need assistance with quarterly TDS return filing. Could you manage this for my company?" },
      { title: "GST Registration", description: "New GST registration, amendments, cancellation.", whatsappMsg: "Hi, I want to apply for a new GST Registration. What are the mandatory documents?" },
      { title: "GST Compliance & Filing", description: "GSTR-1, GSTR-3B, GSTR-9, GSTR-9C, reconciliations.", whatsappMsg: "Hello, I'm looking for end-to-end GST compliance and monthly return filing services." },
      { title: "Tax Audit", description: "Statutory tax audits under Section 44AB.", whatsappMsg: "Hi, my business is eligible for a Tax Audit under Section 44AB. Can your firm handle the audit and filing?" }
    ]
  },
  {
    id: "audit",
    category: "Statutory Audit & Compliance",
    icon: ShieldCheck,
    items: [
      { title: "Statutory Audit", description: "Annual audits for companies as per Companies Act.", whatsappMsg: "Hello, I need to conduct a Statutory Audit for my private limited company as per the Companies Act." },
      { title: "ROC Compliance & Filing", description: "Annual returns (AOC-4, MGT-7), Board resolutions, changes.", whatsappMsg: "Hi, I need help with ROC annual filings (AOC-4, MGT-7) and maintaining board resolutions." },
      { title: "Internal Audit", description: "Process reviews, internal control assessments.", whatsappMsg: "Hey, I'm looking for an Internal Audit to review our business processes and internal controls." }
    ]
  },
  {
    id: "license",
    category: "Licensing & Registrations",
    icon: Utensils,
    items: [
      { title: "FSSAI License Registration", description: "Food license for restaurants, hotels, food businesses.", whatsappMsg: "Hi, I'm starting a food business and need an FSSAI license. Can you help me with the application?" },
      { title: "Shop & Establishment License", description: "State-specific labor law registrations.", whatsappMsg: "Hello, I need Shop & Establishment license registration for my new office/store." },
      { title: "Trade License", description: "Municipal trade authorization.", whatsappMsg: "Hi, I need to apply for a Trade License from the municipal corporation. Can you assist?" },
      { title: "Import-Export Code (IEC)", description: "For international trade authorization.", whatsappMsg: "Hey, I want to start international trading and need an Import-Export Code (IEC). Please guide me." },
      { title: "Trademark & IP Registration", description: "Brand protection, logo registration.", whatsappMsg: "Hi, I want to protect my brand logo. Can you help with Trademark and IP registration?" }
    ]
  },
  {
    id: "finance",
    category: "Finance & Loan Assistance",
    icon: WalletCards,
    items: [
      { title: "Project Finance", description: "Project reports, DPR preparation for bank loans.", whatsappMsg: "Hello, I need a Detailed Project Report (DPR) for a bank loan. Can you help with project financing?" },
      { title: "Loan Assistance", description: "CGTMSE, PMEGP, Mudra, and government loan facilitation.", whatsappMsg: "Hi, I'm looking for assistance with government loans like PMEGP or Mudra. Can you help with the application?" },
      { title: "Bank documentation", description: "CMA data, financial projections, loan proposals.", whatsappMsg: "Hey, my bank has asked for CMA data and financial projections. Can you prepare these documents?" }
    ]
  },
  {
    id: "support",
    category: "Ongoing Business Support",
    icon: UserCheck,
    items: [
      { title: "Accounting & Bookkeeping", description: "Monthly/quarterly books maintenance, Tally/Zoho setup.", whatsappMsg: "Hi, I'm looking for monthly bookkeeping and accounting services on Tally/Zoho. What are your charges?" },
      { title: "Payroll & HR Compliance", description: "Salary processing, PF/ESI, PT compliance.", whatsappMsg: "Hello, I need help managing my company's payroll, PF, and ESI compliance." },
      { title: "Financial Advisory & Consulting", description: "Business strategy, growth planning, cost optimization.", whatsappMsg: "Hi, I'm looking for professional financial advisory to help optimize costs and plan my business growth." }
    ]
  }
];

export const HERO_SERVICES = [
  { 
    title: "WhatsApp Automation", 
    description: "Scale interactions with automated business workflows and chatbots.", 
    icon: MessageSquare,
    color: "text-green-400",
    whatsappMsg: "Hey! I'm looking for WhatsApp Automation services for my startup. Can you guide me on how to automate my client communication?"
  },
  { 
    title: "CRM Setup", 
    description: "Tailored CRM systems to manage your startup's lead pipeline.", 
    icon: LayoutDashboard,
    color: "text-blue-400",
    whatsappMsg: "Hi, I'm interested in setting up a CRM for my business. I need help managing my leads and compliance tracking."
  },
  { 
    title: "Email Campaigns", 
    description: "High-conversion marketing automation for lead generation.", 
    icon: Mail,
    color: "text-purple-400",
    whatsappMsg: "Hello, I want to start Email Marketing campaigns for my company. Could you assist with automation setup?"
  },
  { 
    title: "NFC Tags & AR", 
    description: "Futuristic NFC cards and Augmented Reality marketing menus.", 
    icon: Nfc,
    color: "text-pink-400",
    whatsappMsg: "Hey! I'm very interested in your NFC Smart Cards and AR Menu services. Can I see a few more samples and pricing?"
  },
  { 
    title: "Project Financing", 
    description: "Strategic project planning with full bank loan support.", 
    icon: Banknote,
    color: "text-emerald-400",
    whatsappMsg: "Hi, I need help with Project Financing and bank loan reports (DPR/CMA). Can we discuss the requirements?"
  },
  { 
    title: "Subsidies", 
    description: "Assistance in availing state and central government subsidies.", 
    icon: BadgePercent,
    color: "text-amber-400",
    whatsappMsg: "Hello, I want to know more about the Government Subsidies available for my business in Rajasthan. Can you help?"
  },
  { 
    title: "Marketing Automation", 
    description: "Full funnel automation to sync your sales with compliance.", 
    icon: GanttChart,
    color: "text-orange-400",
    whatsappMsg: "Hey, I'm looking for Marketing Automation solutions that sync with my financial compliance. How do you handle this?"
  },
  { 
    title: "Marketing Services", 
    description: "Brand kits, marketing videos, and digital growth strategy.", 
    icon: Megaphone,
    color: "text-indigo-400",
    whatsappMsg: "Hi Your Startup CA, I need help with Branding and Marketing services (Brand kits/Videos). Could you share your portfolio?"
  }
];

export const TESTIMONIALS = [
  {
    name: "Startup Founder",
    text: "Your Startup CA provided emergency support when our accountant left suddenly. They saved us from massive penalties.",
    tag: "Emergency Support"
  },
  {
    name: "Udaipur Restaurateur",
    text: "Handled our complex TDS liability and GST audits perfectly. Their AR Menu service also boosted our sales!",
    tag: "Tax & Tech"
  },
  {
    name: "Tech Entrepreneur",
    text: "The tech integration (WhatsApp automation) combined with CA services is a game changer for my firm.",
    tag: "Tech-First CA"
  }
];

export const NAV_ITEMS = [
  { label: "Home", href: "home" },
  { label: "Founder", href: "about" },
  { label: "Insights", href: "insights" },
  { label: "Resources", href: "resources" },
  { label: "Contact", href: "contact" }
];

export const BLOG_POSTS = [
  {
    title: "GST Changes for 2024: What Startups Need to Know",
    excerpt: "New amendments in GSTR filing and threshold limits explained in simple terms for new business owners.",
    date: "Oct 15, 2024",
    category: "GST Update",
    icon: ReceiptIndianRupee,
    whatsappMsg: "Hi! I just read your blog about GST changes for 2024. I have a few questions about how this affects my startup."
  },
  {
    title: "Startup India: 3 Tax Exemptions You Aren't Using",
    excerpt: "DPIIT recognition is just the start. Learn how to claim Section 80-IAC and angel tax exemptions.",
    date: "Oct 10, 2024",
    category: "Startup Funding",
    icon: Rocket,
    whatsappMsg: "Hello! I saw your post about Startup India tax exemptions. I'd like to know if my company is eligible for the 80-IAC benefit."
  },
  {
    title: "Leveraging WhatsApp Automation for GST Collections",
    excerpt: "How automated payment reminders and document collection via WhatsApp can reduce your credit cycle by 40%.",
    date: "Sep 28, 2024",
    category: "Tech Integration",
    icon: MessageSquare,
    whatsappMsg: "Hey, I'm interested in the WhatsApp Automation for GST collections you wrote about. Can we discuss a setup for my firm?"
  }
];

export const RESOURCES = [
  {
    title: "Pre-Incorporation Checklist",
    description: "The complete list of documents you need before registering your company in India.",
    type: "PDF Guide",
    icon: FileText,
    whatsappMsg: "Hi, I'd like to get the Pre-Incorporation Checklist. Also, I'm planning to register a company soon, can you help?"
  },
  {
    title: "Startup Subsidy Matrix",
    description: "A summary of state-wise (Rajasthan specific) and central subsidies available for SMEs.",
    type: "Excel Sheet",
    icon: Download,
    whatsappMsg: "Hello! I need the Startup Subsidy Matrix for Rajasthan. Can you please share it and explain the application process?"
  },
  {
    title: "Compliance Calendar 2024-25",
    description: "Never miss a deadline. GST, ITR, and ROC filing dates for the current financial year.",
    type: "Calendar Sync",
    icon: PieChart,
    whatsappMsg: "Hi, I want the Compliance Calendar for 2024-25. I also need help managing my ROC and GST filings."
  }
];
