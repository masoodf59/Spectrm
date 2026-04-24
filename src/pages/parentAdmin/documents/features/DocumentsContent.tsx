import React, { useRef, useState } from "react";
import { Upload, File, Trash } from "lucide-react";
import { ExportIcon } from "@/assets/svgIcons";

const DocumentsContent = ({ documentsData }: any) => {
  return (
    <div className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary">
      <h2 className="text-xl font-semibold text-content-heading mb-4">
        All Documents ({documentsData?.length})
      </h2>
      {documentsData?.length > 0 ? (
        <>
          {documentsData?.map((val: any) => {
            return (
              <>
                <div className="bg-white p-4 rounded-lg border flex items-center justify-between border-gray-200 shadow hover:shadow-md mt-3">
                  <a href={val?.document} target="__blank">
                    {val?.name}
                  </a>
                  {/* <p>
                    {" "}
                    <Trash size={20} color="red" />
                  </p> */}
                </div>
              </>
            );
          })}
        </>
      ) : (
        <div className="flex items-center justify-center h-[20vh]">
          <p className="text-md text-gray-500">No documents found</p>
        </div>
      )}
    </div>
  );
};

export default DocumentsContent;
