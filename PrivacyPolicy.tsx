
import React from 'react';
import { LOGOS } from './constants';
import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-white text-[#250B40] font-sans leading-relaxed">
      {/* Header */}
      <header className="border-b border-[#E6DEEE] py-6 px-4 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <img src={LOGOS.header} alt="Crown Money Logo" className="h-10 w-auto" />
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[#250B40]/60 hover:text-[#250B40] font-bold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            BACK TO HOME
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto py-16 px-6">
        <h1 className="text-4xl font-black mb-8 border-b-4 border-[#250B40] pb-4 inline-block uppercase tracking-tight">Privacy Act</h1>
        
        <div className="space-y-8 prose prose-slate prose-lg max-w-none">
          <section>
            <h2 className="text-2xl font-bold mb-4">Respecting your privacy</h2>
            <p>We respect your personal information, and this Privacy Policy explains how we handle it. The policy covers Crown Lending Pty Ltd.</p>
            <p>This Policy also includes our credit reporting policy, that is, it covers additional information on how we manage your personal information collected in connection with a credit application, or a credit facility. We refer to this credit-related information below as credit information.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-4">What personal information do we collect and hold?</h3>
            <h4 className="font-bold mb-2">General information</h4>
            <p>The types of information that we collect and hold about you could include:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>ID information such as your name, postal or email address, telephone numbers, and date of birth;</li>
              <li>other contact details such as social media handles;</li>
              <li>financial details such as your tax file number;</li>
              <li>health information;</li>
              <li>credit information such as details relating to credit history, credit capacity, and eligibility for credit (‘credit worthiness’); and</li>
              <li>other information we think is necessary.</li>
            </ul>
          </section>

          <section>
            <h4 className="font-bold mb-2">Information from a credit reporting body</h4>
            <p>When we’re checking your credit worthiness and at other times, we might collect information about you from and give it to credit reporting bodies. This information can include ID information: a record of your name(s) (including an alias or previous name), date of birth, gender, current or last known address and previous two addresses, name of current or last known employer and drivers licence number.</p>
            <p><strong>Information request:</strong> a record of a lender asking a credit reporting body for information in relation to a credit application, including the type and amount of credit applied for. Default information: a record of your consumer credit payments being overdue.</p>
            <p><strong>Serious credit infringement:</strong> a record of when a lender reasonably believes that there has been a fraud relating to your consumer credit or that you have avoided paying your consumer credit payments and the credit provider can’t find you.</p>
            <p><strong>Personal insolvency information:</strong> a record relating to your bankruptcy or your entry into a debt agreement or personal insolvency agreement.</p>
            <p><strong>Consumer credit liability information:</strong> certain details relating to your consumer credit, such as the name of the credit provider, whether the credit provider has an Australian Credit Licence, the type of consumer credit, etc.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-4">What sensitive information do we collect?</h3>
            <p>Sometimes we need to collect sensitive information about you, for instance, in relation to some insurance applications. This could include things like medical checks, medical consultation reports or other information about your health. Unless required by law, we will only collect sensitive information with your consent.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-4">How we collect and hold your information</h3>
            <p>Unless it’s unreasonable or impracticable, we will try to collect personal information directly from you. We might collect your information when you fill out a form with us, when you’ve given us a call or used our websites.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-4">How we use your personal information</h3>
            <p>Collecting your personal information allows us to provide you with the products and services you’ve asked for. This means we can use your information to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>provide you with information about products and services;</li>
              <li>consider your request for products and services, including your eligibility;</li>
              <li>process your application and provide you with products and services; and</li>
              <li>administer products and services which includes answering your requests and complaints.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-4">Who do we share your personal information with</h3>
            <p>We may share your information with other organisations for any purposes for which we use your information. This includes your representatives (financial advisers, lawyers), credit reporting bodies, and third parties involved in managing your product or service.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-4">How you can generally access your information</h3>
            <p>We‘ll always give you access to your personal information unless there are certain legal reasons why we can’t. You can ask us in writing to access your personal information that we hold.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-4">How do you generally make a complaint?</h3>
            <p>If you have a complaint about how we handle your personal information, we want to hear from you. You can contact us by using the details below:</p>
            <div className="bg-[#E6DEEE]/30 p-8 rounded-3xl border border-[#E6DEEE]">
              <p className="font-bold text-[#250B40]">The Privacy Officer</p>
              <p>Crown Lending</p>
              <p>Level 9, 390 St Kilda Road</p>
              <p>Melbourne VIC 3004</p>
              <p>Telephone: 1300 882 981</p>
              <p>Email: admin@crownfinance.com.au</p>
            </div>
          </section>

          <section className="pt-8 border-t border-[#E6DEEE]">
            <h4 className="font-bold mb-2">Footnotes:</h4>
            <p className="text-sm text-[#250B40]/50">Consumer credit liability information and repayment history information: These information types can only be provided to credit reporting bodies on and after 12 March 2014 in connection with a consumer credit facility.</p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#250B40] text-white py-12 px-4 text-center">
        <p className="text-[#E6DEEE]/40 text-sm font-bold uppercase tracking-widest">© CROWN LENDING PTY LTD. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
};

export default PrivacyPolicy;
