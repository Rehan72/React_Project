import {
   flexRender,
   getCoreRowModel,
   getFilteredRowModel,
   getPaginationRowModel,
   getSortedRowModel,
   useReactTable,
} from "@tanstack/react-table";
import PropTypes from "prop-types";
import { useMemo, useState } from "react";
import Pagination from "../../commonComponents/table/Pagination";
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from "../../ui/table";
import Dropdown from "./ColumnsDropdown";
import Search from "./Search";
 
export default function DataTable({
   columns,
   data,
   onSearch,
   pageIndex,
   pageSize,
   totalPages,
   onPageChange,
   onPageSizeChange,
   setPageSize,
   totalRecords,
 }) {
   const [sorting, setSorting] = useState([]);
   const [columnFilters, setColumnFilters] = useState([]);
   const [columnVisibility, setColumnVisibility] = useState({});
   const [rowSelection, setRowSelection] = useState({});
   const [searchValue, setSearchValue] = useState("");

   const filteredData = useMemo(() => {
     return data.filter((item) => {
       return (
         item.firstName.toLowerCase().includes(searchValue.toLowerCase()) ||
         item.lastName.toLowerCase().includes(searchValue.toLowerCase()) ||
         item.itsId.toString().includes(searchValue) ||
         item.jamaatName.toLowerCase().includes(searchValue.toLowerCase())
       );
     });
   }, [data, searchValue]);

   const table = useReactTable({
     data: filteredData, // Use filtered data here
     columns,
     onSortingChange: setSorting,
     onColumnFiltersChange: setColumnFilters,
     getCoreRowModel: getCoreRowModel(),
     getPaginationRowModel: getPaginationRowModel(),
     getSortedRowModel: getSortedRowModel(),
     getFilteredRowModel: getFilteredRowModel(),
     onColumnVisibilityChange: setColumnVisibility,
     onRowSelectionChange: setRowSelection,
     state: {
       sorting,
       columnFilters,
       columnVisibility,
       rowSelection,
     },
   });

   const handleSearch = (value) => {
     setSearchValue(value);
     onSearch(value); // Pass the search value to the parent
   };

   const handlePageChange = (newPageIndex) => {
     onPageChange(newPageIndex); // Update the page index in parent
   };

   const handlePageSizeChange = (newPageSize) => {
     setPageSize(newPageSize); // Update the page size in parent
     onPageSizeChange(newPageSize); // Also notify the parent
   };

   return (
     <div className="w-full p-4">
       {/* Header Controls */}
       <div className="flex flex-col sm:flex-row sm:items-center justify-between py-4 space-y-4 sm:space-y-0">
         <Search table={table} onSearch={handleSearch} />
         <Dropdown table={table} />
       </div>

       {/* Table */}
       <div className="min-w-full table-auto sm:w-auto rounded-lg border bg-white dark:bg-gray-800 shadow overflow-x-auto">
         <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
           <TableHeader>
             {table.getHeaderGroups().map((headerGroup) => (
               <TableRow key={headerGroup.id} className="bg-[#0E4653] text-white dark:bg-gray-700">
                 {headerGroup.headers.map((header, index) => (
                   <TableHead
                     key={header.id}
                     className={`relative px-2 py-2 h-16 text-left text-sm font-medium text-gray-100 dark:text-gray-200`}
                   >
                     {header.isPlaceholder
                       ? null
                       : flexRender(header.column.columnDef.header, header.getContext())}
                     
                     {/* Sorting indicator */}
                     {header.column.getIsSorted() && (
                       <span
                         className={`ml-2 ${header.column.getIsSorted() === "asc" ? "text-blue-500" : "text-red-500"}`}
                       >
                         {header.column.getIsSorted() === "asc" ? "↑" : "↓"}
                       </span>
                     )}
                     
                     {/* Vertical line between columns */}
                     {index < headerGroup.headers.length - 1 && index > -1 && (
                       <span className="absolute top-1/2 right-0 transform -translate-x-1/2 -translate-y-1/2 text-gray-300 dark:text-gray-600"
                       style={{
                          height: "50%", // Adjust height for more line length
                          borderLeft: "2px solid", // Style for the line
                          position: "absolute",
                          right: 0,
                        }}
                       >
                         {/* | */}
                       </span>
                     )}
                   </TableHead>
                 ))}
               </TableRow>
             ))}
           </TableHeader>

           <TableBody>
             {table.getRowModel().rows?.length ? (
               table.getRowModel().rows.map((row) => (
                 <TableRow
                   key={row.id}
                   className="hover:bg-gray-50 even:bg-gray-100 dark:hover:bg-gray-600 dark:even:bg-gray-700 transition-colors duration-200"
                 >
                   {row.getVisibleCells().map((cell) => (
                     <TableCell
                       key={cell.id}
                       className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300"
                     >
                       {flexRender(cell.column.columnDef.cell, cell.getContext())}
                     </TableCell>
                   ))}
                 </TableRow>
               ))
             ) : (
               <TableRow>
                 <TableCell
                   colSpan={columns.length}
                   className="px-4 py-4 text-center text-sm text-gray-500 dark:text-gray-400"
                 >
                   No results found.
                 </TableCell>
               </TableRow>
             )}
           </TableBody>
         </Table>
       </div>

       {/* Pagination */}
       <div className="flex justify-between items-center w-full mt-4">
         <div className="flex-shrink-0">
           <span className="text-sm text-gray-900 dark:text-gray-300">
             {`Showing ${table.getState().pagination.pageIndex + 1} of ${table.getPageCount()} pages`}
           </span>
         </div>
         <div className="flex-shrink-0">
           <Pagination
             pageIndex={pageIndex}
             totalRecords={filteredData.length} // Use filtered data length
             pageSize={pageSize}
             onPageChange={handlePageChange}
             onPageSizeChange={handlePageSizeChange}
           />
         </div>
       </div>
     </div>
   );
 }

 // Add PropTypes validation
 DataTable.propTypes = {
   columns: PropTypes.array.isRequired,
   data: PropTypes.array.isRequired,
   onSearch: PropTypes.func.isRequired,
   pageIndex: PropTypes.number.isRequired,
   pageSize: PropTypes.number.isRequired,
   totalPages: PropTypes.number.isRequired,
   onPageChange: PropTypes.func.isRequired,
   onPageSizeChange: PropTypes.func.isRequired,
   setPageSize: PropTypes.func.isRequired,
   totalRecords: PropTypes.number.isRequired,
 };
