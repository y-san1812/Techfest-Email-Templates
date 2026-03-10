import { FileCode, Download, Mail, CheckCircle } from "lucide-react";

export function ExportGuide() {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto my-8">
      <div className="flex items-center gap-3 mb-6">
        <FileCode className="w-8 h-8 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">How to Use These Email Templates</h2>
      </div>

      <div className="space-y-6">
        {/* Step 1 */}
        <div className="border-l-4 border-blue-600 pl-4">
          <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">1</span>
            Export the HTML
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Right-click on the preview and select "Inspect Element". Copy the entire HTML structure 
            from the email template component. Each template is self-contained with inline styles.
          </p>
        </div>

        {/* Step 2 */}
        <div className="border-l-4 border-blue-600 pl-4">
          <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">2</span>
            Email Client Compatibility
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-2">
            These templates use inline styles and email-safe HTML to ensure compatibility with:
          </p>
          <ul className="list-disc list-inside text-gray-600 text-sm space-y-1 ml-4">
            <li>Gmail, Outlook, Yahoo Mail, Apple Mail</li>
            <li>Mobile email clients (iOS, Android)</li>
            <li>Email marketing platforms (Mailchimp, SendGrid, etc.)</li>
          </ul>
        </div>

        {/* Step 3 */}
        <div className="border-l-4 border-blue-600 pl-4">
          <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">3</span>
            Customize Content
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Replace placeholder text, update dates, customize colors, and add your actual TechFest logo. 
            All styling is inline, making it easy to modify without breaking the layout.
          </p>
        </div>

        {/* Step 4 */}
        <div className="border-l-4 border-blue-600 pl-4">
          <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">4</span>
            Test Before Sending
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Always send test emails to yourself and check rendering across different email clients 
            and devices (desktop, mobile, tablet) before sending to your audience.
          </p>
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-br from-blue-50 to-amber-50 p-6 rounded-lg mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Email Marketing Best Practices
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Personalize emails with recipient names and relevant information</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Use compelling subject lines (50-60 characters)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Include clear call-to-action buttons that stand out</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Maintain 600-700px width for optimal desktop/mobile viewing</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Always include unsubscribe links (legal requirement)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Optimize images for email (compress and use alt text)</span>
            </li>
          </ul>
        </div>

        {/* Template Features */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Template Features</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Responsive design (mobile-friendly)</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Inline CSS for email compatibility</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Professional gradient backgrounds</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Modular, reusable components</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Consistent branding across all templates</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Clear call-to-action buttons</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
