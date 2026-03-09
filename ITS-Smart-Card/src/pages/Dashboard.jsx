import { Edit, Eye, MoreHorizontal, ToggleLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import ProfileCards from "../components/commonComponents/ProfileCard";
import DataTable from "../components/commonComponents/table/DataTable";
import { Button } from "../components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { updateUserData } from "../context/userSlice";
import { getMumeenById } from "../services/ProfileCardServie";
import LocalStorageService from "../services/shared/LocalStorageService";
import TopWidgetCard from "../skeleton/TopCardSkeleton";
import { flattenData } from "../utils/Helpper";

function Dashboard() {
  const [searchValue, setSearchValue] = useState("");
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10); // Example page size
  const [totalPages, setTotalPages] = useState(2);
  const [totalRecords, setTotalRecords] = useState(0);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [userData, setUserData] = useState([]);
  const dispatch = useDispatch();
 

  useEffect(() => {
    const fetchMumeenData = async () => {
      try {
        setIsLoading(true);
        const hofId = 11111111; // Replace with your actual `hofId` value
        const fetchedData = await getMumeenById(hofId);
        const flattenUserData= flattenData(fetchedData?.mumeens,'child')
        console.log(fetchedData,"fetchedData");
        console.log(flattenUserData,"flattenUserData");
       
        
        setData(flattenUserData[0] || []);
        dispatch(updateUserData(fetchedData));
        LocalStorageService.set('userData', JSON.stringify(flattenUserData[0]?.mumeens));

        if (fetchedData.mumeens && Array.isArray(fetchedData.mumeens)) {
          setUserData(flattenUserData[0].mumeens); // Set the mumeens array
        } else {
          setError("Invalid data format.");
        }
      } catch (err) {
        setError(err);
        console.error("Error fetching data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMumeenData();
  }, []);

  if (error) {
    return (
      <div className="p-4 bg-red-100 text-red-700 border border-red-400 rounded-md shadow-sm">
        <p className="font-semibold">Error:</p>
        <p>{error.message}</p>
      </div>
    );
  }

  const handleSearch = (value) => {
    setSearchValue(value);
    setPageIndex(0);
  };

  const handlePageChange = (newPageIndex) => {
    setPageIndex(newPageIndex);
    console.log(newPageIndex, "newPageSize in user");
  };

  const handlePageSizeChange = (newPageSize) => {
    setPageSize(newPageSize);
    console.log(newPageSize, "newPageSize in user");
  };

  const columns = [
    { header: "ITSID", accessorKey: "itsId" },
    { header: "FirstName", accessorKey: "firstName" },
    { header: "LastName", accessorKey: "lastName" },
    { header: "Jamaat Name", accessorKey: "jamaatName" },
    { header: "Phone Number", accessorKey: "mobileNo" },
    {
      header: "Role",
      accessorKey: "roles",
      cell: ({ row }) => {
        const roles = row.getValue("roles");
        return <span>{roles?.join(", ") || "No Roles"}</span>;
      },
    },
    { header: "Status", accessorKey: "status" },
    {
      id: "actions",
      header: "Action",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem>
              <Edit className="w-5 h-5 text-blue-500" />
              <span>Edit User</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Eye className="w-5 h-5 text-green-500" />
              <span>View User</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ToggleLeft className="w-5 h-5 text-yellow-500" />
              <span>Change Status</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <>

<div className="space-y-6">
      <h1 className="text-2xl font-semibold">ID Cards</h1>
      
      {/* Show loader while fetching data */}
      {isLoading ? <TopWidgetCard /> : <ProfileCards data={data}  />}
      
      {/* CardForm component for updating user details */}
      <DataTable
        columns={columns}
        data={userData}
        searchValue={searchValue}
        pageIndex={pageIndex}
        pageSize={pageSize}
        totalPages={totalPages}
        totalRecords={totalRecords}
        setPageSize={setPageSize}
        setTotalPages={setTotalPages}
        onSearch={handleSearch}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
     

      
    </>
  );
}

export default Dashboard;
