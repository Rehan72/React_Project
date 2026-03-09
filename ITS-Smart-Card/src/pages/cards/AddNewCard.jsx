import CardForm from "../../components/commonComponents/CardForm";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../../components/ui/breadcrumb";
import showToast from "../../lib/toast";
import { applyNewCar } from "../../services/ProfileCardServie";

// AddNewCard component for displaying the add new card form
function AddNewCard() {
   const handleSubmit = async (formData) => {
      
  
      try {
        // Example POST request to your API endpoint
      //   const response = await axios.post("https://your-api-endpoint.com/cards", formData);
        const response = await (applyNewCar,formData);
  
        if (response.status === 200) {
          // Handle successful form submission
          showToast({type:'success', message:"Apply Card Successfully!"});
          //console.log("Form Data Submitted:", response.data);
          // You can reset the form or show a success message
        }
      } catch (err) {
      //   setError("Failed to submit data. Please try again.");
        console.error("Error submitting form:", err);
      } finally {
      //   setLoading(false);
      }
    };
  return (
    <>
      {/* Breadcrumb navigation */}
      <Breadcrumb>
        <BreadcrumbList>
          {/* Breadcrumb item for linking back to the ID CARD page */}
          <BreadcrumbItem>
            <BreadcrumbLink
              href="/its-smart/user-cards"
              className="uppercase font-bold text-gray-900"
            >
              ID CARD
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {/* Breadcrumb item indicating the current page (ADD NEW CARD) */}
          <BreadcrumbItem>
            <BreadcrumbPage className="uppercase font-bold text-gray-900">
              APPLY NEW CARD
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

     
      <CardForm onSubmit={handleSubmit} />
    </>
  );
}

export default AddNewCard