import React, { useEffect, useMemo, useState } from "react";
import SelectChild from "./features/SelectChild";
import DocumentsHeader from "./features/DocumentsHeader";
import DocumentsSearch from "./features/DocumentsSearch";
import DocumentCategories from "./features/DocumentCategories";
import DocumentsContent from "./features/DocumentsContent";
import UploadDocumentsModal from "./features/UploadDocumentsModal";
import {
  useGetAllChildrenOfParentQuery,
  useGetParentChildDocumentsQuery,
} from "@/services";

const ParentDocuments: React.FC = () => {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedChild, setSelectedChild] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const { data, refetch } = useGetParentChildDocumentsQuery(
    {
      id: selectedChild,
    },
    { skip: !selectedChild },
  );

  const { data: getAllChildren } = useGetAllChildrenOfParentQuery();

  const childData = getAllChildren?.payload;

  const filterData = useMemo(() => {
    if (!data?.payload?.documents) return [];
    if (!searchTerm) return data.payload.documents;
    return data.payload.documents.filter((doc: any) =>
      doc?.name?.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [data?.payload?.documents, searchTerm]);

  useEffect(() => {
    if (childData?.length > 0) {
      setSelectedChild(childData[0]?.id);
    }
  }, [childData]);
  return (
    <div className="space-y-4">
      <SelectChild
        childData={childData}
        selectedChild={selectedChild}
        setSelectedChild={setSelectedChild}
      />
      <DocumentsHeader
        data={childData}
        onUploadClick={() => setIsUploadModalOpen(true)}
      />
      <DocumentsSearch
        value={searchTerm}
        handleSearch={(e: any) => setSearchTerm(e.target.value)}
      />
      <DocumentCategories documentsCount={data?.payload?.counts} />
      <DocumentsContent documentsData={filterData} />
      <UploadDocumentsModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        selectedChild={selectedChild}
        refetch={refetch}
      />
    </div>
  );
};

export default ParentDocuments;
