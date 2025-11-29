import React from 'react';
import { Shield, FileText, ArrowLeft } from 'lucide-react';

interface PageProps {
  onBack: () => void;
}

const PageLayout: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; onBack: () => void }> = ({ title, icon, children, onBack }) => (
  <div className="pt-24 pb-12 px-4 max-w-5xl mx-auto min-h-screen">
    <button 
      onClick={onBack} 
      className="group flex items-center gap-2 text-slate-500 font-semibold mb-8 hover:text-indigo-600 transition-colors"
    >
      <div className="bg-white p-2 rounded-full shadow-sm group-hover:shadow-md transition-all">
        <ArrowLeft size={20} />
      </div>
      Back to Calculator
    </button>
    
    <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-50/50 p-8 md:p-12 border-b border-slate-100">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center text-indigo-600">
                    {icon}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900">{title}</h1>
            </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12 prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:text-slate-800 prose-a:text-indigo-600">
            {children}
        </div>
    </div>
  </div>
);

export const PrivacyPolicy: React.FC<PageProps> = ({ onBack }) => (
  <PageLayout 
    title="Privacy Policy" 
    icon={<Shield size={32} />} 
    onBack={onBack}
  >
    <p>Last updated: {new Date().toLocaleDateString()}</p>
    
    <h3>1. Introduction</h3>
    <p>Welcome to Smart EMI Calculator. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>

    <h3>2. Information We Collect</h3>
    <p>We strictly follow a "Privacy First" approach. We do not store any personal identification information (PII) on our servers.</p>
    <ul>
        <li><strong>Usage Data:</strong> We may collect anonymous data about how you interact with our calculator to improve user experience.</li>
        <li><strong>Local Storage:</strong> We use your browser's local storage to save your last calculated loan preferences so you don't have to re-enter them. This data stays on your device.</li>
    </ul>

    <h3>3. AI Financial Insights</h3>
    <p>When you use the "Get Smart Insight" feature, the numerical data (Loan Amount, Tenure, Rate) is processed by Google's Gemini API to generate the text response. No personal identifiers are sent with this request.</p>

    <h3>4. Cookies</h3>
    <p>We use essential cookies to ensure the website functions correctly. We do not use tracking cookies for advertising purposes.</p>

    <h3>5. Contact Us</h3>
    <p>If you have any questions about this Privacy Policy, please contact us via our support channels.</p>
  </PageLayout>
);

export const TermsOfService: React.FC<PageProps> = ({ onBack }) => (
  <PageLayout 
    title="Terms of Service" 
    icon={<FileText size={32} />} 
    onBack={onBack}
  >
    <p>Last updated: {new Date().toLocaleDateString()}</p>

    <h3>1. Acceptance of Terms</h3>
    <p>By accessing and using the Smart EMI Calculator, you accept and agree to be bound by the terms and provision of this agreement.</p>

    <h3>2. Use License</h3>
    <p>Permission is granted to temporarily download one copy of the materials (information or software) on Smart EMI Calculator's website for personal, non-commercial transitory viewing only.</p>

    <h3>3. Disclaimer</h3>
    <p>The materials on Smart EMI Calculator's website are provided on an 'as is' basis. The calculation results are indicative and meant for estimation purposes only. Actual bank loan terms may vary.</p>

    <h3>4. Limitations</h3>
    <p>In no event shall Smart EMI Calculator or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the website.</p>

    <h3>5. Accuracy of Materials</h3>
    <p>The materials appearing on the website could include technical, typographical, or photographic errors. We do not warrant that any of the materials on its website are accurate, complete, or current.</p>
  </PageLayout>
);