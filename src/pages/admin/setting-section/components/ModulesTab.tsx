import { useEffect, useState } from "react";
import {
  Layers,
  FileText,
  DollarSign,
  MessageSquare,
  Lightbulb,
  X,
  AlertCircle,
} from "lucide-react";
import { Toggle } from "@/components/ui/Toggle";
import {
  useGetAppPermissionsDataQuery,
  useUpdateModulePermissionsSettingsMutation,
} from "@/services";
import { useToastContext } from "@/components";

interface Module {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

interface ModuleSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  iconBgColor: string;
  modules: Module[];
}

export default function ModulesTab() {
  const [showQuickTips, setShowQuickTips] = useState(true);
  const toast = useToastContext();
  const [moduleSections, setModuleSections] = useState<ModuleSection[]>([
    {
      id: "core",
      title: "Core Modules",
      icon: <Layers className="text-pink-500 w-4 h-4 sm:w-5 sm:h-5" />,
      iconBgColor: "bg-[#DE15671A]",
      modules: [
        {
          id: "learner_management",
          title: "Learner Management",
          description: "Manage learner profiles and information",
          enabled: true,
        },
        {
          id: "session_scheduling",
          title: "Session Scheduling",
          description: "Schedule and manage therapy sessions",
          enabled: true,
        },
        {
          id: "reports_analytics",
          title: "Reports & Analytics",
          description: "Generate reports and analytics",
          enabled: true,
        },
        {
          id: "document_management",
          title: "Document Management",
          description: "Store and manage documents",
          enabled: true,
        },
      ],
    },
    {
      id: "clinical",
      title: "Clinical Modules",
      icon: <FileText className="text-orange-500 w-4 h-4 sm:w-5 sm:h-5" />,
      iconBgColor: "bg-[#FF611D1A]",
      modules: [
        {
          id: "data_collection",
          title: "Data Collection",
          description: "Collect and track session data",
          enabled: true,
        },
        {
          id: "progress_tracking",
          title: "Progress Tracking",
          description: "Monitor learner progress and goals",
          enabled: true,
        },
        {
          id: "telehealth_sessions",
          title: "Telehealth Sessions",
          description: "Conduct remote therapy sessions",
          enabled: false,
        },
      ],
    },
    {
      id: "billing",
      title: "Billing Modules",
      icon: <DollarSign className="text-purple-500 w-4 h-4 sm:w-5 sm:h-5" />,
      iconBgColor: "bg-[#9820A71A]",
      modules: [
        {
          id: "billing_invoicing",
          title: "Billing & Invoicing",
          description: "Manage invoices and payments",
          enabled: true,
        },
      ],
    },
    {
      id: "communication",
      title: "Communication Modules",
      icon: <MessageSquare className="text-green-500 w-4 h-4 sm:w-5 sm:h-5" />,
      iconBgColor: "bg-[#E6FAF5]",
      modules: [
        {
          id: "secure_messaging",
          title: "Secure Messaging",
          description: "HIPAA-compliant messaging system",
          enabled: true,
        },
        {
          id: "parent_portal",
          title: "Parent Portal",
          description: "Parent access to progress and updates",
          enabled: true,
        },
      ],
    },
  ]);
  const [updateModulePermissionsSettings] =
    useUpdateModulePermissionsSettingsMutation();

  const { data, refetch } = useGetAppPermissionsDataQuery();

  const buildModulesPayload = (sections: ModuleSection[]) => {
    const payload: Record<string, boolean> = {};

    sections.forEach((section) => {
      section.modules.forEach((module) => {
        payload[module.id] = module.enabled;
      });
    });

    return payload;
  };
  const handleToggle = async (sectionId: string, moduleId: string) => {
    const updatedSections = moduleSections.map((section) =>
      section.id === sectionId
        ? {
            ...section,
            modules: section.modules.map((module) =>
              module.id === moduleId
                ? { ...module, enabled: !module.enabled }
                : module,
            ),
          }
        : section,
    );

    setModuleSections(updatedSections);
    const payload = buildModulesPayload(updatedSections);

    try {
      const result = await updateModulePermissionsSettings({
        data: payload,
      }).unwrap();

      if (result?.success) {
        toast.success("Module permissions updated successfully");
        refetch();
      }
    } catch (error) {
      console.error("Failed to update modules", error);
    }
  };

  useEffect(() => {
    if (!data?.payload) return;
    const apiModules = data.payload as Record<string, boolean>;
    setModuleSections((prevSections) =>
      prevSections.map((section) => ({
        ...section,
        modules: section.modules.map((module) => ({
          ...module,
          enabled: Boolean(apiModules[module.id]),
        })),
      })),
    );
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-4  shadow-sm">
        <div className="mb-5">
          <h1 className="text-lg font-semibold text-gray-900 mb-2">
            Module Configuration
          </h1>
          <p className="text-sm  text-gray-600">
            Enable or disable system modules for your clinic
          </p>
        </div>
        {moduleSections.map((section, sectionIndex) => (
          <div key={section.id}>
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div
                className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full ${section.iconBgColor} flex items-center justify-center`}
              >
                {section.icon}
              </div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                {section.title}
              </h2>
            </div>

            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 last:mb-0">
              {section.modules.map((module) => (
                <div
                  key={module.id}
                  className="flex items-center justify-between gap-4 p-3 sm:p-4  rounded-lg border border-gray-200"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                        {module.title}
                      </h3>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                          module.enabled
                            ? "bg-green-100 text-green-800 border border-green-200"
                            : "bg-gray-100 text-gray-800 border border-gray-200"
                        }`}
                      >
                        {module.enabled ? "Enabled" : "Disabled"}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {module.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      checked={module.enabled}
                      onChange={() => handleToggle(section.id, module.id)}
                      aria-label={`Toggle ${module.title}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Divider between sections */}
            {sectionIndex < moduleSections.length - 1 && (
              <div className="border-b border-gray-200 mb-6 sm:mb-8"></div>
            )}
          </div>
        ))}

        {/* Important Notice */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 sm:p-6 mt-6 sm:mt-8">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-orange-200 flex items-center justify-center">
              <AlertCircle className="text-orange-400 w-3 h-3 sm:w-4 sm:h-4" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-1">
                Important Notice
              </h3>
              <p className="text-xs sm:text-sm text-gray-700">
                Disabling core modules may affect system functionality. Some
                modules may have dependencies on others.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Tips Banner - Separate White Container */}
      {showQuickTips && (
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-blue-200">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 sm:p-6 relative">
            <button
              type="button"
              onClick={() => setShowQuickTips(false)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 rounded-full border-2 border-[#00A4FF] hover:bg-blue-600 flex items-center justify-center transition-colors"
              aria-label="Close tips"
            >
              <X size={14} className="text-[#00A4FF]" />
            </button>
            <div className="flex items-start gap-3 sm:gap-4 pr-8 sm:pr-10">
              <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-500 flex items-center justify-center">
                <Lightbulb className="text-white w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="flex-1">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
                  Quick Tips
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-blue-700">
                      Keep your profile information up to date to ensure
                      accurate communication with parents and therapists.
                    </p>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-blue-700">
                      Enable two-factor authentication in the Security tab for
                      enhanced account protection.
                    </p>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-blue-700">
                      Customize notification preferences to stay informed
                      without being overwhelmed by alerts.
                    </p>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-blue-700">
                      Adjust the session timeout setting based on your clinic's
                      security requirements.
                    </p>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-blue-700">
                      Review active sessions regularly and sign out unused
                      devices for better security.
                    </p>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-blue-700">
                      Admin users can enable or disable system modules in the
                      Modules tab to customize the platform for your clinic.
                    </p>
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
