"use client";
import { Upload } from "@/app/components/Index";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState, useRef, useEffect } from "react";
import Popup from "./Popup";
import { BsCloudUpload } from "react-icons/bs"; // Add an upload icon

const CardC = () => {
  
  const [data, setData] = useState<any[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  

  const handleClose = () => {
    setIsPopupOpen(false);
    setData(null);
  };

  const handleClick = () => {
    setIsLoading(true);
    fileInputRef.current?.click();
  };

  useEffect(() => {
    if (data && data.length > 0) {
      setIsPopupOpen(true);
    }
  }, [data]);

  return (
    <>
      <Card
        className="max-w-lg w-full cursor-pointer flex flex-col items-center justify-center min-h-[300px] 
                   transition-all duration-300 ease-in-out
                   hover:shadow-xl hover:border-primary/50 hover:-translate-y-1
                   border-2 border-dashed border-gray-200 bg-card text-card-foreground"
        onClick={handleClick}
      >
        {data ? (
          <CardHeader className="w-full">
            <CardTitle className="text-green-600 flex items-center gap-2">
              <BsCloudUpload className="w-6 h-6" />
              File Loaded
            </CardTitle>
          </CardHeader>
        ) : (
          <>
            <CardHeader className="w-full text-center items-center">
              {/* 2. Added a large icon for visual cue */}
              <div className="mb-4 p-4 bg-primary/10 rounded-full">
                <BsCloudUpload className={`w-12 h-12 text-primary ${isLoading ? 'animate-bounce' : ''}`} />
              </div>
              <CardTitle className="text-2xl">
                {isLoading ? "Processing..." : "Upload CSV"}
              </CardTitle>
              <CardDescription className="text-base mt-2">
                {isLoading
                  ? "Reading your file..."
                  : "Click or drag & drop to import leads"}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="flex flex-col items-center justify-center w-full py-4">
              <Upload
                ref={fileInputRef}
                onDataLoaded={setData}
                onLoadingChange={setIsLoading}
              />
            </CardContent>
          </>
        )}
      </Card>

      <Popup isOpen={isPopupOpen} onClose={handleClose} data={data} />
    </>
  );
};

export default CardC;   