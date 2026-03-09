import { motion } from "framer-motion";
import { CheckCircle, Loader2, XCircle } from "lucide-react";
import { useEffect, useState } from "react";

const LoaderPage = ({ loading, apiResponse }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let timers = [];

    if (loading) {
      setStep(1); // Step 1: Initializing
      timers.push(
        setTimeout(() => setStep(2), 2000) // Step 2: Processing
      );
    }

    if (apiResponse === "success") {
      timers.push(
        setTimeout(() => setStep(3), 4000) // Step 3: Success
      );
      timers.push(
        setTimeout(() => setStep(0), 7000) // Reset Loader
      );
    } else if (apiResponse === "error") {
      setStep(4); // Step 4: Error
      timers.push(
        setTimeout(() => setStep(0), 7000) // Reset Loader
      );
    }

    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [loading, apiResponse]);

  const loaderVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <>
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            className="w-80 p-6 bg-white rounded-lg shadow-lg text-center"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={loaderVariants}
            transition={{ duration: 0.5 }}
          >
            {step === 1 && (
              <div className="flex flex-col items-center">
                <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
                <p className="mt-4 text-blue-500 font-semibold">Initializing...</p>
              </div>
            )}
            {step === 2 && (
              <div className="flex flex-col items-center">
                <Loader2 className="w-12 h-12 text-yellow-500 animate-spin" />
                <p className="mt-4 text-yellow-500 font-semibold">Processing...</p>
              </div>
            )}
            {step === 3 && (
              <div className="flex flex-col items-center">
                <CheckCircle className="w-12 h-12 text-green-500" />
                <p className="mt-4 text-green-500 font-semibold">Success!</p>
              </div>
            )}
            {step === 4 && (
              <div className="flex flex-col items-center">
                <XCircle className="w-12 h-12 text-red-500" />
                <p className="mt-4 text-red-500 font-semibold">
                  An error occurred. Please try again.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </>
  );
};

export default LoaderPage;
