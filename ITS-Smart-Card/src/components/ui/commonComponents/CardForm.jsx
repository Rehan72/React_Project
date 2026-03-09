import { CheckCircleIcon, LoaderCircle, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../ui/card";

import { Link } from "react-router-dom";
import { useLocationData } from "../../hooks/useLocationData";
import showToast from "../../lib/toast";
import { Checkbox } from "../ui/checkbox";
import AddNewDeliveryAddress from "./AddNewDeliveryAddress";
import ConfirmPopUp from "./ConfirmPopUp";
import DeliveryAddressCard from "./DeliveryAddressCard";
import ImageUploader from "./ImageUploader";
import FloatingLabelInput from "./InputField";
import { SelectField } from "./SelectField";

export default function CardForm({ button,data,onSubmit,selectedUser,isEditable }) {
   
   console.log(data,"Card Form Data");
   
  const [image, setImage] = useState(null);
  const [selectedValue, setSelectedValue] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [deliveryAddresses, setDeliveryAddresses] = useState([]);
  const [currentAddress, setCurrentAddress] = useState(null); // Stores the address being edited
  const [editIndex, setEditIndex] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showUploadImage, setShowUploadImage] = useState(false);
 const [uploadImage, setUploadedImage] = useState(null);
 const [acknowledgeDialogOpen, setAcknowledgeDialogOpen] = useState(false);
 const [isEdit,setIsEdit]=useState(false)
  const {
   countries,
   states,
   selectedCountry,
   selectedState,
   setSelectedCountry,
   setSelectedState,
   loadingCountries,
   loadingStates,
 } = useLocationData();
//console.log(selectedCountry,"selectedCountry");

  const [formData, setFormData] = useState({
    userDetails: {
      firstName: "",
      lastName: "",
      itsId: "",
     // email: "",
      jamiatName: "",
      jamaatName: "",
      age: "",
      mobileNo: "",
      photograph: null,
    },
    permanentAddress: {
      addressLine1: "",
      addressLine2: "",
      country:"",
      state: "",
      city: "",
      postalCode: "",
    },
    sameAddress: false,
    handDelivery: false,
    acknowledge: false,
    deliveryAddresses: [],
  });
//console.log(data,"API response");

  useEffect(() => {
   if (data && data) {
     setFormData((prevData) => ({
       ...prevData,
       userDetails: {
         ...prevData.userDetails,
         ...data,
       },
       permanentAddress: {
         ...prevData.permanentAddress,
         ...data?.permanentAddress,
       },
       deliveryAddresses: data?.deliveryAddress || [],
     }));
   }
   setSelectedCountry(data?.permanentAddress?.countryId)
   setIsEdit(false)
 }, [data]);


//console.log(formData,"FromData");

  const handleChange = (event) => {
   const { name, value, type, checked } = event.target || {};
 
   if (name === "sameAddress" || name === "handDelivery" ) {
     // If a checkbox is clicked, ensure only one checkbox is selected at a time
    setFormData((prevData) => {
      const updatedData = {
        ...prevData,
        [name]: checked,
      };

      // If 'sameAddress' is selected, unselect 'handDelivery' and 'acknowledge'
      if (name === "sameAddress" && checked) {
        updatedData.handDelivery = false;
       // updatedData.acknowledge = false;
      }

      // If 'handDelivery' is selected, unselect 'sameAddress' and 'acknowledge'
      if (name === "handDelivery" && checked) {
        updatedData.sameAddress = false;
       // updatedData.acknowledge = false;
      }

      

      return updatedData;
    });
   } else if (name?.includes(".")) {
     // Handle nested fields (e.g., userDetails.firstname or permanentAddress.addressLine1)
     const [group, field] = name.split(".");
     setFormData((prevData) => ({
       ...prevData,
       [group]: {
         ...prevData[group],
         [field]: value || "",
       },
     }));
   } else {
     // Handle top-level fields
     setFormData((prevData) => ({
       ...prevData,
       [name]: value,
     }));
   }
 };

  useEffect(() => {
   if (formData.deliveryAddresses.length > 0) {
     setFormData((prevData) => ({
       ...prevData,
       sameAddress: false,
       handDelivery: false,
     }));
   }
 }, [formData.deliveryAddresses]);

  

  const handleUploadImage = () => {
   setShowUploadImage(true);
 }

 const handleImageUpload = (image) => {
   setUploadedImage(image); // Update the parent state with the uploaded image
   setFormData((prevData) => ({
      ...prevData,
      userDetails: {
        ...prevData.userDetails,
        photograph: image, // Store the image inside userDetails
      },
    }));
 }
 useEffect(() => {
   if (formData.image && !uploadImage) {
     setUploadedImage( formData.image); // Restore image from formData
   }
 }, [formData.image]);

  const handleDeliveryAddress = () => {
   
   if(formData?.deliveryAddresses?.length > 0){
      showToast({type:'info', message:'Delivery address already added!'})
      return
   }
    setIsPending(false);
    //setSelectNewAddress(true);
    setIsDialogOpen(true);
  };

  // Handle Edit Icon Click
  const handleEditAddress = (index) => {
   setCurrentAddress(formData?.deliveryAddresses[index]);
   console.log(selectedUser,"Card Form with selectedUser");
   setIsEdit(true)
   setEditIndex(index);
   setIsDialogOpen(true); // Open the dialog for editing
  };

  // Handle Delete Icon Click
  const handleDeleteAddress = (index) => {
   
   //  const updatedAddresses = [...deliveryAddresses];
   //  updatedAddresses.splice(index, 1);
   //  console.log(updatedAddresses,"updatedAddresses");
   setFormData((prevData) => ({
      ...prevData,
      deliveryAddresses: [],
    }));
    setDeliveryAddresses([]);
  };

  // Save Address (for both Add and Edit)
  const handleLocationChange = (newAddress) => {
   debugger
    const updatedAddresses = [...formData.deliveryAddresses];

    if (newAddress) {
    
      // Add new address
      updatedAddresses.push(newAddress);
    }
    setFormData((prevData) => ({
      ...prevData,
      deliveryAddresses: updatedAddresses,
    }));

    setDeliveryAddresses(updatedAddresses);
    setCurrentAddress(null);
    setEditIndex(null);
    setIsEdit(false)
  };
  
console.log(formData,"Formdata");

  const handleSubmit = (event) => {
   event.preventDefault();
 
 
   // Step 1: Check for acknowledgment
   if (!formData.acknowledge) {
     showToast({type:'error', message:"Please acknowledge the terms and conditions before proceeding!"});
     
     return;
   }
 
   // Step 2: Validate delivery method (address, hand delivery, or same address)
   if (!formData?.deliveryAddresses.length>0 && !formData?.handDelivery && !formData?.sameAddress) {
      debugger
     showToast({type:'error', message:"You need to provide a card delivery address to continue. Please enter the delivery address!"});
     
     return;
   }
 
   // Step 3: Handle specific delivery methods
   if (formData?.sameAddress) {
      showToast({type:'success', message:'Your card will be delivered to your permanent address as per your selection. Thank you for confirming!'})
    // showToast('success', "Card will be delivered to your permanent address!");
   } else if (formData?.handDelivery) {
     showToast({type:'success', message:"Your card will be hand-delivered from the ITS Office. We'll notify you once it's on the way!"});
   } 
 
   // Step 4: Submit or log the form data
  // console.log("Form Data Submitted:", formData);
   // Add your form submission logic here (e.g., API call)
    if(onSubmit){
      onSubmit(formData)
    }
 };

  console.log(formData?.deliveryAddresses,"Delivery Address");
  
  const handleCancel=()=>{
   
  }

  const handleAcknowledge=()=>{

   setAcknowledgeDialogOpen(true)
  }
  

  
  console.log(formData.deliveryAddresses.length > 0);
  
   
  return (
    <>
      {button && (
        <div className="flex justify-end">
          <Link to={"add-new-card"}>
            <Button className="mt-9 h-10 bg-[#0E4653] dark:bg-white">
              <Plus className="h-4 w-4" />
              Apply New Card
            </Button>
          </Link>
        </div>
      )}
      <Card className=" bg-[#ffffff] dark:bg-gray-600 rounded-lg p-6 mt-8 shadow-lg">
        <CardContent className="mt-4">
          <form className="space-y-8" onSubmit={handleSubmit} noValidate >
            {/* Card Details Section */}
            <div>
              <h2 className="text-xl font-semibold mb-6 text-gray-800">
                CARD DETAILS
              </h2>
              <div className="flex gap-8">
                {/* Image Upload Section */}
                <div className="flex flex-col">
                <div className="relative w-[200px] h-[240px] bg-gray-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                  {formData.userDetails.photograph ? (
                    <img
                       src={uploadImage?.preview }
                      alt="Profile"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    ''
                  )}
                  
                </div>
                <div className="flex flex-col justify-end mt-2"> {/* Push button to bottom */}
                  <Button type="button" disabled={isEditable} onClick={handleUploadImage}>Upload Image</Button>
                </div>
                </div>
                {/* Input Fields */}
                <div className="flex-1 grid grid-cols-2 gap-x-6 gap-y-4">
                  <div className="">
                    <FloatingLabelInput
                      id="firstName"
                      label="First Name"
                      type="text"
                      required
                      name={"userDetails.firstName"}
                      value={formData.userDetails.firstName}
                      onChange={handleChange}
                      disabled={isEditable}
                    />
                  </div>
                  <div className="">
                    <FloatingLabelInput
                      id="lastName"
                      label="Last Name"
                      type="text"
                      required
                      name="userDetails.lastName"
                      value={formData.userDetails.lastName}
                      onChange={handleChange}
                      disabled={isEditable}
                    />
                  </div>

                  <div>
                    <FloatingLabelInput
                      id="itsId"
                      name="userDetails.itsId"
                      type="text"
                      label="ITS ID"
                      value={formData.userDetails.itsId}
                      onChange={handleChange}
                      disabled={isEditable}
                      required
                    />
                  </div>
                  {/* <div>
                    <FloatingLabelInput id="email" label="Email" required />
                  </div> */}
                  <div>
                    <FloatingLabelInput
                      id="jamiatName"
                      name="userDetails.jamiatName"
                      label="Jamiat Name"
                      type="text"
                      value={formData.userDetails.jamiatName}
                      onChange={handleChange}
                      disabled={isEditable}
                      required
                    />
                  </div>
                  <div>
                    <FloatingLabelInput
                      id="jamaatName"
                      label="Jamaat Name"
                      name="userDetails.jamaatName"
                      type="text"
                      value={formData.userDetails.jamaatName}
                      onChange={handleChange}
                      disabled={isEditable}
                      required
                    />
                  </div>
                  <div>
                    <FloatingLabelInput
                      id="age"
                      name="userDetails.age"
                      type="number"
                      value={formData.userDetails.age}
                      onChange={handleChange}
                      disabled={isEditable}
                      label="Age"
                      required
                    />
                  </div>
                  <div>
                    <FloatingLabelInput
                      id="mobileNo"
                      name="userDetails.mobileNo"
                      type="text"
                      value={formData.userDetails.mobileNo}
                      onChange={handleChange}
                      disabled={isEditable}
                      label="Mobile No"
                      //required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Permanent Address Section */}
            <div>
              <h2 className="text-xl font-semibold mb-6 text-gray-800">
                PERMANENT ADDRESS
              </h2>
              <div className="space-y-4">
                <div>
                  <FloatingLabelInput
                    id="addressLine1"
                    name="permanentAddress.addressLine1"
                    value={formData.permanentAddress.addressLine1}
                    onChange={handleChange}
                    disabled={isEditable}
                    type="text"
                    label="Address Line 1"
                    required
                  />
                </div>
                <div>
                  <FloatingLabelInput
                    id="addressLine2"
                    name="permanentAddress.addressLine2"
                    value={formData.permanentAddress.addressLine2}
                    onChange={handleChange}
                    disabled={isEditable}
                    type="text"
                    label="Address Line 2"
                    required
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                <SelectField
                    id={"country"}
                    name="permanentAddress.country"
                    label="Select Country"
                    value={formData.permanentAddress.countryId}
                    onChange={(e) => {
                     handleChange(e);
                      setSelectedCountry(e.target.value);
                      
                     
                    }}
                    options={countries}
                    disabled={isEditable}
                    required
                  />
                  <SelectField
                    id={"state"}
                    name="permanentAddress.state"
                    label="Select State"
                    value={formData.permanentAddress.stateId}
                    onChange={(e) => {
                     handleChange(e);
                      setSelectedState(e.target.value);
                      
                    }}
                    options={states}
                    disabled={isEditable}
                    required
                  />
                  <div>
                    <FloatingLabelInput
                      id="city"
                      name="permanentAddress.city"
                      type="text"
                      value={formData.permanentAddress.city}
                      onChange={handleChange}
                      
                      disabled={isEditable}
                      label="City"
                      required
                    />
                  </div>
                  <div>
                    <FloatingLabelInput
                      id="postalCode"
                      name="permanentAddress.postalCode"
                      type="text"
                      value={formData.permanentAddress.postalCode}
                      onChange={handleChange}
                      
                      disabled={isEditable}
                      label="Postal Code"
                      required
                    />
                  </div>
                </div>
                {/* Render the list of Address Cards */}
                {formData?.deliveryAddresses?.length > 0 && (
  <div className="relative">
    {formData.deliveryAddresses.map((address, index) => (
      <DeliveryAddressCard
        key={address.id || index}
        address={address}
        onEdit={() => handleEditAddress(index)}
        onDelete={() => handleDeleteAddress(index)}
      />
    ))}
  </div>
)}
                {/* Checkbox for Permanent Address */}
                <div className="grid grid-cols-3 gap-6">
                  <div className="relative col-span-1 mt-4 flex items-center space-x-2">
                    <Checkbox
                      id="sameAddress"
                      name="sameAddress"
                      checked={formData.sameAddress}
                      onCheckedChange={(checked) => handleChange({ target: { name: "sameAddress", checked } })} // Pass the correct format to handleChange
                      disabled={formData.deliveryAddresses.length > 0}
                      className="w-5 h-5"
                    />
                    <label
                      htmlFor="sameAddress"
                      className="text-lg font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Same For Delivery
                    </label>
                  </div>
                  <div className="relative col-span-1 mt-4 flex items-center space-x-2">
                    <Checkbox
                      id="handDelivery"
                      name="handDelivery"
                      checked={formData.handDelivery}
                      onCheckedChange={(checked) => handleChange({ target: { name: "handDelivery", checked } })}
                      disabled={formData.deliveryAddresses.length > 0}
                      className="w-5 h-5"
                    />
                    <label
                      htmlFor="handDelivery"
                      className="text-lg font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Hand Delivery From ITS Office
                    </label>
                  </div>
                  <div className="relative col-span-1 mt-4 flex items-center space-x-2 ">
                    <div onClick={handleDeliveryAddress}>
                      <span className=" text-gray-900 cursor-pointer text-lg font-medium ">
                        Add New Address For Delivery
                      </span>
                    </div>
                  </div>
                  <div className="relative col-span-1 mt-4 flex items-center space-x-2">
                    {/* <Checkbox
                      id="acknowledge"
                      name="acknowledge"
                      checked={formData.acknowledge}
                      onCheckedChange={(checked) => handleChange({ target: { name: "acknowledge", checked } })}
                      className="w-5 h-5"
                    /> */}
                    {/* <label
                      htmlFor="acknowledge"
                      className="text-lg font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I Acknowledge
                    </label> */}
                    <Button type="button" 
                     // className="flex items-center space-x-2 px-2 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
                     className="px-8 h-12 bg-[#0E4653] dark:bg-white hover:bg-primary-dark"
                    onClick={handleAcknowledge}> <CheckCircleIcon className="h-6 w-6" />{" Acknowledge"}</Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-6 mt-6">
              <Button
                variant="outline"
                type="button"
                className="px-8 h-10 hover:bg-gray-100"
                onClick={handleCancel}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="px-8 h-10 bg-[#0E4653] dark:bg-white hover:bg-primary-dark"
              >
                {isPending ?? (
                  <LoaderCircle className="animate-spin" size={20} />
                )}
                Submit
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      {isDialogOpen ? (
        <AddNewDeliveryAddress
          onLocationChange={handleLocationChange}
          onlyForAddNewDeliveryAddress={isEdit}
          showDialog={isDialogOpen}
          setShowDialog={setIsDialogOpen}
          initialAddress={currentAddress}
        />
      ) : (
        ""
      )}
      {
      showUploadImage ? <ImageUploader
      onImageChange={handleImageUpload}
      showDialog={setShowUploadImage}
      setShowDialog={setShowUploadImage}
    />:''
    }
    {
      acknowledgeDialogOpen ? <ConfirmPopUp acknowledgeDialogOpen={acknowledgeDialogOpen} setFormData={setFormData}  setAcknowledgeDialogOpen={setAcknowledgeDialogOpen}/>:''
    }
    </>
  );
}
