import { useEffect, useState } from 'react';
import CardForm from '../../components/commonComponents/CardForm';
import LoaderPage from '../../components/commonComponents/Loader';
import ProfileCards from '../../components/commonComponents/ProfileCard';
import { getMumeenById, updatedAddress } from '../../services/ProfileCardServie';
import TopWidgetCard from '../../skeleton/TopCardSkeleton';
import { flattenData, mapFormDataToApiBody } from '../../utils/Helpper';

function UsersCard() {
  const [data, setData] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);  // For form submission loading state
  const [isPending, setIsPending] = useState(false);  // For data fetching loading state
  const [apiResponse, setApiResponse] = useState(null);  // For form submission response (success/error)
  const [error, setError] = useState(null);  // For error handling
  const [currentStep, setCurrentStep] = useState(0);
  // Fetch user data on component mount
  useEffect(() => {
    const fetchMumeenData = async () => {
      try {
        setIsPending(true);
        const hofId = 11111111; // Replace with actual ITS ID
        const fetchedData = await getMumeenById(hofId);
        const flattenUserData= flattenData(fetchedData?.mumeens,'child')
        console.log(fetchedData,"fetchedData");
        console.log(flattenUserData,"flattenUserData");
        setData(flattenUserData[0] || []);  // Ensure data is always an array
      } catch (err) {
        setError(err);
        console.error("Error fetching data:", err);
      } finally {
        setIsPending(false);
      }
    };

    fetchMumeenData();
  }, []);

  // Handle card selection
  const handleCardClick = (itsId) => {
    console.log(itsId, "______");
    
    const selectedProfile = data?.mumeens?.find((profile) => profile?.itsId === itsId);
    setSelectedUser(selectedProfile || null); // Update selected user
  };
console.log(selectedUser,"selectedUser");

  // Handle form submission
  const handleSubmit = async (formData) => {
    console.log(formData, "formData");

    setIsLoading(true);
    setApiResponse(null);
    
    try {
      setCurrentStep(0);
      setCurrentStep(1);
      const response = await updatedAddress(
        selectedUser?.itsId,
        mapFormDataToApiBody(formData)
      );
      // Handle success or error based on the API response
      if (response?.status_code === 200) {
        setApiResponse("success"); // API call succeeded
        setCurrentStep(2);
      } else {
        setApiResponse("error"); // API call failed
      }
    } catch (error) {
      setApiResponse("error"); // Set error on catch
      setCurrentStep(0);
      console.error("Error submitting form:", error);
    } finally {
      // Ensure loader stops after a consistent delay
      setTimeout(() => {
        setIsLoading(false); // Stop loader after 7 seconds max
      }, 5000);
    }
  };

  if (error) {
    return (
      <div className="p-4 bg-red-100 text-red-700 border border-red-400 rounded-md shadow-sm">
        <p className="font-semibold">Error:</p>
        <p>{error.message}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">ID Cards</h1>
      
      {/* Show loader while fetching data */}
      {isPending ? <TopWidgetCard /> : <ProfileCards data={data} onCardClick={handleCardClick} selectedUser={selectedUser} />}
      
      {/* CardForm component for updating user details */}
      <CardForm data={selectedUser} currentStep={currentStep} onSubmit={handleSubmit} button={'button'} isEditable={true} />
      
      {/* Show loader for form submission */}
      <LoaderPage loading={isLoading} apiResponse={apiResponse} />
    </div>
  );
}

export default UsersCard;
