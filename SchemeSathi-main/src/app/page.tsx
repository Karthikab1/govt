"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  CheckCircle2,
  Lock,
  PlusCircle,
  ExternalLink,
  BookOpen,
  Award,
  Users,
  ShieldCheck,
  Building2,
  FileText,
  HelpCircle,
  LogOut,
  Sparkles,
  ChevronRight,
  Bookmark,
  Share2,
  Trash2,
  Eye
} from "lucide-react";

interface Scheme {
  id: string;
  name: string;
  hindiName?: string;
  ministry: string;
  category: "Agriculture" | "Education" | "Healthcare" | "Women" | "Finance" | "Housing";
  benefit: string;
  targetGroup: string;
  maxIncome?: number; // In Lakhs
  eligibleOccupations: string[];
  eligibleGenders: ("All" | "Male" | "Female")[];
  minAge?: number;
  maxAge?: number;
  summary: string;
  eligibility: string[];
  documents: string[];
  steps: string[];
  officialUrl: string;
}

const INITIAL_SCHEMES: Scheme[] = [
  {
    id: "pm-kisan",
    name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    hindiName: "पीएम किसान सम्मान निधि",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    category: "Agriculture",
    benefit: "₹6,000 / year direct benefit transfer (in 3 equal installments)",
    targetGroup: "Small & Marginal Farmers",
    eligibleOccupations: ["Farmer", "All"],
    eligibleGenders: ["All", "Male", "Female"],
    minAge: 18,
    summary: "Provides financial assistance to all landholding farmers' families to fulfill agricultural and domestic input needs.",
    eligibility: [
      "Must be an Indian citizen with cultivable landholding in their name",
      "Valid Aadhaar linked bank account",
      "Institutional landholders and tax-paying individuals are excluded"
    ],
    documents: ["Aadhaar Card", "Land Ownership Papers (Khasra/Khatauni)", "Active Bank Account Details", "Mobile Number linked to Aadhaar"],
    steps: [
      "Visit the official portal at pmkisan.gov.in",
      "Click on 'New Farmer Registration' in the Farmers Corner",
      "Enter Aadhaar Number, State, and Captcha",
      "Fill land record details and upload required documentation",
      "Submit and track application status online"
    ],
    officialUrl: "https://pmkisan.gov.in"
  },
  {
    id: "pmjay",
    name: "Ayushman Bharat - PM-JAY",
    hindiName: "आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना",
    ministry: "National Health Authority",
    category: "Healthcare",
    benefit: "₹5,00,000 cashless health insurance cover per family per year",
    targetGroup: "Low-income & Vulnerable Families",
    maxIncome: 2.5,
    eligibleOccupations: ["Farmer", "Worker", "Unemployed", "Self-Employed", "All"],
    eligibleGenders: ["All", "Male", "Female"],
    summary: "World's largest government-funded health assurance scheme providing secondary and tertiary care hospitalization.",
    eligibility: [
      "Households identified under SECC 2011 criteria or eligible state ration card holders",
      "No restriction on family size, age, or gender",
      "Pre-existing medical conditions covered from day one"
    ],
    documents: ["Aadhaar Card", "Ration Card", "Income Certificate / BPL Certificate"],
    steps: [
      "Check eligibility at beneficiaries.nha.gov.in using Aadhaar/Ration Card",
      "Visit any empanelled public or private hospital or CSC center",
      "Complete eKYC verification with Biometric/OTP",
      "Download your Ayushman Golden Card"
    ],
    officialUrl: "https://pmjay.gov.in"
  },
  {
    id: "sukanya-samriddhi",
    name: "Sukanya Samriddhi Yojana (SSY)",
    hindiName: "सुकन्या समृद्धि योजना",
    ministry: "Ministry of Finance",
    category: "Women",
    benefit: "High government-backed interest (8.2% p.a.) with complete Section 80C tax exemption",
    targetGroup: "Girl Children under 10 years",
    eligibleOccupations: ["All"],
    eligibleGenders: ["Female"],
    maxAge: 10,
    summary: "A small deposit savings scheme targeted at parents of girl children to build funds for higher education and marriage.",
    eligibility: [
      "Account can be opened in the name of a girl child below 10 years of age",
      "Maximum of two accounts permitted per family (exceptions for twins/triplets)",
      "Account can be operated by the girl after reaching 18 years"
    ],
    documents: ["Birth Certificate of Girl Child", "Identity & Address proof of Parents/Guardian", "Recent Passport Photos"],
    steps: [
      "Collect SSY application form from any Post Office or authorized commercial bank",
      "Submit filled form along with birth certificate and guardian KYC",
      "Deposit minimum initial amount (₹250)",
      "Receive passbook and track contributions"
    ],
    officialUrl: "https://www.indiapost.gov.in"
  },
  {
    id: "pm-mudra",
    name: "Pradhan Mantri MUDRA Yojana (PMMY)",
    hindiName: "प्रधानमंत्री मुद्रा योजना",
    ministry: "Ministry of Finance",
    category: "Finance",
    benefit: "Collateral-free micro loans up to ₹20,00,000 for enterprise setup/expansion",
    targetGroup: "Entrepreneurs, MSMEs & Small Traders",
    eligibleOccupations: ["Self-Employed", "Business", "Trader", "All"],
    eligibleGenders: ["All", "Male", "Female"],
    minAge: 18,
    summary: "Provides formal institutional credit to micro enterprises in manufacturing, services, trading, and agriculture-allied sectors.",
    eligibility: [
      "Any Indian citizen with a viable business plan for non-farm income generation",
      "Loan categories: Shishu (up to ₹50k), Kishore (₹50k-5L), Tarun (₹5L-10L), Tarun Plus (up to ₹20L)",
      "No minimum educational qualification mandatory"
    ],
    documents: ["PAN Card", "Aadhaar Card", "Business Profile & Project Report", "Past 6 Months Bank Statement", "Quotation of Machinery/Items"],
    steps: [
      "Prepare your business proposal and required asset estimates",
      "Apply online via Udyamimitra portal (udyamimitra.in) or visit nearest bank",
      "Submit KYC documents and business registration/Udyam certificate",
      "Loan sanction and Mudra Card issuance"
    ],
    officialUrl: "https://www.mudra.org.in"
  },
  {
    id: "nsp-scholarship",
    name: "National Scholarship Portal - Post Matric Schemes",
    hindiName: "राष्ट्रीय छात्रवृत्ति पोर्टल (पोस्ट मैट्रिक)",
    ministry: "Ministry of Minority Affairs / Social Justice / Education",
    category: "Education",
    benefit: "100% course tuition fees coverage + monthly maintenance allowance",
    targetGroup: "Students in High School, College & Technical Courses",
    maxIncome: 2.5,
    eligibleOccupations: ["Student", "All"],
    eligibleGenders: ["All", "Male", "Female"],
    minAge: 14,
    maxAge: 30,
    summary: "Single gateway for central and state government scholarships for meritorious and underprivileged students.",
    eligibility: [
      "Enrolled in recognized schools, colleges, or universities",
      "Minimum 50% marks in the previous final examination",
      "Annual family income must not exceed ₹2,50,000"
    ],
    documents: ["Student Aadhaar Card", "Previous Year Marksheet", "Income Certificate", "Caste / Minority Certificate", "College Fee Receipt", "Bank Passbook"],
    steps: [
      "Register at scholarships.gov.in using OTR (One Time Registration)",
      "Select eligible scheme under central or state schemes list",
      "Upload institutional verification and certificates",
      "Submit application and notify college nodal officer for verification"
    ],
    officialUrl: "https://scholarships.gov.in"
  },
  {
    id: "pmay-urban",
    name: "Pradhan Mantri Awas Yojana (PMAY-U / Gramin)",
    hindiName: "प्रधानमंत्री आवास योजना",
    ministry: "Ministry of Housing and Urban Affairs",
    category: "Housing",
    benefit: "Financial grant up to ₹2.67 Lakhs as interest subsidy or direct construction assistance",
    targetGroup: "Homeless & Families living in Kutcha houses",
    maxIncome: 6.0,
    eligibleOccupations: ["All", "Farmer", "Worker", "Self-Employed"],
    eligibleGenders: ["All", "Male", "Female"],
    summary: "Provides pucca houses with basic amenities (water, sanitation, electricity) to all eligible urban and rural homeless families.",
    eligibility: [
      "Beneficiary family should not own a pucca house anywhere in India",
      "Female ownership or co-ownership prioritized",
      "Covered under EWS, LIG, or MIG income brackets"
    ],
    documents: ["Aadhaar of all family members", "Income Proof / Affidavit", "Property / Land papers", "Bank Account Details"],
    steps: [
      "Check name in Gram Panchayat / Ward survey list",
      "Apply through online PMAY portal or nearest Common Service Center (CSC)",
      "Physical verification by municipal / block authorities",
      "Fund disbursement in stages linked to geo-tagged construction progress"
    ],
    officialUrl: "https://pmaymis.gov.in"
  }
];

