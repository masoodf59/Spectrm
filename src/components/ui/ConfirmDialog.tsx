import React from "react";
import { Modal, Button } from "@/components";
import { AlertTriangle } from "lucide-react";

interface ConfirmDialogProps {
    isOpen: boolean;
    title?: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
    variant?: "danger" | "warning" | "info";
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
    isOpen,
    title = "Confirm Action",
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    onConfirm,
    onCancel,
    variant = "danger",
}) => {
    const footer = (
        <div className="flex justify-end items-center gap-2">
            <Button
                variant="ghost"
                onClick={onCancel}
                className="text-content-heading"
            >
                {cancelText}
            </Button>
            <Button
                onClick={onConfirm}
                className={
                    variant === "danger"
                        ? "bg-red-600! text-white! rounded-md text-sm font-semibold h-9 hover:bg-red-700!"
                        : variant === "warning"
                            ? "bg-yellow-600! text-white! rounded-md text-sm font-semibold h-9 hover:bg-yellow-700!"
                            : "bg-parent-primary! text-white! rounded-md text-sm font-semibold h-9"
                }
            >
                {confirmText}
            </Button>
        </div>
    );

    return (
        <Modal
            // title={title}
            isOpen={isOpen}
            onClose={onCancel}
            footer={footer}
            size="sm"
            isClosIconShow={false}
        >
            <div className="space-y-4">
                <div className="text-content-heading text-lg text-center font-semibold">{title}</div>
                <div className="flex flex-col text-center justify-center items-center gap-4">
                    <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${variant === "danger"
                            ? "bg-red-100 text-red-600"
                            : variant === "warning"
                                ? "bg-yellow-100 text-yellow-600"
                                : "bg-blue-100 text-blue-600"
                            }`}
                    >
                        <AlertTriangle size={20} />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm text-content-body-light">{message}</p>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default ConfirmDialog;

