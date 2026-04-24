import React from "react";
import { Modal } from "@/components";
import { Check, X } from "lucide-react";

interface SuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    message?: string;
}

const SuccessModal: React.FC<SuccessModalProps> = ({
    isOpen,
    onClose,
    message = "Appointment Confirmed Successfully!",
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            size="sm"
            isClosIconShow={false}
            customClass="max-w-sm"
        >
            <div className="relative flex flex-col items-center justify-center py-12 px-6">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-content-body-light hover:text-content-heading hover:bg-gray-100 rounded-full transition-colors"
                    aria-label="Close"
                >
                    <X size={20} />
                </button>
                {/* Animated Checkmark with Ripple Effect */}
                <div className="relative mb-8 w-32 h-32 flex items-center justify-center">
                    {/* Outer ripple circles */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-28 h-28 rounded-full bg-green-100 animate-ping opacity-60"></div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full bg-green-50 animate-pulse"></div>
                    </div>
                    {/* Inner ripple */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full bg-green-100 opacity-40"></div>
                    </div>
                    {/* Main checkmark circle */}
                    <div className="relative w-20 h-20 rounded-full bg-green-600 flex items-center justify-center shadow-lg">
                        <Check size={40} className="text-white" strokeWidth={3.5} />
                    </div>
                </div>

                {/* Success Message */}
                <h3 className="text-xl font-bold text-content-heading text-center">
                    {message}
                </h3>
            </div>
        </Modal>
    );
};

export default SuccessModal;

