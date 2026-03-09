import { useState } from "react";
import { Input } from "../../components/ui/input";
import { Pagination } from "../../components/ui/pagination";
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow
} from "../../components/ui/table";

const DynamicTable = ({ data = [] }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Number of items per page

  // Filter data based on search query
  const filteredData = data?.filter((item) =>
    Object.values(item).some((value) =>
      String(value).toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  // Pagination logic
  const totalItems = filteredData?.length || 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData?.slice(indexOfFirstItem, indexOfLastItem);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to the first page when search changes
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  // Render
  return (
    <div className="bg-[#F5F3E7] p-4 rounded-md shadow-md">
      {/* Search Bar */}
      <div className="mb-4">
        <Input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-gray-200"
        />
      </div>

      {/* Data Table */}
      <Table>
        {/* <TableCaption>{`Showing ${currentItems?.length} of ${totalItems} items`}</TableCaption> */}
        <TableHeader>
          <TableRow>
            {/* Dynamically generate table headers */}
            {data[0] &&
              Object.keys(data[0]).map((key) => (
                <TableHead key={key}>{key}</TableHead>
              ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* Dynamically generate table rows */}
          {currentItems?.length > 0 ? (
            currentItems.map((item, rowIndex) => (
              <TableRow key={rowIndex}>
                {Object.values(item).map((value, colIndex) => (
                  <TableCell key={colIndex}>
                    {typeof value === "object"
                      ? JSON.stringify(value)
                      : String(value)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={Object.keys(data[0] || {}).length}>
                No results found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      
      {/* Pagination */}
<div className="flex justify-between items-center mt-6">
  {/* Showing Items Info */}
  <div className="text-gray-600 text-sm">
    {`Showing ${currentItems?.length} of ${totalItems} items`}
  </div>

  {/* Pagination Controls */}
  <div className="flex items-center space-x-2">
    <button
      onClick={handlePrevPage}
      disabled={currentPage === 1}
      className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      Previous
    </button>
    <Pagination
      currentPage={currentPage}
      onPageChange={handlePageChange}
      totalItems={totalItems}
      itemsPerPage={itemsPerPage}
      showNumbers={false}
    />
    <button
      onClick={handleNextPage}
      disabled={currentPage === totalPages}
      className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      Next
    </button>
  </div>
</div>
    </div>
  );
};

export default DynamicTable;
