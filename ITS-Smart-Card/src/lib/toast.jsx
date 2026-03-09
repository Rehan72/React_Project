import { AlertCircle, CheckCircle, Info, X } from 'lucide-react';
import toast from "react-hot-toast";

// Custom toast styles with increased duration
const toastStyles = {
  success: {
    style: {
      background: '#10B981',
      color: 'white',
      padding: '16px',
      borderRadius: '8px',
    },
    icon: <CheckCircle className="w-5 h-5" />,
    duration: 2000,  // 10 seconds
  },
  error: {
    style: {
      background: '#EF4444',
      color: 'white',
      padding: '16px',
      borderRadius: '8px',
    },
    icon: <AlertCircle className="w-5 h-5" />,
    duration: 2000,  // 8 seconds
  },
  info: {
    style: {
      background: '#3B82F6',
      color: 'white',
      padding: '16px',
      borderRadius: '8px',
    },
    icon: <Info className="w-5 h-5" />,
    duration: 1000,  // 10 seconds
  },
}

// Custom dismiss button
export const DismissButton = ({ onClick,t }) => {
   return (
     <button
       onClick={() => {
         console.log(`Dismiss button clicked for toast ID: ${t.id}`);
         onClick(); // Only dismiss the toast when the button is clicked
       }}
       className="p-1 ml-2 rounded-full hover:bg-white/20 transition-colors"
       aria-label="Dismiss toast"
     >
       <X className="w-4 h-4" />
     </button>
   );
 }

// Helper function to trigger toast notifications
function showToast({ type, message }) {
  if (!type || !toastStyles[type]) {
    console.error(`Invalid toast type: ${type}`);
    return;
  }

  const config = toastStyles[type] || toastStyles.info;
  const duration = config?.duration || 1000;

  toast.custom(
    (t) => (
      <div
        className={`${
          t.visible ? 'animate-enter' : 'animate-leave'
        } flex items-center gap-2`}
        style={config.style}
      >
        {config.icon}
        <span className="font-medium">{message}</span>
        <DismissButton onClick={() => toast.dismiss(t.id)} t={t} />
      </div>
    ),
    {
      duration,
    }
  );
}

export default showToast;
