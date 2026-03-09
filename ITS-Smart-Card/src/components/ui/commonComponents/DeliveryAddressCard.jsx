import { Edit, Trash } from "lucide-react"; // Example icons
import PropTypes from "prop-types";
import { useEffect } from "react";
import { useLocationData } from "../../hooks/useLocationData";
import FloatingLabelInput from "./InputField"; // Replace with your actual component
import { SelectField } from "./SelectField"; // Replace with your actual component

const DeliveryAddressCard = ({ address, onEdit, onDelete }) => {

console.log(address,"Delivery Address data");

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

 useEffect(() => {
   if (address?.countryId) {
     setSelectedCountry(parseFloat(address.countryId));
   }
   if (address?.stateId) {
     setSelectedState(parseFloat(address.stateId));
   }
 }, [address,setSelectedCountry, setSelectedState]);

    

  return (
    <div className="flex-1 grid grid-cols-1 gap-x-6 gap-y-4">
      <div className="flex flex-col w-full">
        {/* Title Section with Icons */}
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold mb-4 mt-6 text-gray-800">
            Delivery Address
          </h3>
          <div className="flex gap-4">
            <Edit
              size={20}
              className="h-6 w-6 cursor-pointer text-gray-800 hover:text-gray-700"
              onClick={onEdit}
            />
            <Trash
              size={20}
              className=" h-6 w-6 cursor-pointer text-gray-800 hover:text-gray-700"
              onClick={onDelete}
            />
          </div>
        </div>

        {/* Address Information */}
        <div>
          
          <div className="space-y-4">
            <FloatingLabelInput
              id={`addressLine1-${address}`}
              name="addressLine1"
              type="text"
              label="Address Line 1"
              value={address.addressLine1}
              required
            />
            <FloatingLabelInput
              id={`addressLine2-${address}`}
              name="addressLine2"
              type="text"
              label="Address Line 2"
              value={address.addressLine2}
              required
            />
            <div className="grid grid-cols-3 gap-6">
            {/* Country Field */}
            <div className="relative col-span-1 mt-2">
            <SelectField
            id={`country-${address}`}
              name="country"
              label="Select Country"
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                //validateField("city", e.target.value);
              }}
              disabled={selectedCountry}
              options={countries}
              required
            />
            {/* {errors.city && (
              <p className="text-red-500 text-sm">{errors.city}</p>
            )} */}
          </div>
              {/* State Field */}
          <div className="relative col-span-1 mt-2">
            <SelectField
              id={`state-${address}`}
              name="state"
              label="Select State"
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                //validateField("state", e.target.value);
              }}
              options={states}
              disabled={selectedState}
              required
            />
            {/* {errors.state && (
              <p className="text-red-500 text-sm">{errors.state}</p>
            )} */}
          </div>
          {/* City Field */}
          <div className="relative col-span-1 mt-2">
          <FloatingLabelInput
                id={`city-${address}`}
                name="city"
                type="text"
                label="City"
                value={address.city}
                required
              />
            {/* {errors.city && (
              <p className="text-red-500 text-sm">{errors.city}</p>
            )} */}
          </div>
              <FloatingLabelInput
                id={`postalCode-${address}`}
                name="postalCode"
                type="text"
                label="Postal Code"
                value={address.postalCode}
                required
              />
              <FloatingLabelInput
                id={`roomNo-${address}`}
                name="roomNo"
                type="text"
                label="Room No."
                value={address.roomNo}
                required
              />
              <FloatingLabelInput
                id={`flatNo-${address}`}
                name="flatNo"
                type="text"
                label="Flat No."
                value={address.flatNo}
                required
              />
              <FloatingLabelInput
                id={`buildingName-${address}`}
                name="buildingName"
                type="text"
                label="Building Name."
                value={address.buildingName}
                required
              />
              <FloatingLabelInput
                id={`areaName-${address}`}
                name="areaName"
                type="text"
                label="Area Name."
                value={address.areaName}
                required
              />
              <FloatingLabelInput
                id={`streetName-${address}`}
                name="streetName"
                type="text"
                label="Street Name."
                value={address.streetName}
                required
              />
              
            </div>
            <FloatingLabelInput
                id={`landmark-${address}`}
                name="landmark"
                type="text"
                label="Landmark."
                value={address.landmark}
                required
              />
          </div>
        </div>
      </div>
    </div>
  );
};

DeliveryAddressCard.propTypes = {
  address: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};




 export default DeliveryAddressCard;