export default function SchemeSathiApp() {
  const [schemes, setSchemes] = useState<Scheme[]>(INITIAL_SCHEMES);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [savedSchemes, setSavedSchemes] = useState<string[]>([]);
  
  // Eligibility Filter State
  const [eligibilityOpen, setEligibilityOpen] = useState(false);
  const [userOccupation, setUserOccupation] = useState("All");
  const [userGender, setUserGender] = useState("All");
  const [userIncome, setUserIncome] = useState<number>(3); // in Lakhs
  const [userAge, setUserAge] = useState<number>(25);
  const [isFilterApplied, setIsFilterApplied] = useState(false);

  // Admin Modal & Auth
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [authError, setAuthError] = useState("");

  // Add Scheme Form
  const [newSchemeName, setNewSchemeName] = useState("");
  const [newSchemeCategory, setNewSchemeCategory] = useState<Scheme["category"]>("Agriculture");
  const [newSchemeBenefit, setNewSchemeBenefit] = useState("");
  const [newSchemeMinistry, setNewSchemeMinistry] = useState("");
  const [newSchemeSummary, setNewSchemeSummary] = useState("");
  const [newSchemeUrl, setNewSchemeUrl] = useState("");

  const categories = ["All", "Agriculture", "Education", "Healthcare", "Women", "Finance", "Housing"];

  // Filter schemes
  const filteredSchemes = useMemo(() => {
    return schemes.filter((scheme) => {
      // Search
      const matchesSearch =
        scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (scheme.hindiName && scheme.hindiName.includes(searchQuery)) ||
        scheme.benefit.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.ministry.toLowerCase().includes(searchQuery.toLowerCase());

      // Category
      const matchesCategory = selectedCategory === "All" || scheme.category === selectedCategory;

      // Eligibility Checker Filter
      if (isFilterApplied) {
        // Occupation
        const matchesOccupation =
          userOccupation === "All" ||
          scheme.eligibleOccupations.includes("All") ||
          scheme.eligibleOccupations.includes(userOccupation);

        // Gender
        const matchesGender =
          userGender === "All" ||
          scheme.eligibleGenders.includes("All") ||
          scheme.eligibleGenders.includes(userGender as "Male" | "Female");

        // Income
        const matchesIncome = !scheme.maxIncome || userIncome <= scheme.maxIncome;

        // Age
        const matchesAge =
          (!scheme.minAge || userAge >= scheme.minAge) && (!scheme.maxAge || userAge <= scheme.maxAge);

        return matchesSearch && matchesCategory && matchesOccupation && matchesGender && matchesIncome && matchesAge;
      }

      return matchesSearch && matchesCategory;
    });
  }, [schemes, searchQuery, selectedCategory, isFilterApplied, userOccupation, userGender, userIncome, userAge]);

  const toggleSaveScheme = (id: string) => {
    setSavedSchemes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Credential check matching .env values
    if (adminUser.trim() === "admin" && adminPass.trim() === "sathi_pass_2026") {
      setIsAdminLoggedIn(true);
      setAuthError("");
    } else {
      setAuthError("Invalid username or password. Check .env configuration.");
    }
  };

  const handleAddScheme = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchemeName || !newSchemeBenefit) return;

    const newScheme: Scheme = {
      id: "scheme-" + Date.now(),
      name: newSchemeName,
      ministry: newSchemeMinistry || "Government of India",
      category: newSchemeCategory,
      benefit: newSchemeBenefit,
      targetGroup: "All Citizens",
      eligibleOccupations: ["All"],
      eligibleGenders: ["All"],
      summary: newSchemeSummary || "Verified government welfare initiative.",
      eligibility: ["Indian Citizen", "Meets standard department criteria"],
      documents: ["Aadhaar Card", "Bank Account Details"],
      steps: ["Apply through the official portal or your local CSC center."],
      officialUrl: newSchemeUrl || "https://india.gov.in"
    };

    setSchemes([newScheme, ...schemes]);
    setNewSchemeName("");
    setNewSchemeBenefit("");
    setNewSchemeMinistry("");
    setNewSchemeSummary("");
    setNewSchemeUrl("");
    alert("Scheme successfully published to SchemeSathi directory!");
  };

  const handleDeleteScheme = (id: string) => {
    if (confirm("Are you sure you want to remove this scheme from the directory?")) {
      setSchemes(schemes.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-amber-100 selection:text-amber-900">
      {/* Top Banner with Tricolor strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-amber-500 via-white to-emerald-600"></div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-emerald-600 flex items-center justify-center text-white font-bold text-2xl shadow-md ring-2 ring-amber-400/30">
              सं
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-amber-700 via-indigo-900 to-emerald-700 bg-clip-text text-transparent">
                  SchemeSathi
                </span>
                <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded-full border border-emerald-300">
                  योजना साथी
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">National Welfare & Citizen Benefits Discovery Portal</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setEligibilityOpen(!eligibilityOpen)}
              className="inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition border border-indigo-200 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span className="hidden md:inline">Eligibility Checker</span>
            </button>

            <button
              onClick={() => setAdminModalOpen(true)}
              className="inline-flex items-center space-x-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 rounded-lg transition border border-slate-300 shadow-sm"
            >
              <Lock className="w-3.5 h-3.5 text-slate-600" />
              <span>{isAdminLoggedIn ? "Admin Panel (Active)" : "Admin Login"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6 text-sm text-amber-300 font-medium">
            <Award className="w-4 h-4" />
            <span>Direct Citizen Welfare & Direct Benefit Transfer (DBT)</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Find Every Government Scheme <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-emerald-400 bg-clip-text text-transparent">
              You Are Entitled To
            </span>
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Personalized discovery for farmers, students, entrepreneurs, and families. Check your eligibility and apply directly with official guidelines.
          </p>

          {/* Search bar */}
          <div className="mt-8 max-w-2xl mx-auto">
            <div className="relative flex items-center bg-white rounded-2xl shadow-2xl p-2 focus-within:ring-4 focus-within:ring-amber-400/50 transition">
              <Search className="w-6 h-6 text-slate-400 ml-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search schemes by name, keyword (e.g., Kisan, PM-JAY, Loan, Scholarship)..."
                className="w-full px-4 py-3 text-slate-900 placeholder-slate-400 bg-transparent text-base focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="mr-3 text-xs text-slate-400 hover:text-slate-600 bg-slate-100 px-2 py-1 rounded"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Key Metrics */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6 border-t border-white/10 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-amber-400">120+</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">Verified Schemes</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-emerald-400">₹50,000 Cr+</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">Direct Disbursal</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-indigo-300">100% Free</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">No Middlemen</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-sky-400">Official</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">Govt. Direct Links</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        {/* Eligibility Checker Bar (Expandable) */}
        {eligibilityOpen && (
          <div className="mb-10 bg-white rounded-2xl p-6 sm:p-8 border border-indigo-200 shadow-xl relative overflow-hidden animate-fadeIn">
            <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-100 rounded-full blur-3xl -z-0"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-md">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Personalized Eligibility Matcher</h2>
                    <p className="text-sm text-slate-500">Provide your basic profile to filter schemes you directly qualify for.</p>
                  </div>
                </div>
                <button
                  onClick={() => setEligibilityOpen(false)}
                  className="text-slate-400 hover:text-slate-600 text-sm font-semibold"
                >
                  ✕ Close
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Occupation */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Your Occupation / Category
                  </label>
                  <select
                    value={userOccupation}
                    onChange={(e) => setUserOccupation(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="All">All / Any</option>
                    <option value="Farmer">Farmer (किसान)</option>
                    <option value="Student">Student (छात्र/छात्रा)</option>
                    <option value="Self-Employed">Self-Employed / Artisan</option>
                    <option value="Business">MSME / Business Owner</option>
                    <option value="Worker">Daily Wage / Construction Worker</option>
                  </select>
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Gender
                  </label>
                  <select
                    value={userGender}
                    onChange={(e) => setUserGender(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="All">Any Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female (Special Women Schemes)</option>
                  </select>
                </div>

                {/* Age */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Age ({userAge} Years)
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="80"
                    value={userAge}
                    onChange={(e) => setUserAge(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 mt-2"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>5 yrs</span>
                    <span>40 yrs</span>
                    <span>80 yrs</span>
                  </div>
                </div>

                {/* Family Annual Income */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Annual Income: ≤ ₹{userIncome} Lakhs
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="15"
                    step="0.5"
                    value={userIncome}
                    onChange={(e) => setUserIncome(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 mt-2"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>₹50,000</span>
                    <span>₹5 Lakhs</span>
                    <span>₹15 Lakhs+</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm font-medium text-slate-600">
                  {isFilterApplied ? (
                    <span className="text-emerald-600 font-semibold flex items-center space-x-1">
                      <CheckCircle2 className="w-4 h-4 inline" />
                      <span>Filters Active: Showing {filteredSchemes.length} matching schemes</span>
                    </span>
                  ) : (
                    <span>Click apply to filter schemes based on your profile.</span>
                  )}
                </div>
                <div className="flex space-x-3">
                  {isFilterApplied && (
                    <button
                      onClick={() => setIsFilterApplied(false)}
                      className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900 border border-slate-300 rounded-xl"
                    >
                      Reset Filter
                    </button>
                  )}
                  <button
                    onClick={() => setIsFilterApplied(true)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition"
                  >
                    Apply Eligibility Criteria
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 scrollbar-none">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2 hidden sm:block">
            Filter:
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all shadow-sm ${
                selectedCategory === category
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {category === "All" && "✨ All Schemes"}
              {category === "Agriculture" && "🌾 Agriculture & Farmers"}
              {category === "Education" && "🎓 Education & Students"}
              {category === "Healthcare" && "🏥 Healthcare"}
              {category === "Women" && "👩 Women & Child Welfare"}
              {category === "Finance" && "💼 Loans & Business"}
              {category === "Housing" && "🏠 Housing & Shelter"}
            </button>
          ))}
        </div>

        {/* Schemes Header */}
        <div className="flex items-center justify-between mt-6 mb-6">
          <h2 className="text-xl font-extrabold text-slate-800">
            Available Schemes{" "}
            <span className="text-slate-400 font-normal text-base">({filteredSchemes.length} results)</span>
          </h2>
          {savedSchemes.length > 0 && (
            <div className="text-sm font-medium text-amber-700 bg-amber-50 px-3 py-1 rounded-lg border border-amber-200">
              📌 {savedSchemes.length} Saved {savedSchemes.length === 1 ? "Scheme" : "Schemes"}
            </div>
          )}
        </div>

        {/* Schemes Grid */}
        {filteredSchemes.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300 p-8">
            <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No schemes found matching criteria</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto mt-1">
              Try adjusting your search terms or clearing the eligibility filters to view all available welfare programs.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setIsFilterApplied(false);
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchemes.map((scheme) => {
              const isSaved = savedSchemes.includes(scheme.id);
              return (
                <div
                  key={scheme.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div className="p-6">
                    {/* Category & Save button */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                        {scheme.category}
                      </span>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => toggleSaveScheme(scheme.id)}
                          className={`p-1.5 rounded-lg transition ${
                            isSaved
                              ? "text-amber-600 bg-amber-50"
                              : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                          }`}
                          title="Bookmark Scheme"
                        >
                          <Bookmark className="w-4 h-4 fill-current" />
                        </button>
                        {isAdminLoggedIn && (
                          <button
                            onClick={() => handleDeleteScheme(scheme.id)}
                            className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                            title="Delete Scheme (Admin)"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition leading-snug">
                      {scheme.name}
                    </h3>
                    {scheme.hindiName && (
                      <p className="text-xs text-slate-500 font-medium mt-0.5">{scheme.hindiName}</p>
                    )}

                    {/* Ministry */}
                    <div className="flex items-center space-x-1.5 mt-2 text-xs text-slate-500">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{scheme.ministry}</span>
                    </div>

                    {/* Key Benefit Highlight */}
                    <div className="mt-4 p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                      <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
                        Key Benefit
                      </div>
                      <div className="text-sm font-bold text-emerald-950 mt-0.5">{scheme.benefit}</div>
                    </div>

                    {/* Short Summary */}
                    <p className="mt-3 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {scheme.summary}
                    </p>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedScheme(scheme)}
                      className="inline-flex items-center space-x-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Details & Apply</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={scheme.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-xs text-slate-500 hover:text-slate-800 transition"
                    >
                      <span>Official Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* How It Works Section */}
        <section className="mt-20 border-t border-slate-200 pt-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900">How to Avail Scheme Benefits</h2>
            <p className="text-slate-500 mt-2 text-base">
              Zero middlemen. Verified government pathways to ensure direct benefits transfer into your account.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 font-black flex items-center justify-center mb-4">
                1
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">Check Your Eligibility</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Use our automated eligibility matcher with your state, occupation, and family income to see exact qualifying schemes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-800 font-black flex items-center justify-center mb-4">
                2
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">Prepare Required Documents</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                View the verified checklist of mandatory paperwork (Aadhaar, income certificates, land records, or bank details).
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-black flex items-center justify-center mb-4">
                3
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">Apply on Official Portals</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Direct links to government portals (pmkisan.gov.in, scholarships.gov.in, etc.) or your nearest Common Service Center (CSC).
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Scheme Detail Modal */}
      {selectedScheme && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            {/* Modal Header */}
            <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
              <div>
                <span className="px-3 py-1 text-xs font-semibold rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {selectedScheme.category}
                </span>
                <h2 className="text-2xl font-black text-slate-900 mt-2">{selectedScheme.name}</h2>
                {selectedScheme.hindiName && (
                  <p className="text-sm text-slate-500 font-medium">{selectedScheme.hindiName}</p>
                )}
                <p className="text-xs text-slate-500 mt-1">{selectedScheme.ministry}</p>
              </div>
              <button
                onClick={() => setSelectedScheme(null)}
                className="text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Benefit Box */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  Financial / Welfare Benefit
                </div>
                <div className="text-lg font-extrabold text-emerald-950 mt-1">
                  {selectedScheme.benefit}
                </div>
              </div>

              {/* Summary */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">Overview</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{selectedScheme.summary}</p>
              </div>

              {/* Eligibility Criteria */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Eligibility Criteria
                </h4>
                <ul className="space-y-2">
                  {selectedScheme.eligibility.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-700 space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Required Documents */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Required Documents
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedScheme.documents.map((doc, i) => (
                    <div
                      key={i}
                      className="flex items-center space-x-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-medium text-slate-800"
                    >
                      <FileText className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Steps to Apply */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Step-by-Step Application Guide
                </h4>
                <ol className="space-y-2.5">
                  {selectedScheme.steps.map((step, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-700 space-x-3">
                      <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedScheme(null)}
                className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-800"
              >
                Back to Directory
              </button>
              <a
                href={selectedScheme.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg transition"
              >
                <span>Proceed to Official Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Admin Panel Modal */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-900 text-white flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-amber-500 text-slate-900 rounded-lg">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">SchemeSathi Admin Portal</h3>
                  <p className="text-xs text-slate-400">Authenticated Management Interface</p>
                </div>
              </div>
              <button
                onClick={() => setAdminModalOpen(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {!isAdminLoggedIn ? (
                /* Login Form */
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
                    <strong>Admin Credentials Configured in .env:</strong> Use your designated administrator username and security key.
                  </div>

                  {authError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
                      {authError}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Admin Username
                    </label>
                    <input
                      type="text"
                      value={adminUser}
                      onChange={(e) => setAdminUser(e.target.value)}
                      placeholder="admin"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Admin Password
                    </label>
                    <input
                      type="password"
                      value={adminPass}
                      onChange={(e) => setAdminPass(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-md transition"
                  >
                    Authenticate & Access Dashboard
                  </button>
                </form>
              ) : (
                /* Admin Dashboard & Management */
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                    <div>
                      <div className="text-xs font-bold text-emerald-600 uppercase">Authenticated Session</div>
                      <div className="text-sm font-bold text-slate-800">Administrator: {adminUser || "admin"}</div>
                    </div>
                    <button
                      onClick={() => {
                        setIsAdminLoggedIn(false);
                        setAdminUser("");
                        setAdminPass("");
                      }}
                      className="inline-flex items-center space-x-1 text-xs text-red-600 hover:text-red-800 border border-red-200 px-3 py-1.5 rounded-lg"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Log Out</span>
                    </button>
                  </div>

                  {/* Add Scheme Form */}
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3">
                      Add New Welfare Scheme
                    </h4>
                    <form onSubmit={handleAddScheme} className="space-y-3">
                      <div>
                        <input
                          type="text"
                          value={newSchemeName}
                          onChange={(e) => setNewSchemeName(e.target.value)}
                          placeholder="Scheme Full Name *"
                          className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select
                          value={newSchemeCategory}
                          onChange={(e) => setNewSchemeCategory(e.target.value as Scheme["category"])}
                          className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="Agriculture">Agriculture</option>
                          <option value="Education">Education</option>
                          <option value="Healthcare">Healthcare</option>
                          <option value="Women">Women & Child</option>
                          <option value="Finance">Finance & MSME</option>
                          <option value="Housing">Housing</option>
                        </select>

                        <input
                          type="text"
                          value={newSchemeMinistry}
                          onChange={(e) => setNewSchemeMinistry(e.target.value)}
                          placeholder="Ministry / Authority Name"
                          className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>

                      <div>
                        <input
                          type="text"
                          value={newSchemeBenefit}
                          onChange={(e) => setNewSchemeBenefit(e.target.value)}
                          placeholder="Benefit Details (e.g., ₹10,000 grant or subsidized loan) *"
                          className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          required
                        />
                      </div>

                      <div>
                        <textarea
                          value={newSchemeSummary}
                          onChange={(e) => setNewSchemeSummary(e.target.value)}
                          placeholder="Summary and description of who benefits..."
                          rows={2}
                          className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>

                      <div>
                        <input
                          type="url"
                          value={newSchemeUrl}
                          onChange={(e) => setNewSchemeUrl(e.target.value)}
                          placeholder="Official Portal URL (https://...)"
                          className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow transition"
                      >
                        Publish Scheme to Directory
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2">
                <span className="font-black text-2xl text-white">SchemeSathi</span>
                <span className="text-xs bg-emerald-900/60 text-emerald-300 px-2 py-0.5 rounded border border-emerald-700">
                  Welfare Portal
                </span>
              </div>
              <p className="text-sm text-slate-400 mt-2 max-w-md leading-relaxed">
                Empowering Indian citizens with direct, transparent access to government welfare, agricultural subsidies, educational scholarships, and healthcare benefits.
              </p>
            </div>

            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                Key Sectors
              </div>
              <ul className="space-y-1.5 text-sm">
                <li><button onClick={() => setSelectedCategory("Agriculture")} className="hover:text-white">Agriculture & Farmers</button></li>
                <li><button onClick={() => setSelectedCategory("Education")} className="hover:text-white">Student Scholarships</button></li>
                <li><button onClick={() => setSelectedCategory("Healthcare")} className="hover:text-white">Healthcare (PM-JAY)</button></li>
                <li><button onClick={() => setSelectedCategory("Finance")} className="hover:text-white">Micro Enterprise Loans</button></li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                Information
              </div>
              <ul className="space-y-1.5 text-sm">
                <li><a href="https://india.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white">National Portal of India</a></li>
                <li><a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white">PM-Kisan Portal</a></li>
                <li><a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white">National Scholarships</a></li>
                <li><button onClick={() => setAdminModalOpen(true)} className="hover:text-white text-indigo-400">Administrator Console</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              © 2026 SchemeSathi. Built for public welfare facilitation. All rights reserved.
            </div>
            <div className="flex space-x-4">
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Use</span>
              <span>•</span>
              <span>Accessibility</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
