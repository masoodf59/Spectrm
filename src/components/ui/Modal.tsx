import React from "react";
import { classNames } from "@/utils/helpers";
import { X } from "lucide-react";

const sizes: Record<string, string> = {
  sm: "max-w-md",
  md: "max-w-xl",
  lg: "max-w-3xl",
  xl: "max-w-5xl",
};

type Props = {
  title?: React.ReactNode;
  description?: string;
  isOpen: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  customClass?: string;
  isClosIconShow?: boolean;
};

const Modal: React.FC<Props> = ({
  title,
  description,
  isOpen,
  onClose,
  children,
  footer,
  size = "md",
  customClass,
  isClosIconShow = true,
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 h-[100vh]" />
      <div
        className={classNames(
          "relative bg-white w-full mx-4 rounded-lg shadow",
          sizes[size],
          customClass
        )}
      >
        <div className="flex jusity-between w-full">
          {title ? (
            <div className="p-4 w-[85%]">
              <h3 className="text-xl font-semibold text-[#1F1F1F]">{title}</h3>
              <p className="text-sm text-[#626262]">{description}</p>
            </div>
          ) : null}
          {isClosIconShow === true && (
            <div className="w-[15%]  flex flex-col items-end ">
              <X
                className="text-gray-700 w-7 h-7 mr-2 mt-2 cursor-pointer"
                onClick={onClose}
              />
            </div>
          )}
        </div>
        <div className="p-4">{children}</div>
        {footer ? <div className="p-4">{footer}</div> : null}
      </div>
    </div>
  );
};

export default Modal;
