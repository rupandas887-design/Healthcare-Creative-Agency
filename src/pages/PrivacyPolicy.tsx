import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Eye, Database, Lock, UserCheck, RefreshCw, HelpCircle, Mail } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = "Privacy Policy | Acquire OPD";
    window.scrollTo(0, 0);
  }, []);

  const lastUpdated = "July 13, 2026";

  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
      {/* Page Header */}
      <section className="py-16 lg:py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative background gradients */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3" 
          />
          <motion.div 
            animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.15, 0.1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-600 rounded-full blur-[150px] translate-y-1/3 -translate-x-1/4" 
          />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border border-emerald-500/20"
          >
            <Shield size={16} />
            Data Protection Committed
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-display font-extrabold mb-4 leading-tight"
          >
            Privacy Policy
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 text-base md:text-lg"
          >
            Last Updated: {lastUpdated} • Compliance with Digital Personal Data Protection (DPDP) Guidelines
          </motion.p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="space-y-12 text-slate-700 leading-relaxed"
          >
            {/* Introduction block */}
            <div className="prose prose-slate max-w-none space-y-4">
              <div className="p-4 bg-primary-50/70 border border-primary-100 rounded-2xl text-slate-700 text-sm font-medium">
                <p>
                  <strong>AcquireOPD is a subsidiary of Sulegai Mobile Apps Private Limited.</strong>
                </p>
              </div>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                Welcome to Acquire OPD (referred to as &quot;we&quot;, &quot;us&quot;, &quot;our&quot;, or &quot;Acquire OPD&quot;). AcquireOPD is a healthcare growth and strategic hospital consulting initiative operating as a subsidiary of Sulegai Mobile Apps Private Limited. We value your trust and are fully committed to protecting the privacy, confidentiality, and security of hospital administrators, surgeons, clinicians, and website visitors.
              </p>
              <p className="text-slate-600 leading-relaxed">
                This Privacy Policy outlines how we collect, handle, process, store, protect, and use your personal and professional information when you visit our website, complete our clinical audits or diagnostic assessments, submit inquiries, or engage our healthcare consulting and patient acquisition advisory services. By accessing our platform, you acknowledge and agree to the practices outlined in this policy.
              </p>
            </div>

            {/* 1. Information We Collect */}
            <div className="border-t border-slate-100 pt-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center shrink-0">
                  <Eye size={20} />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900">1. Information We Collect</h2>
                  <p className="text-slate-500 text-sm mt-1">Personal and professional details gathered during your interaction with Acquire OPD</p>
                </div>
              </div>
              <div className="pl-0 sm:pl-14 space-y-4">
                <p>
                  To deliver precise hospital growth diagnostics and strategic consultation, we collect information that you voluntarily provide to us through forms, assessments, and direct correspondence:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600">
                  <li><strong>Identity & Professional Details:</strong> Doctor / surgeon name, professional designations, medical specialty, and leadership title.</li>
                  <li><strong>Hospital & Clinical Facility Information:</strong> Hospital or clinic name, operating bed count, clinical specialties offered, geographic location, and current OPD/surgical volume metrics.</li>
                  <li><strong>Contact Details:</strong> Official and personal email address, mobile telephone number, and WhatsApp contact details.</li>
                  <li><strong>Assessment & Consultation Inputs:</strong> Information provided regarding clinical bottlenecks, patient conversion targets, geographic exclusivity eligibility, and strategic roadmap preferences.</li>
                  <li><strong>Technical & Metadata Information:</strong> IP address, device type, operating system, browser specifications, and referral sources collected automatically during site visits to prevent malicious spam and ensure platform integrity.</li>
                </ul>
              </div>
            </div>

            {/* 2. How We Use Information */}
            <div className="border-t border-slate-100 pt-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                  <Database size={20} />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900">2. How We Use Information</h2>
                  <p className="text-slate-500 text-sm mt-1">Our specific purposes for processing and evaluating your data</p>
                </div>
              </div>
              <div className="pl-0 sm:pl-14 space-y-4">
                <p>
                  Acquire OPD and Sulegai Mobile Apps Private Limited utilize the collected information strictly for legitimate commercial and consulting purposes:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600">
                  <li>To diagnose healthcare operational bottlenecks and formulate tailored hospital growth roadmaps.</li>
                  <li>To verify eligibility for geographical exclusivity across surgeon-owned hospital territories.</li>
                  <li>To communicate with you directly regarding audit findings, strategic consultation sessions, and inquiries via phone, email, or WhatsApp.</li>
                  <li>To improve website performance, user experience, and the diagnostic assessment platform.</li>
                  <li>To maintain administrative records, client accounts, and comply with applicable statutory and regulatory obligations.</li>
                </ul>
              </div>
            </div>

            {/* 3. Data Protection & Security */}
            <div className="border-t border-slate-100 pt-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <Lock size={20} />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900">3. Data Protection & Security</h2>
                  <p className="text-slate-500 text-sm mt-1">Measures we implement to safeguard your clinical and personal data</p>
                </div>
              </div>
              <div className="pl-0 sm:pl-14 space-y-4">
                <p>
                  We employ rigorous administrative, physical, and technological safeguards to defend your data against unauthorized access, loss, alteration, or disclosure:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600">
                  <li><strong>Encryption in Transit:</strong> All data transmissions are encrypted using industry-standard TLS/SSL (Transport Layer Security) encryption.</li>
                  <li><strong>Secure Cloud Infrastructure:</strong> Database records are maintained within enterprise-grade cloud environments featuring Row Level Security (RLS) and encrypted database storage.</li>
                  <li><strong>Role-Based Access Control:</strong> Access to hospital audit data and client submissions is restricted exclusively to authorized consultants, engineers, and project leads on a strict need-to-know basis.</li>
                  <li><strong>Continuous Monitoring:</strong> We routinely audit our systems against unauthorized intrusions and cyber vulnerabilities.</li>
                </ul>
              </div>
            </div>

            {/* 4. Cookies */}
            <div className="border-t border-slate-100 pt-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                  <Shield size={20} />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900">4. Cookies & Tracking Technologies</h2>
                  <p className="text-slate-500 text-sm mt-1">How cookies and web analytics are applied to optimize your browsing experience</p>
                </div>
              </div>
              <div className="pl-0 sm:pl-14 space-y-4">
                <p>
                  Cookies are small data files deposited on your browser to facilitate seamless site operation and insightful performance analytics. We use cookies to:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600">
                  <li>Remember user preferences, session progress, and multi-step assessment data.</li>
                  <li>Measure website speed, stability, and page interaction performance.</li>
                  <li>Analyze aggregated visitor analytics and improve healthcare content delivery.</li>
                </ul>
                <p className="text-slate-600">
                  You can control or disable cookie preferences through your individual browser settings. Please note that disabling certain essential cookies may affect the interactivity or form submission functions of the website.
                </p>
              </div>
            </div>

            {/* 5. Third-Party Services */}
            <div className="border-t border-slate-100 pt-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                  <Database size={20} />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900">5. Third-Party Services</h2>
                  <p className="text-slate-500 text-sm mt-1">Trusted external service providers supporting our operational infrastructure</p>
                </div>
              </div>
              <div className="pl-0 sm:pl-14 space-y-4">
                <p>
                  To provide smooth digital interactions, secure data handling, and direct communication, we partner with reliable third-party infrastructure services:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600">
                  <li><strong>Database & Cloud Hosting Providers:</strong> Enterprise cloud databases (e.g., Supabase) that comply with strict data protection and physical facility standards.</li>
                  <li><strong>Communication & Messaging Platforms:</strong> WhatsApp Business API and Meta Platforms for direct messaging initiation requested by the user.</li>
                  <li><strong>Web Analytics & Tracking:</strong> Secure analytics tools (such as Meta Pixel and Google Tag Manager) to evaluate campaign effectiveness and optimize user experience.</li>
                </ul>
                <p className="text-slate-600">
                  These third-party providers are governed by their respective privacy policies and are bound by strict contractual obligations to use data solely for the designated service execution.
                </p>
              </div>
            </div>

            {/* 6. Data Sharing */}
            <div className="border-t border-slate-100 pt-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center shrink-0">
                  <UserCheck size={20} />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900">6. Data Sharing & Disclosure</h2>
                  <p className="text-slate-500 text-sm mt-1">Our strict policy against data commercialization and unauthorized distribution</p>
                </div>
              </div>
              <div className="pl-0 sm:pl-14 space-y-4">
                <p className="font-semibold text-slate-800">
                  We do not sell, rent, trade, or commercialize your personal information or clinical hospital data under any circumstances.
                </p>
                <p>
                  Information may only be shared under the following strictly defined conditions:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600">
                  <li><strong>Corporate Affiliate & Parent Company:</strong> Data may be accessed within our parent company, <strong>Sulegai Mobile Apps Private Limited</strong>, for authorized corporate oversight, technology administration, and shared operational support.</li>
                  <li><strong>Service Vendors:</strong> Verified contractors and technology vendors who operate under non-disclosure and confidentiality covenants solely to provide platform services.</li>
                  <li><strong>Legal & Regulatory Compliance:</strong> If mandated by law, court order, or governmental authorities to comply with legitimate judicial proceedings or protect the safety and rights of Acquire OPD.</li>
                </ul>
              </div>
            </div>

            {/* 7. User Rights */}
            <div className="border-t border-slate-100 pt-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
                  <UserCheck size={20} />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900">7. User Rights</h2>
                  <p className="text-slate-500 text-sm mt-1">Your statutory control over your personal and professional records</p>
                </div>
              </div>
              <div className="pl-0 sm:pl-14 space-y-4">
                <p>
                  In accordance with applicable data protection regulations and the Digital Personal Data Protection (DPDP) framework, you hold several key rights:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600">
                  <li><strong>Right to Access:</strong> You can request a summary of the personal and facility data stored in our records.</li>
                  <li><strong>Right to Correction:</strong> You may request the update or rectification of any inaccurate, misleading, or outdated information.</li>
                  <li><strong>Right to Erasure:</strong> You can request the permanent deletion of your contact records and clinical audit submissions, subject to statutory retention requirements.</li>
                  <li><strong>Right to Withdraw Consent:</strong> You may revoke consent for future marketing or consultative communications at any time.</li>
                </ul>
                <p className="text-slate-600">
                  To exercise any of these rights, please write to our privacy officer at <a href="mailto:acquireopd@gmail.com" className="text-primary-600 font-semibold hover:underline">acquireopd@gmail.com</a>.
                </p>
              </div>
            </div>

            {/* 8. Contact Information */}
            <div className="border-t border-slate-100 pt-8 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="w-12 h-12 bg-primary-600 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-primary-600/20">
                  <Mail size={24} />
                </div>
                <div className="space-y-3">
                  <h2 className="text-2xl font-display font-bold text-slate-900">8. Contact Information</h2>
                  <p className="text-slate-600">
                    If you have questions, feedback, or concerns regarding this Privacy Policy or how your data is handled, please reach out to our team:
                  </p>
                  <div className="space-y-2 text-slate-700 text-sm sm:text-base">
                    <p><strong>Brand:</strong> Acquire OPD</p>
                    <p><strong>Parent Company:</strong> Sulegai Mobile Apps Private Limited</p>
                    <p><strong>Corporate Address:</strong> No. 745, 10th Main Rd, 3rd Block, 3rd Stage, Basaveshwar Nagar, Bengaluru, Karnataka 560079</p>
                    <p><strong>Email:</strong> <a href="mailto:acquireopd@gmail.com" className="text-primary-600 hover:underline font-medium">acquireopd@gmail.com</a></p>
                    <p><strong>Phone / WhatsApp:</strong> <a href="tel:+919429693887" className="text-slate-800 hover:text-primary-600 font-medium">+91 94296 93887</a></p>
                  </div>
                </div>
              </div>
            </div>

            {/* 9. Policy Updates */}
            <div className="border-t border-slate-100 pt-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center shrink-0">
                  <RefreshCw size={20} />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900">9. Policy Updates</h2>
                  <p className="text-slate-500 text-sm mt-1">Changes and revisions to this Privacy Policy</p>
                </div>
              </div>
              <div className="pl-0 sm:pl-14 space-y-4">
                <p>
                  We reserve the right to periodically review and update this Privacy Policy to reflect advancements in our technology, adjustments in our consulting offerings, or updates in legal statutes.
                </p>
                <p>
                  Whenever changes are implemented, we will revise the &quot;Last Updated&quot; date at the top of this page. Your continued use of the Acquire OPD platform following such updates constitutes acknowledgment and acceptance of the revised Privacy Policy.
                </p>
              </div>
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  );
}
