import React, { useRef, useState } from "react";
import { FileText, Trash2, Pencil, Send, X, Eye } from "lucide-react";
import {
  useDeleteUploadedDocumentMutation,
  useGetUploadedDocumentsQuery,
  useUpdateDocumentMutation,
  useUploadNewDocumentMutation,
} from "@/services";
import { Button, Modal, useToastContext } from "@/components";

interface UploadedDoc {
  id?: string;
  name: string;
  file: File;
}

export default function Documents({ data }: any) {
  const [documents, setDocuments] = useState<UploadedDoc[]>([]);
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [updateDocData, setUpdateDocData] = useState<any>(null);
  const toast = useToastContext();

  const [uploadNewDocument, { isLoading: uploadDocLoading }] =
    useUploadNewDocumentMutation();
  const [updateDocument, { isLoading: updateDocLoading }] =
    useUpdateDocumentMutation();
  const [deleteUploadedDocument] = useDeleteUploadedDocumentMutation();
  const { data: getAllDocuments, refetch } = useGetUploadedDocumentsQuery();

  const DocumentsList = getAllDocuments?.payload?.records;

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/plain",
  ];

  const handleUpload = (file: File) => {
    if (!allowedTypes.includes(file.type)) {
      alert("Unsupported file type");
      return;
    }
    setDocuments([
      {
        id: "",
        name: file.name,
        file,
      },
    ]);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    handleUpload(file);
    e.target.value = "";
  };

  const removeDocument = async (id: string) => {
    try {
      const resp = await deleteUploadedDocument(id).unwrap();
      if (resp?.success === true) {
        toast.success("Document delete successfully");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  const editDocument = (val: any) => {
    setEditingDocId(val?.id);
    setUpdateDocData(val);
    setOpen(true);
  };

  const sendDocument = async () => {
    const formData = new FormData();

    if (!editingDocId && !updateDocData) {
      formData.append("user_id", data?.learner?.id);
    }
    formData.append("file", documents[0]?.file);

    try {
      const resp = editingDocId
        ? await updateDocument({ id: editingDocId, formData }).unwrap()
        : await uploadNewDocument(formData).unwrap();
      if (resp?.success === true) {
        refetch();
        setDocuments([]);
        setEditingDocId("");
        setUpdateDocData(null);
        setOpen(false);
        toast.success(
          editingDocId
            ? "Document update successfully"
            : "Document sent successfully"
        );
      }
    } catch (err: any) {
      const errorMessage = err?.message || err?.data?.message;
      console.error(err);
      toast.error(errorMessage || "Failed to send document");
    }
  };

  return (
    <div className="w-full h-full lg:p-6 md:p-6 p-3">
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx,.txt"
        onChange={onFileChange}
      />

      {DocumentsList?.length === 0 ? (
        <div className="flex flex-col items-center justify-center border border-gray-300 rounded-xl lg:h-[60vh] md:h-[55vh] h-[30vh] bg-white text-gray-500">
          <FileText size={48} className="text-gray-400 mb-4" />
          <p className="text-lg mb-4">No documents uploaded yet</p>

          <label className="cursor-pointer">
            <span
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
              onClick={() => setOpen(true)}
            >
              Upload Document
            </span>
          </label>
        </div>
      ) : (
        <>
          <div className="text-end mb-5" onClick={() => setOpen(true)}>
            <Button
              className="rounded-lg font-medium text-md font-dm"
              leftIcon={FileText}
            >
              Add Document
            </Button>
          </div>
        </>
      )}
      {DocumentsList?.length > 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {DocumentsList?.map((doc: any) => (
              <div
                key={doc?.id}
                className="p-4 bg-white border border-gray-300 rounded-xl shadow flex items-center justify-between"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <FileText size={18} className="text-gray-500" />
                  <p className="text-sm truncate">{doc?.name}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      window.open(
                        doc?.document,
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                    className="text-blue-500 hover:text-blue-700"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => editDocument(doc)}
                    className="text-green-500 hover:text-green-700"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => removeDocument(doc?.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setEditingDocId("");
          setUpdateDocData(null);
        }}
        title={editingDocId ? "Edit Document" : "Upload New Document"}
      >
        <div className="flex flex-col items-center justify-center border border-gray-300 rounded-xl h-[25vh] bg-white text-gray-500">
          {documents?.length === 0 && !updateDocData && (
            <div className="text-center flex items-center justify-center flex-col mb-5">
              <FileText size={48} className="text-gray-400 mb-2" />
              <p className="text-lg">No documents uploaded yet</p>
            </div>
          )}

          {(documents?.length > 0 || updateDocData !== null) && (
            <div className="mb-5 gap-2 p-4 bg-white border border-gray-300 rounded-xl shadow flex items-center justify-between">
              <p className="font-medium text-md ">
                {documents[0]?.name ? documents[0]?.name : updateDocData?.name}
              </p>
              <X
                className="text-red-700 cursor-pointer"
                size={18}
                onClick={() => {
                  setDocuments([]);
                  setUpdateDocData(null);
                }}
              />
            </div>
          )}
          {documents?.length === 0 && !updateDocData && (
            <label className="cursor-pointer">
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept=".pdf,.doc,.docx,.txt"
                onChange={onFileChange}
              />
              <span className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
                Upload Document
              </span>
            </label>
          )}
        </div>
        <div className="text-end my-3">
          <Button
            className="rounded-lg font-medium font-dm text-md"
            disabled={
              documents?.length === 0 || uploadDocLoading || updateDocLoading
            }
            onClick={sendDocument}
            leftIcon={Send}
          >
            Submit
          </Button>
        </div>
      </Modal>
    </div>
  );
}
