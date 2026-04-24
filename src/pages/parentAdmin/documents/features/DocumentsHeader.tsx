import React from "react";
import { Button } from "@/components";
import { Plus } from "lucide-react";

interface DocumentsHeaderProps {
  onUploadClick: () => void;
  data?: any;
}

const DocumentsHeader: React.FC<DocumentsHeaderProps> = ({
  onUploadClick,
  data,
}) => {
  return (
    <div className="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 className="text-xl font-semibold text-content-heading">
          Documents
        </h1>
        <p className="text-sm text-content-body-light mt-1">
          View and manage therapy documents
        </p>
      </div>
      {data?.length > 0 && (
        <Button
          className="bg-parent-primary! rounded-lg font-semibold text-white font-dm"
          leftIcon={Plus}
          onClick={onUploadClick}
        >
          Upload Documents
        </Button>
      )}
    </div>
  );
};

export default DocumentsHeader;
