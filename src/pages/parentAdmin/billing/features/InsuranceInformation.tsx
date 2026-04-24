import React from "react";
import { AlertCircle } from "lucide-react";

const InsuranceInformation: React.FC = () => {
  return (
    <div className="space-y-6 text-left">
      {/* Insurance Information Section */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-content-heading">
            Insurance Information
          </h2>
          <p className="text-sm text-content-body-light mt-1">
            View your insurance coverage and authorization details
          </p>
        </div>

        <div className="">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-left bg-bg-light rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Insurance Provider</p>
              <p className="text-sm font-semibold text-content-heading">
                Blue Cross Blue Shield
              </p>
            </div>
            <div className="text-left bg-bg-light rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Policy Number</p>
              <p className="text-sm font-semibold text-content-heading">
                BCBS-123456789
              </p>
            </div>
            <div className="text-left bg-bg-light rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Group Number</p>
              <p className="text-sm font-semibold text-content-heading">
                GRP-987654
              </p>
            </div>
            <div className="text-left bg-bg-light rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Member ID</p>
              <p className="text-sm font-semibold text-content-heading">
                MEM-456789123
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Coverage Details Section */}
      <div className="space-y-4 border-t border-border-primary pt-4">
        <h2 className="text-xl font-semibold text-content-heading">Coverage Details</h2>

        <div className="">
          {/* Authorized Sessions */}
          <div className="border-2 border-blue-200 rounded-xl p-4 bg-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-content-heading mb-1">
                  Authorized Sessions
                </p>
                <p className="text-xs text-gray-600">Current authorization period</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-semibold text-blue-500">40 / 60</p>
                <p className="text-xs text-gray-600">sessions used</p>
              </div>
            </div>
          </div>

          {/* Other Coverage Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div className="text-left bg-bg-light rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Authorization Start</p>
              <p className="text-sm font-semibold text-content-heading">Sep 1, 2025</p>
            </div>
            <div className="text-left bg-bg-light rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Authorization End</p>
              <p className="text-sm font-semibold text-content-heading">Dec 31, 2025</p>
            </div>
            <div className="text-left bg-bg-light rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Copay Amount</p>
              <p className="text-sm font-semibold text-content-heading">
                $25.00 per session
              </p>
            </div>
            <div className="text-left bg-bg-light rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Deductible Status</p>
              <p className="text-sm font-semibold text-green-500">Met</p>
            </div>
          </div>
        </div>
      </div>

      {/* Billing Notes Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-content-heading">Billing Notes</h2>

        <div className="bg-[#FFEFD2] border border-yellow rounded-xl p-4 flex items-start gap-4">
          <div className="bg-yellow rounded-md p-2 w-9 h-9 flex items-center justify-center">
            <AlertCircle size={16} className="text-white" />
          </div>

          <div className="flex-1">
            <h3 className="text-sm font-medium text-content-heading">
              Authorization Renewal Required
            </h3>
            <p className="text-xs text-content-body-light">
              Your current authorization expires on Dec 31, 2025. Please contact
              your insurance provider to renew authorization for continued services.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsuranceInformation;

