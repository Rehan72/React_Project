import { CheckCircle } from "lucide-react";
import showToast from "../../lib/toast";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";

function ConfirmPopUp({ acknowledgeDialogOpen, setAcknowledgeDialogOpen,setFormData }) {

  const confirmAcknowledge = () => {
    setAcknowledgeDialogOpen(false); // Close the dialog after confirming
    // Example: Update form state or show a success toast
    setFormData((prevData) => ({
      ...prevData,
      acknowledge: true,
    }));
    showToast({ type: "success", message: "Acknowledged Confirmed!" });
  };

  const cancelAcknowledge = () => {
    setAcknowledgeDialogOpen(false); // Close the dialog without confirming
  };

  return (
    <Dialog open={acknowledgeDialogOpen} onOpenChange={setAcknowledgeDialogOpen}>
      <DialogContent  onInteractOutside={(event) => {
          event.preventDefault();
        }} >
  <DialogHeader>
    <DialogTitle className="flex items-center gap-2 text-lg font-bold">
      <CheckCircle className="text-green-500" /> Confirm and Acknowledge Your Information
    </DialogTitle>
    <DialogDescription className="text-gray-700 mt-2">
      To proceed, please confirm that the following details are accurate:
      <ul className="list-disc list-inside mt-2">
        <li>All personal information provided is accurate and up-to-date.</li>
        <li>Your address details (permanent and delivery) are correct.</li>
        <li>Any changes have been reviewed before submission to avoid delays.</li>
      </ul>
    </DialogDescription>
  </DialogHeader>
  
  <DialogFooter>
    <Button onClick={cancelAcknowledge} variant="outline" className="text-gray-700 hover:text-gray-900">
      Cancel
    </Button>
    <Button onClick={confirmAcknowledge} variant="default" className="px-8 h-10 bg-[#0E4653] dark:bg-white hover:bg-primary-dark">
      Confirm
    </Button>
  </DialogFooter>
</DialogContent>
    </Dialog>
  );
}

export default ConfirmPopUp;
