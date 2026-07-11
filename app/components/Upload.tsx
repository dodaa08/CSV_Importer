"use client";
import { IoCloudUpload } from "react-icons/io5";
import { forwardRef } from "react";
import CSVReader from '@uiw/react-csv-reader';

interface UploadProps {
    onDataLoaded: (data: any[]) => void;
    onLoadingChange?: (loading: boolean) => void;
}

const Upload = forwardRef<HTMLInputElement, UploadProps>(({ onDataLoaded, onLoadingChange }, ref) => {
    return (
        <div className="flex flex-row gap-2">
            <div className="py-1"><IoCloudUpload /></div>
            <CSVReader
                ref={ref}
                accept=".csv"
                placeholder="Upload your CSV files to see Magic!"
                strict={false}
                onError={(error) => {
                    onLoadingChange?.(false); 
                    alert(`Error: ${error.message}`)}
                }
                onFileLoaded={(csvData, fileInfo) => {
                    if (!fileInfo.name.toLowerCase().endsWith(".csv")) {
                        alert("Please upload a valid .csv file");
                        onLoadingChange?.(false);
                        return;
                    }
                    onDataLoaded(csvData);
                    onLoadingChange?.(false);
                }}
                parserOptions={{
                    header: true,
                    skipEmptyLines: true,
                }}
            />
        </div>
    )
});

Upload.displayName = "Upload";

export default Upload;