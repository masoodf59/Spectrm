import React from "react";
import { Button } from "@/components";
import { AlertCircle } from "lucide-react";
import { CardIcon } from "@/assets/svgIcons";

interface OverduePaymentBannerProps {
  onPayNow: (val: any) => void;
  data: any;
}

const OverduePaymentBanner: React.FC<OverduePaymentBannerProps> = ({
  data,
  onPayNow,
}) => {
  return (
    <>
      {data?.map((val: any) => {
        return (
          <div className="bg-[#FFF8F8] border border-[#FFADAE] rounded-xl p-4 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[10px] bg-orange-500/10 flex items-center justify-center shrink-0">
                <AlertCircle size={24} className="text-orange-500" />
              </div>
              <div>
                <h2 className="text-content-heading text-base font-semibold">
                  Overdue Payment
                </h2>
                <p className="text-content-body-light text-sm">
                  You have overdue invoice totaling ${val?.totalAmount}. Please
                  make a payment to avoid service interruption.
                </p>
              </div>
            </div>
            <Button
              className="bg-[#FF4D4F]! text-white! font-semibold!  hover:bg-gray-100 rounded-lg text-base font-dm"
              onClick={() => onPayNow(val)}
              leftIcon={
                <CardIcon
                  width="20"
                  height="20"
                  fill="#fff"
                  color="#fff"
                  stroke="#fff"
                />
              }
            >
              Pay Now
            </Button>
          </div>
        );
      })}
    </>
  );
};

export default OverduePaymentBanner;
