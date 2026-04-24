import React, { createContext, useContext, useState, useCallback } from "react";
import ConfirmDialog from "./ConfirmDialog";

interface ConfirmDialogOptions {
    title?: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    variant?: "danger" | "warning" | "info";
}

interface ConfirmDialogContextType {
    confirm: (options: ConfirmDialogOptions) => Promise<boolean>;
}

const ConfirmDialogContext = createContext<ConfirmDialogContextType | null>(
    null
);

export const ConfirmDialogProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [options, setOptions] = useState<ConfirmDialogOptions>({
        message: "",
    });

    const [resolvePromise, setResolvePromise] = useState<
        ((value: boolean) => void) | null
    >(null);

    const confirm = useCallback(
        (dialogOptions: ConfirmDialogOptions): Promise<boolean> => {
            return new Promise((resolve) => {
                setOptions(dialogOptions);
                setIsOpen(true);
                setResolvePromise(() => resolve);
            });
        },
        []
    );

    const handleConfirm = useCallback(() => {
        setIsOpen(false);
        if (resolvePromise) {
            resolvePromise(true);
            setResolvePromise(null);
        }
    }, [resolvePromise]);

    const handleCancel = useCallback(() => {
        setIsOpen(false);
        if (resolvePromise) {
            resolvePromise(false);
            setResolvePromise(null);
        }
    }, [resolvePromise]);

    return (
        <ConfirmDialogContext.Provider value={{ confirm }}>
            <div className="">
                {children}
                <ConfirmDialog
                    isOpen={isOpen}
                    title={options.title}
                    message={options.message}
                    confirmText={options.confirmText}
                    cancelText={options.cancelText}
                    variant={options.variant}
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                />
            </div>
        </ConfirmDialogContext.Provider>
    );
};

export const useConfirmDialog = () => {
    const context = useContext(ConfirmDialogContext);
    if (!context) {
        throw new Error(
            "useConfirmDialog must be used within ConfirmDialogProvider"
        );
    }
    return context;
};

