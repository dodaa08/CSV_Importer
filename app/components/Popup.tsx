"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { BsFiletypeCsv } from "react-icons/bs";
import { RxCross2 } from "react-icons/rx";
import { useTheme } from "next-themes";

import { useState } from "react";

interface PopI {
    isOpen : boolean
    onClose : ()=>void
    data : any[] | null
}

const Popup = ({isOpen, onClose, data} : PopI)=>{
    const [fileName, setFileName]  = useState("");
    const { theme } = useTheme();

    if(!isOpen) return null;

    return(
        <>
        <div className={`fixed inset-0 ${theme=="dark" ? "bg-black text-white"  : "bg-white text-black"} bg-opacity-50 flex items-center justify-center z-50`}>

        <div className={`flex flex-col border-2 border-gray-800 rounded-xl w-full p-10 max-w-lg max-h-lg relative shadow-xl gap-15`}>

            <button onClick={onClose} className="absolute top-4 right-4 hover:text-gray-600">
          <RxCross2 className="w-4 h-4 cursor-pointer" />
        </button>

         <div className="flex flex-col gap-2 mb-6">
          <h1 className="text-3xl font-bold">Import Leads via CSV</h1>
          <h2 className="text-xl text-gray-500">
            Upload a CSV file to bulk import leads into your system.
          </h2>
        </div>

            <div className="border-2 border-gray-800 p-4 rounded-lg ">
                {
                    fileName ? <>
                      <div className="flex flex-row justify-between">
                           <BsFiletypeCsv  className="" />
                            <h1 className="text-2xl font-bold">{fileName}</h1>
                           <button onClick={onClose} className="absolute top-4 right-4 hover:text-gray-600">
          <RxCross2 className="w-6 h-6" />
        </button>
                      </div>
                    </> : <>
                    <div className="flex flex-row justify-between items-center">   
                        <BsFiletypeCsv  className="h-10" size={25}/>
                            <h1 className="text-xl font-bold">No file found</h1>
                            <button onClick={() => setFileName("")}>
                            </button>
                    </div>
                    </>
                }
            </div>
            <div>
<Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px]">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">INV001</TableCell>
      <TableCell>Paid</TableCell>
      <TableCell>Credit Card</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>
            </div>

            <div className="flex flex-row justify-between">
                <Button className={"cursor-pointer"}>Cancel</Button>
                <Button className={"cursor-pointer bg-orange-300 hover:bg-orange-300"}>Upload File</Button>
            </div>

        </div>
    </div>
        </>
    )
}

export default Popup;
