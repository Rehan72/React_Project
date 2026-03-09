import { Loader as GoogleMapsLoader } from "@googlemaps/js-api-loader";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Dialog, DialogContent, DialogTitle } from "../../components/ui/dialog";
import { getLiveLocation } from "../../context/geoUtils";
import { useLocationData } from "../../hooks/useLocationData";
import { UserAddressSchema } from "../../schema/UserAddressSchema";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import FloatingLabelInput from "./InputField";
import LocationSearch from "./LocationSearch";
import { SelectField } from "./SelectField";

function AddNewDeliveryAddress({
  onLocationChange,
  showDialog,
  setShowDialog,
  initialAddress,
  onlyForAddNewDeliveryAddress
}) {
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
console.log(onlyForAddNewDeliveryAddress,"onlyForAddNewDeliveryAddress");

  const [location, setLocation] = useState({ lat: null, lon: null });
  const [googleApi, setGoogleApi] = useState(null);
  const [errors, setErrors] = useState({});
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");
  const [roomNo, setRoomNo] = useState("");
  const [flatNo, setFlatNo] = useState("");
  const [buildingName, setBuildingName] = useState("");
  const [areaName, setAreaName] = useState("");
  const [streetName, setStreetName] = useState("");
  const [landmark, setLandmark] = useState("");

  // Fetch live location
  useEffect(() => {
    getLiveLocation()
      .then((loc) => setLocation(loc))
      .catch((error) => console.error("error", error));
  }, []);

  // Google Maps API setup
  useEffect(() => {
    if (showDialog && googleApi) {
      const mapElement = document.getElementById("google-map");
      if (!mapElement) return;

      const map = new googleApi.maps.Map(mapElement, {
        center: location,
        zoom: 15,
      });

      const marker = new google.maps.Marker({
        position: location,
        map: map,
        draggable: true,
      });

      const handleDragEnd = (event) => {
        const newLocation = {
          lat: event.latLng.lat(),
          lng: event.latLng.lng(),
        };
        setLocation(newLocation);
      };

      marker.addListener("dragend", handleDragEnd);

      return () => {
        google.maps.event.clearListeners(marker, "dragend");
      };
    }
  }, [showDialog, googleApi, location]);

  // Loading Google Maps API
  useEffect(() => {
    if (showDialog && !googleApi) {
      const loader = new GoogleMapsLoader({
        apiKey: "YOUR_GOOGLE_MAPS_API_KEY",
        version: "weekly",
      });

      loader
        .load()
        .then((google) => {
          setGoogleApi(google);
        })
        .catch((error) => console.error("Error loading map:", error));
    }
  }, [showDialog, googleApi]);

  // Field validation
  const validateField = (field, value) => {
    try {
      UserAddressSchema.shape[field].parse(value);
      setErrors((prev) => ({ ...prev, [field]: "" }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors((prev) => ({ ...prev, [field]: error.errors[0].message }));
      }
    }
  };

  // Populate fields when editing
  console.log(initialAddress,"initialAddress Address");
  
  useEffect(() => {
   if(onlyForAddNewDeliveryAddress){
      if (initialAddress) {
         setAddressLine1(initialAddress.addressLine1 || "");
         setAddressLine2(initialAddress.addressLine2 || "");
         setPostalCode(initialAddress.postalCode || "");
         setSelectedCountry(parseFloat(initialAddress.countryId) || "");
         setSelectedState(parseFloat(initialAddress.stateId) || "");
         setCity(initialAddress.city || "");
         setRoomNo(initialAddress.roomNo || "");
         setFlatNo(initialAddress.flatNo || "");
         setBuildingName(initialAddress.buildingName || "");
         setAreaName(initialAddress.areaName || "");
         setStreetName(initialAddress.streetName || "");
         setLandmark(initialAddress.landmark || "");
         setLocation(initialAddress.location || { lat: null, lon: null });
       }
   }else{
      setAddressLine1("");
    setAddressLine2("");
    setPostalCode("");
    setSelectedCountry("");
    setSelectedState("");
    setCity("");
    setRoomNo("");
    setFlatNo("");
    setBuildingName("");
    setAreaName("");
    setStreetName("");
    setLandmark("");
    setLocation({ lat: null, lon: null });
   }
    
  }, [initialAddress]);

  // Handle form submission
  const handleSubmit = (event) => {
    // event.preventDefault();
    const formData = {
      addressLine1,
      addressLine2,
      postalCode,
      countryId: parseFloat(selectedCountry),
      stateId: parseFloat(selectedState),
      city,
      roomNo,
      flatNo,
      buildingName,
      areaName,
      streetName,
      landmark,
    };
    console.log(formData, "FormData");

    try {
      UserAddressSchema.parse(formData); // Validate all form data

      onLocationChange({
        location,
        addressLine1,
        addressLine2,
        postalCode,
        country: selectedCountry,
        state: selectedState,
        city,
        roomNo,
        flatNo,
        buildingName,
        areaName,
        streetName,
        landmark,
      });

      setShowDialog(false);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors = {};
        error.errors.forEach((err) => {
          fieldErrors[err.path[0]] = err.message;
        });
        setErrors(fieldErrors); // Update the errors state
      }
    }
  };

//   useEffect(() => {
//    setFormData((prev) => ({
//      ...prev,
//      permanentAddress: {
//        ...prev.permanentAddress,
//        country: selectedCountry,
//        state: selectedState,
//      },
//    }));
//  }, [selectedCountry, selectedState]);

  return (
    <Dialog open={showDialog} onOpenChange={setShowDialog}>
      <DialogContent
        className="max-w-4xl w-full h-auto bg-[#ffffff] dark:bg-gray-600 scrollable-container"
        onInteractOutside={(event) => {
          // Prevent closing when clicking the overlay
          event.preventDefault();
        }}
      >
        <DialogTitle>ADD NEW DELIVERY ADDRESS</DialogTitle>
        <div className="border-t border-black my-1"></div>
        <LocationSearch
          onPlaceSelected={(newLocation) => setLocation(newLocation)}
        />
        <Card className="w-full shadow-md rounded-lg border mt-4">
          <div id="google-map" className="w-full h-96"></div>
        </Card>

        <form
          className="grid grid-cols-3 gap-4 w-full mt-2"
          onSubmit={handleSubmit}
          noValidate
        >
          {/* Address Line 1 */}
          <div className="relative col-span-3 mt-2">
            <FloatingLabelInput
              id="addressLine1"
              name="addressLine1"
              type="text"
              label="Address Line 1"
              value={addressLine1}
              onChange={(e) => {
                setAddressLine1(e.target.value);
                validateField("addressLine1", e.target.value);
              }}
              required
            />
            {errors.addressLine1 && (
              <p className="text-red-500 text-sm">{errors.addressLine1}</p>
            )}
          </div>

          {/* Address Line 2 */}
          <div className="relative col-span-3 mt-2">
            <FloatingLabelInput
              id="addressLine2"
              name="addressLine2"
              type="text"
              label="Address Line 2"
              value={addressLine2}
              onChange={(e) => {
                setAddressLine2(e.target.value);
                validateField("addressLine2", e.target.value);
              }}
             
            />
            {errors.addressLine2 && (
              <p className="text-red-500 text-sm">{errors.addressLine2}</p>
            )}
          </div>
          {/* Country Field */}
          <div className="relative col-span-1 mt-2">
            <SelectField
              id={"country"}
              name="permanentAddress.country"
              label="Select Country"
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                validateField("country", e.target.value);
              }}
              options={countries}
              disabled={false}
              required
            />
            {errors.country && (
              <p className="text-red-500 text-sm">{errors.country}</p>
            )}
          </div>
          {/* State Field */}
          <div className="relative col-span-1 mt-2">
            <SelectField
              id="state"
              name="state"
              label="Select State"
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                validateField("state", e.target.value);
              }}
              options={states}
              disabled={false}
              required
            />
            {errors.state && (
              <p className="text-red-500 text-sm">{errors.state}</p>
            )}
          </div>

          {/* City Field */}
          <div className="relative col-span-1 mt-2">
            <FloatingLabelInput
              id="city"
              name="city"
              type="text"
              label="City"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                validateField("city", e.target.value);
              }}
              required
            />
            {errors.city && (
              <p className="text-red-500 text-sm">{errors.city}</p>
            )}
          </div>
          <div className="relative col-span-1">
            <FloatingLabelInput
              id="postalCode"
              name="postalCode"
              type="text"
              label="Postal Code"
              value={postalCode}
              onChange={(e) => {
                setPostalCode(e.target.value);
                validateField("postalCode", e.target.value);
              }}
              required
            />
            {errors.postalCode && (
              <p className="text-red-500 text-sm">{errors.postalCode}</p>
            )}
          </div>

          {/* New fields */}
          <div className="relative col-span-1">
            <FloatingLabelInput
              id="roomNo"
              name="roomNo"
              type="text"
              label="Room No"
              value={roomNo}
              onChange={(e) => {
                setRoomNo(e.target.value);
                validateField("roomNo", e.target.value);
              }}
              required
            />
            {errors.roomNo && (
              <p className="text-red-500 text-sm">{errors.roomNo}</p>
            )}
          </div>
          <div className="relative col-span-1">
            <FloatingLabelInput
              id="flatNo"
              name="flatNo"
              type="text"
              label="Flat No"
              value={flatNo}
              onChange={(e) => {
                setFlatNo(e.target.value);
                validateField("flatNo", e.target.value);
              }}
              required
            />
            {errors.flatNo && (
              <p className="text-red-500 text-sm">{errors.flatNo}</p>
            )}
          </div>
          <div className="relative col-span-1 mt-2">
            <FloatingLabelInput
              id="buildingName"
              name="buildingName"
              type="text"
              label="Building Name"
              value={buildingName}
              onChange={(e) => {
                setBuildingName(e.target.value);
                validateField("buildingName", e.target.value);
              }}
              required
            />
            {errors.buildingName && (
              <p className="text-red-500 text-sm">{errors.buildingName}</p>
            )}
          </div>
          <div className="relative col-span-1">
            <FloatingLabelInput
              id="areaName"
              name="areaName"
              type="text"
              label="Area Name"
              value={areaName}
              onChange={(e) => {
                setAreaName(e.target.value);
                validateField("areaName", e.target.value);
              }}
              required
            />
            {errors.areaName && (
              <p className="text-red-500 text-sm">{errors.areaName}</p>
            )}
          </div>
          <div className="relative col-span-1">
            <FloatingLabelInput
              id="streetName"
              name="streetName"
              type="text"
              label="Street Name"
              value={streetName}
              onChange={(e) => {
                setStreetName(e.target.value);
                validateField("streetName", e.target.value);
              }}
              required
            />
            {errors.streetName && (
              <p className="text-red-500 text-sm">{errors.streetName}</p>
            )}
          </div>
          <div className="relative col-span-1">
            <FloatingLabelInput
              id="landmark"
              name="landmark"
              type="text"
              label="Landmark"
              value={landmark}
              onChange={(e) => {
                setLandmark(e.target.value);
                validateField("landmark", e.target.value);
              }}
              required
            />
            {errors.landmark && (
              <p className="text-red-500 text-sm">{errors.landmark}</p>
            )}
          </div>
        </form>

        <div className="border-t border-black my-1"></div>
        <div className="flex justify-end mt-6">
          <Button
            variant={"outline"}
            className="btn btn-outline"
            onClick={() => setShowDialog(false)}
          >
            Cancel
          </Button>
          <Button type="submit" className="btn ml-4 bg-[#0E4653] dark:bg-white" onClick={handleSubmit}>
            ADD
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

AddNewDeliveryAddress.propTypes = {
  onLocationChange: PropTypes.func.isRequired,
  showDialog: PropTypes.bool.isRequired,
  setShowDialog: PropTypes.func.isRequired,
  initialAddress: PropTypes.any,
};

export default AddNewDeliveryAddress;
