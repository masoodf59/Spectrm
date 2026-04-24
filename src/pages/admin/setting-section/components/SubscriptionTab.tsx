import { useState } from "react";
import {
  CheckCircle2,
  Download,
  Edit,
  CreditCard,
  FileText,
  Lightbulb,
  X,
  ArrowUp,
  SquareArrowOutUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function SubscriptionTab() {
  const [showQuickTips, setShowQuickTips] = useState(true);

  return (
    <div className="space-y-6">
      {/* Current Subscription Plan */}
      <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">
            Current Subscription Plan
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Manage your billing and subscription
          </p>
        </div>

        {/* Plan Card */}
        <div className="bg-white border border-blue-200 rounded-xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Professional Plan
                </h3>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                  Active
                </span>
              </div>
              <p className="text-sm text-gray-600">Renews on 12/1/2025</p>
            </div>
            <div className="text-right">
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                $1250.00
              </div>
              <p className="text-sm text-gray-600">per month</p>
            </div>
          </div>

          {/* Limit Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
              <p className="text-sm font-medium text-pink-600 mb-2">
                Max Learners
              </p>
              <p className="text-2xl font-bold text-gray-900">50</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <p className="text-sm font-medium text-orange-600 mb-2">
                Max Therapists
              </p>
              <p className="text-2xl font-bold text-gray-900">10</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <p className="text-sm font-medium text-purple-600 mb-2">
                Max Admins
              </p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
          </div>

          {/* Included Features */}
          <div className="mt-6">
            <h4 className="text-base font-semibold text-gray-900 mb-4">
              Included Features
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">
                  Unlimited data collection
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">
                  Advanced analytics
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">
                  HIPAA-compliant messaging
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">
                  Document management
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">Priority support</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">Custom reports</span>
              </div>
            </div>
          </div>

          {/* Available Plans */}
          <div className="mt-8">
            <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-6">
              Available Plans
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Starter Plan */}
              <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
                <h5 className="text-lg font-semibold text-gray-900 mb-4">
                  Starter
                </h5>
                <div className="mb-4">
                  <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                    $99
                  </span>
                  <span className="text-sm text-gray-600"> /mo</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>Up to 15 learners</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>3 therapist</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>1 Admin</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>Basic Features</span>
                  </li>
                </ul>
              </div>

              {/* Professional Plan - Current */}
              <div className="bg-blue-50 border-2 border-blue-500 rounded-xl p-4 sm:p-6 relative">
                <span className="absolute top-3 right-3 inline-flex items-center px-2 py-1 rounded-md text-xs font-semibold bg-blue-500 text-white">
                  Current
                </span>
                <h5 className="text-lg font-semibold text-gray-900 mb-4">
                  Professional
                </h5>
                <div className="mb-4">
                  <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                    $299
                  </span>
                  <span className="text-sm text-gray-600"> /mo</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>Up to 50 learners</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>10 therapists</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>3 Admin</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>All Features</span>
                  </li>
                </ul>
              </div>

              {/* Enterprise Plan */}
              <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
                <h5 className="text-lg font-semibold text-gray-900 mb-4">
                  Enterprise
                </h5>
                <div className="mb-4">
                  <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                    $599
                  </span>
                  <span className="text-sm text-gray-600"> /mo</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>Unlimited learners</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>Unlimited therapists</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>Unlimited admins</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></span>
                    <span>Premium support</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2 rounded-lg border-gray-900"
              >
                <Download className="w-4 h-4" />
                Download Invoice
              </Button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  Cancel
                </button>
                <Button
                  size="sm"
                  className="flex items-center gap-2 rounded-lg !bg-[#00A4FF]"
                >
                  <SquareArrowOutUpRight className="w-4 h-4" />
                  Upgrade Plan
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
        <div className="mb-6">
          <h2 className="text-lg  font-semibold text-gray-900 mb-1">
            Payment Method
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Manage your payment information
          </p>
        </div>

        {/* Current Payment Method */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-green-100 flex items-center justify-center">
                <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              </div>
              <div>
                <p className="text-base sm:text-lg font-semibold text-gray-900">
                  Visa ending in 4242
                </p>
                <p className="text-sm text-gray-600">Expires 12/2025</p>
              </div>
            </div>
            <Button
              variant="primary"
              size="sm"
              className="flex items-center rounded-lg !bg-[#00A4FF] gap-2"
            >
              <Edit className="w-4 h-4" />
              Edit
            </Button>
          </div>
        </div>

        {/* Add Payment Method Button */}
        <button
          type="button"
          className="w-full border border-gray-300 rounded-xl p-4 text-center text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <span className="text-base font-medium">+ Add payment Method</span>
        </button>
      </div>

      {/* Billing History */}
      <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
        <div className="mb-6">
          <h2 className="text-lg  font-semibold text-gray-900 mb-1">
            Billing History
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            View your past invoices
          </p>
        </div>

        {/* Invoice List */}
        <div className="space-y-4">
          {/* November 2025 */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-pink-100 flex items-center justify-center">
                  <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-pink-600" />
                </div>
                <div>
                  <p className="text-base sm:text-lg font-semibold text-gray-900">
                    November 2025
                  </p>
                  <p className="text-sm text-gray-600">Paid on Nov 1, 2025</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-lg sm:text-xl font-semibold text-[#00A4FF]">
                  $299.00
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 rounded-lg border-gray-900"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </div>
            </div>
          </div>

          {/* October 2025 */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                  <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-base sm:text-lg font-semibold text-gray-900">
                    October 2025
                  </p>
                  <p className="text-sm text-gray-600">Paid on Oct 1, 2025</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-lg sm:text-xl font-semibold text-[#00A4FF]">
                  $299.00
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 rounded-lg border-gray-900"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </div>
            </div>
          </div>

          {/* September 2025 */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                  <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-base sm:text-lg font-semibold text-gray-900">
                    September 2025
                  </p>
                  <p className="text-sm text-gray-600">Paid on Sep 1, 2025</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-lg sm:text-xl font-semibold text-[#00A4FF]">
                  $299.00
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 rounded-lg border-gray-900"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      {showQuickTips && (
        <div className="bg-white rounded-xl p-4 sm:p-6 border border-blue-200">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 sm:p-6 relative">
            <button
              type="button"
              onClick={() => setShowQuickTips(false)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-blue-500 hover:bg-blue-100 flex items-center justify-center transition-colors"
              aria-label="Close tips"
            >
              <X size={14} className="text-blue-500" />
            </button>
            <div className="flex items-start gap-3 sm:gap-4 mb-4">
              <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#00A4FF] flex items-center justify-center">
                <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                  Quick Tips
                </h3>
                <ul className="space-y-2 text-sm text-blue-700">
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <span>
                      Keep your profile information up to date to ensure
                      accurate communication with parents and therapists.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <span>
                      Enable two-factor authentication in the Security tab for
                      enhanced account protection.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <span>
                      Customize notification preferences to stay informed
                      without being overwhelmed by alerts...
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <span>
                      Adjust the session timeout setting based on your clinic's
                      security requirements....
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <span>
                      Review active sessions regularly and sign out unused
                      devices for better security.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <span>
                      Admin users can enable or disable system modules in the
                      Modules tab to customize the platform for your clinic.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
