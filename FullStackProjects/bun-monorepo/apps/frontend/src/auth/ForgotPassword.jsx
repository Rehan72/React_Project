import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Mail, ArrowLeft, CheckCircle, AlertCircle, Loader2, Shield, Key, Clock, ShieldCheck, LogIn } from "lucide-react";
import { useUIStore } from "../stores";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { addNotification } = useUIStore();

  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState(1); // 1: Email, 2: Verification, 3: New Password, 4: Success

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!email) {
      setError("Please enter your email address");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setStep(2); // Move to verification step
      addNotification({
        type: 'success',
        message: 'Verification code sent to your email!'
      });
    } catch (err) {
      setError("Failed to send verification code. Please try again.");
      addNotification({
        type: 'error',
        message: 'Failed to send verification code'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerify = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(3); // Move to new password step
      addNotification({
        type: 'success',
        message: 'Code verified successfully!'
      });
    }, 1000);
  };

  const handleResetPassword = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(4); // Move to success step
      addNotification({
        type: 'success',
        message: 'Password reset successfully!'
      });
    }, 1000);
  };

  const handleResend = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      addNotification({
        type: 'success',
        message: 'Verification code resent!'
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Simplified Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute -bottom-20 -left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Main Container - 2 Column Layout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-6xl backdrop-blur-xl bg-white/15 dark:bg-gray-900/25 border border-white/40 dark:border-gray-700/40 shadow-2xl rounded-3xl overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 min-h-[680px]">
          {/* Left Side - Branding & Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 p-8 lg:p-12 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 backdrop-blur-sm relative overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)`
              }} />
            </div>

            <div className="relative z-10 h-full flex flex-col">
              {/* Header */}
              <div className="mb-8 lg:mb-12">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="inline-flex items-center gap-3"
                >
                  <Button
                    variant="ghost"
                    onClick={() => navigate(-1)}
                    className="group backdrop-blur-sm bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-700/30 hover:bg-white/30 dark:hover:bg-gray-800/30 rounded-xl"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back
                  </Button>
                </motion.div>
              </div>

              {/* Main Content */}
              <div className="flex-1 flex flex-col justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="mb-8"
                >
                  <div className="w-20 h-20 mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Key className="h-10 w-10 text-white" />
                  </div>
                  
                  <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                    <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                      Secure Password Reset
                    </span>
                  </h1>
                  
                  <p className="text-gray-600 dark:text-gray-300 text-lg">
                    Follow the secure steps to reset your password and regain access to your account.
                  </p>
                </motion.div>

                {/* Progress Steps */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="space-y-6 max-w-md"
                >
                  {/* Step 1 */}
                  <div className={`flex items-center gap-4 p-4 rounded-xl backdrop-blur-sm border ${
                    step >= 1 
                      ? 'bg-blue-500/10 border-blue-500/30' 
                      : 'bg-white/20 dark:bg-gray-800/20 border-white/30 dark:border-gray-700/30'
                  }`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step >= 1 ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                    }`}>
                      {step > 1 ? <CheckCircle className="h-5 w-5" /> : <span className="font-semibold">1</span>}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200">Enter Email</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Provide your registered email address</p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className={`flex items-center gap-4 p-4 rounded-xl backdrop-blur-sm border ${
                    step >= 2 
                      ? 'bg-purple-500/10 border-purple-500/30' 
                      : 'bg-white/20 dark:bg-gray-800/20 border-white/30 dark:border-gray-700/30'
                  }`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step >= 2 ? 'bg-gradient-to-br from-purple-500 to-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                    }`}>
                      {step > 2 ? <CheckCircle className="h-5 w-5" /> : <span className="font-semibold">2</span>}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200">Verify Code</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Enter the verification code sent to your email</p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className={`flex items-center gap-4 p-4 rounded-xl backdrop-blur-sm border ${
                    step >= 3 
                      ? 'bg-pink-500/10 border-pink-500/30' 
                      : 'bg-white/20 dark:bg-gray-800/20 border-white/30 dark:border-gray-700/30'
                  }`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step >= 3 ? 'bg-gradient-to-br from-pink-500 to-pink-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                    }`}>
                      {step > 3 ? <CheckCircle className="h-5 w-5" /> : <span className="font-semibold">3</span>}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200">New Password</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Create a new secure password</p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className={`flex items-center gap-4 p-4 rounded-xl backdrop-blur-sm border ${
                    step >= 4 
                      ? 'bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30' 
                      : 'bg-white/20 dark:bg-gray-800/20 border-white/30 dark:border-gray-700/30'
                  }`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step >= 4 ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                    }`}>
                      <span className="font-semibold">4</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200">Success</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Password reset complete</p>
                    </div>
                  </div>
                </motion.div>

                {/* Security Tips */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm border border-white/30 dark:border-gray-700/30">
                    <ShieldCheck className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Secure Process</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">End-to-end encrypted</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm border border-white/30 dark:border-gray-700/30">
                    <Clock className="h-5 w-5 text-purple-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">15 Min Expiry</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Link valid for 15 minutes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm border border-white/30 dark:border-gray-700/30">
                    <Shield className="h-5 w-5 text-pink-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">No Data Sharing</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Your data is safe with us</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-8 lg:p-10 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm"
          >
            <div className="h-full flex flex-col">
              {/* Form Header */}
              <div className="text-center mb-8">
                <motion.h2
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2"
                >
                  {step === 1 && "Enter Your Email"}
                  {step === 2 && "Verify Code"}
                  {step === 3 && "Create New Password"}
                  {step === 4 && "Password Reset Complete!"}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="text-gray-600 dark:text-gray-400 text-sm"
                >
                  {step === 1 && "We'll send a verification code to your email"}
                  {step === 2 && "Enter the 6-digit code sent to your email"}
                  {step === 3 && "Create a strong new password for your account"}
                  {step === 4 && "Your password has been reset successfully"}
                </motion.p>
              </div>

              {/* Form Content */}
              <div className="flex-1 flex flex-col p-0">
                {step === 1 && (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="flex-1 flex flex-col"
                  >
                    <div className="space-y-6 flex-1">
                      {error && (
                        <div className="flex items-center gap-2 p-3 bg-red-50/80 dark:bg-red-900/30 border border-red-200 dark:border-red-800/50 rounded-lg">
                          <AlertCircle className="h-5 w-5 text-red-500" />
                          <p className="text-red-700 dark:text-red-300 text-sm font-medium">
                            {error}
                          </p>
                        </div>
                      )}

                      <div className="space-y-3">
                        <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Email Address
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              setError("");
                            }}
                            className="pl-10 bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                            required
                          />
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          Enter the email associated with your account
                        </p>
                      </div>

                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        {isLoading ? (
                          <span className="flex items-center justify-center">
                            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                            Sending Code...
                          </span>
                        ) : (
                          "Send Verification Code"
                        )}
                      </Button>
                    </div>
                  </motion.form>
                )}

                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex-1 flex flex-col"
                  >
                    <div className="space-y-6 flex-1">
                      <div className="space-y-3">
                        <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Verification Code
                        </Label>
                        <div className="grid grid-cols-6 gap-2">
                          {[...Array(6)].map((_, index) => (
                            <Input
                              key={index}
                              type="text"
                              maxLength={1}
                              className="text-center text-xl font-semibold h-12 bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                            />
                          ))}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          Enter the 6-digit code sent to <span className="font-semibold text-blue-600 dark:text-blue-400">{email}</span>
                        </p>
                      </div>

                      <div className="space-y-4">
                        <Button
                          onClick={handleVerify}
                          disabled={isLoading}
                          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          {isLoading ? (
                            <span className="flex items-center justify-center">
                              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                              Verifying...
                            </span>
                          ) : (
                            "Verify Code"
                          )}
                        </Button>

                        <div className="text-center">
                          <Button
                            variant="link"
                            onClick={handleResend}
                            disabled={isLoading}
                            className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                          >
                            Resend Code
                          </Button>
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                            Code expires in 15 minutes
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex-1 flex flex-col"
                  >
                    <div className="space-y-6 flex-1">
                      <div className="space-y-3">
                        <Label htmlFor="new-password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          New Password
                        </Label>
                        <div className="relative">
                          <Input
                            id="new-password"
                            type="password"
                            placeholder="Enter new password"
                            className="bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor="confirm-password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Confirm New Password
                        </Label>
                        <div className="relative">
                          <Input
                            id="confirm-password"
                            type="password"
                            placeholder="Confirm new password"
                            className="bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                          />
                        </div>
                      </div>

                      {/* Password Requirements */}
                      <div className="p-4 rounded-lg bg-blue-50/50 dark:bg-blue-900/20 border border-blue-200/50 dark:border-blue-800/50">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password Requirements:</p>
                        <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                          <li className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                            At least 8 characters
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                            One uppercase letter
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                            One number or special character
                          </li>
                        </ul>
                      </div>

                      <Button
                        onClick={handleResetPassword}
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        {isLoading ? (
                          <span className="flex items-center justify-center">
                            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                            Resetting...
                          </span>
                        ) : (
                          "Reset Password"
                        )}
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex-1 flex flex-col items-center justify-center text-center"
                  >
                    <div className="w-24 h-24 mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                      <CheckCircle className="h-12 w-12 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                      Password Reset Complete!
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      Your password has been reset successfully. You can now sign in with your new password.
                    </p>

                    <div className="space-y-4 w-full">
                      <Button
                        onClick={() => navigate('/login')}
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <LogIn className="h-4 w-4 mr-2" />
                        Sign In Now
                      </Button>

                      <Button
                        onClick={() => navigate('/')}
                        variant="outline"
                        className="w-full border-2 border-gray-300/50 dark:border-gray-600/50 text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-gray-800/20 rounded-xl backdrop-blur-sm transition-all duration-300"
                      >
                        Back to Home
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step Navigation */}
                {step < 4 && (
                  <div className="mt-6 flex items-center justify-between">
                    <Button
                      variant="outline"
                      onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)}
                      className="border-gray-300/50 dark:border-gray-600/50 text-gray-700 dark:text-gray-300"
                    >
                      Previous
                    </Button>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4].map((stepNum) => (
                        <div
                          key={stepNum}
                          className={`w-2 h-2 rounded-full ${
                            step === stepNum
                              ? 'bg-blue-500'
                              : step > stepNum
                              ? 'bg-purple-500'
                              : 'bg-gray-300 dark:bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Links */}
              <div className="mt-6 pt-6 border-t border-gray-300/30 dark:border-gray-700/30">
                <div className="flex justify-center space-x-4 text-sm">
                  <Link
                    to="/login"
                    className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-300"
                  >
                    Sign in
                  </Link>
                  <span className="text-gray-400">•</span>
                  <Link
                    to="/signup"
                    className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-300"
                  >
                    Create account
                  </Link>
                  <span className="text-gray-400">•</span>
                  <Link
                    to="/support"
                    className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-300"
                  >
                    Need help?
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;