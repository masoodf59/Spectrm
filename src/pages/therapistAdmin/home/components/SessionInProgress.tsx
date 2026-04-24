import {
  CalendarTickIcon,
  DocumentTextIcon,
  PauseIcon,
} from "@/assets/svgIcons";
import { Button } from "@/components";
import { CircleAlert } from "lucide-react";

const SessionInProgress = () => {
  return (
    <div className="mt-5">
      <div
        className="flex flex-wrap items-center justify-between  gap-4 bg-[#FF611D0D] 
                border-l-4 border-orange-500
               lg:h-[92px]
               h-auto 
                rounded-2xl 
                p-6"
      >
        {/* Left Section */}
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-md flex items-center justify-center bg-icon-quinary">
            <CircleAlert width="24" height="24" className="text-orange-500" />
          </div>

          <div>
            <p className="text-md font-semibold text-content-heading font-dm">
              Session in Progress
            </p>
            <p className="text-sm text-content-body-light font-dm mt-0.5">
              Emma Davis &nbsp;•&nbsp; Started at 11:49
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center flex-wrap gap-3">
          <Button
            className="flex items-center gap-2 bg-white! text-sm text-content-body-light font-semibold font-dm shadow rounded-lg px-4 py-2"
            leftIcon={<DocumentTextIcon width="16" height="16" />}
          >
            Collect Data
          </Button>

          <Button
            className="flex items-center gap-2 bg-white! text-content-body-light text-sm font-semibold font-dm shadow rounded-lg px-4 py-2"
            leftIcon={<PauseIcon width="16" height="16" />}
          >
            Pause
          </Button>

          <Button
            className="flex items-center gap-2 bg-orange-500! text-white text-sm font-semibold font-dm rounded-lg px-4 py-2"
            leftIcon={<CalendarTickIcon width="16" height="16" />}
          >
            End Session
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SessionInProgress;
