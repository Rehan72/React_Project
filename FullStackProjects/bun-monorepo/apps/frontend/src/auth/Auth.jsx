import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CardContent } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Eye, EyeOff, Mail, Lock, User, Phone, Github, Twitter, Facebook, AlertCircle, Shield, Zap, Users, Globe } from "lucide-react";
import { useAuthStore, useUIStore } from "../stores";
import { motion } from "framer-motion";

const AuthPage = () => {
  const navigate = useNavigate();

  // Zustand stores
  const {
    login,
    signup,
    loading,
    error,
    clearError,
    isAuthenticated
  } = useAuthStore();

  const {
    activeTab,
    setActiveTab,
    addNotification
  } = useUIStore();

  // Separate state for login form
  const [loginFormData, setLoginFormData] = useState({
    userName: "",
    password: ""
  });

  const [loginErrors, setLoginErrors] = useState({
    userName: "",
    password: ""
  });

  const [loginTouched, setLoginTouched] = useState({
    userName: false,
    password: false
  });

  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Separate state for signup form
  const [signupFormData, setSignupFormData] = useState({
    userName: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    email: "",
    phone: "",
    company: ""
  });

  const [signupErrors, setSignupErrors] = useState({
    userName: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    email: "",
    phone: ""
  });

  const [signupTouched, setSignupTouched] = useState({
    userName: false,
    password: false,
    confirmPassword: false,
    fullName: false,
    email: false,
    phone: false
  });

  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirmPassword, setShowSignupConfirmPassword] = useState(false);

  // Clear store errors when component mounts
  useEffect(() => {
    clearError();
  }, [clearError]);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  // Sync tab state with URL on mount
  useEffect(() => {
    const currentPath = window.location.pathname;
    if (currentPath === '/signup' && activeTab !== 'signup') {
      setActiveTab('signup');
    } else if ((currentPath === '/login' || currentPath === '/') && activeTab !== 'login') {
      setActiveTab('login');
    }
  }, []);

  // Sync URL with tab state
  useEffect(() => {
    const currentPath = window.location.pathname;
    const targetPath = activeTab === 'login' ? '/login' : '/signup';

    if (currentPath !== targetPath && currentPath !== '/') {
      window.history.replaceState(null, '', targetPath);
    }
  }, [activeTab]);

  const validateField = (name, value, formType = 'shared') => {
    switch (name) {
      case "userName":
        if (!value) return "User Name is required";
        return "";
      case "email":
        if (!value) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Invalid email format";
        return "";
      case "password":
        if (!value) return "Password is required";
        if (value.length < 6) return "Password must be at least 6 characters";
        return "";
      case "confirmPassword":
        if (!value) return "Please confirm your password";
        if (formType === 'signup') {
          if (value !== signupFormData.password) return "Passwords do not match";
        }
        return "";
      case "fullName":
        if (!value) return "Full name is required";
        if (value.length < 2) return "Full name must be at least 2 characters";
        return "";
      case "phone":
        if (value) {
          const cleanValue = value.replace(/\D/g, '');
          const hasInvalidChars = /[^+\d\s\-()]/.test(value);
          const hasInsufficientDigits = cleanValue.length > 0 && cleanValue.length < 10;

          if (hasInvalidChars) return "Phone number contains invalid characters";
          if (hasInsufficientDigits) return "Phone number must be at least 10 digits";
        }
        return "";
      default:
        return "";
    }
  };

  const handleInputChange = (e, formType) => {
    const { name, value } = e.target;

    if (formType === 'login') {
      setLoginFormData(prev => ({
        ...prev,
        [name]: value
      }));

      if (loginErrors[name] && loginTouched[name]) {
        setLoginErrors(prev => ({
          ...prev,
          [name]: validateField(name, value, formType)
        }));
      }
    } else if (formType === 'signup') {
      setSignupFormData(prev => ({
        ...prev,
        [name]: value
      }));

      if (signupErrors[name] && signupTouched[name]) {
        setSignupErrors(prev => ({
          ...prev,
          [name]: validateField(name, value, formType)
        }));
      }
    }
  };

  const handleInputBlur = (e, formType) => {
    const { name, value } = e.target;

    if (formType === 'login') {
      setLoginTouched(prev => ({
        ...prev,
        [name]: true
      }));

      setLoginErrors(prev => ({
        ...prev,
        [name]: validateField(name, value, formType)
      }));
    } else if (formType === 'signup') {
      setSignupTouched(prev => ({
        ...prev,
        [name]: true
      }));

      setSignupErrors(prev => ({
        ...prev,
        [name]: validateField(name, value, formType)
      }));
    }
  };

  const hasError = (fieldName, formType) => {
    if (formType === 'login') {
      return loginTouched[fieldName] && loginErrors[fieldName];
    } else if (formType === 'signup') {
      return signupTouched[fieldName] && signupErrors[fieldName];
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    clearError();
    setLoginErrors({});

    const allTouched = Object.keys(loginTouched).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setLoginTouched(allTouched);

    const newErrors = {};
    Object.keys(loginFormData).forEach(key => {
      newErrors[key] = validateField(key, loginFormData[key]);
    });
    setLoginErrors(newErrors);

    const isValidForm = !Object.values(newErrors).some(error => error);
    if (!isValidForm) return;

    try {
      const result = await login({
        username: loginFormData.userName,
        password: loginFormData.password,
      });

      if (result.success) {
        addNotification({
          type: 'success',
          message: 'Login successful!'
        });
        localStorage.setItem('token', "dummy-token");
      } else {
        addNotification({
          type: 'error',
          message: result.error || 'Login failed'
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      addNotification({
        type: 'error',
        message: 'An unexpected error occurred'
      });
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();

    clearError();
    setSignupErrors({});

    const allTouched = Object.keys(signupTouched).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setSignupTouched(allTouched);

    const newErrors = {};
    Object.keys(signupFormData).forEach(key => {
      if (key !== "company") {
        newErrors[key] = validateField(key, signupFormData[key]);
      }
    });
    setSignupErrors(newErrors);

    const isValidForm = !Object.values(newErrors).some(error => error);

    if (isValidForm) {
      try {
        const result = await signup({
          userName: signupFormData.userName,
          email: signupFormData.email,
          phone: signupFormData.phone,
          password: signupFormData.password,
          fullName: signupFormData.fullName,
          company: signupFormData.company
        });

        if (result.success) {
          addNotification({
            type: 'success',
            message: 'Account created successfully! Please log in.'
          });

          setActiveTab('login');
          setSignupFormData({
            userName: "",
            password: "",
            confirmPassword: "",
            fullName: "",
            email: "",
            phone: "",
            company: ""
          });
        } else {
          addNotification({
            type: 'error',
            message: result.error || 'Signup failed'
          });
        }
      } catch (error) {
        console.error("Signup error:", error);
        addNotification({
          type: 'error',
          message: 'An unexpected error occurred'
        });
      }
    }
  };

  const handleSocialLogin = (provider) => {
    addNotification({
      type: 'info',
      message: `${provider} login coming soon!`
    });
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Simplified Background Decorations */}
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
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      </div>

      {/* Main Container - More Compact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-6xl backdrop-blur-xl bg-white/15 dark:bg-gray-900/25 border border-white/40 dark:border-gray-700/40 shadow-2xl rounded-3xl overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 min-h-[680px]">
          {/* Left Side - Branding */}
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
              {/* Logo/Brand */}
              <div className="mb-8 lg:mb-12">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="inline-flex items-center gap-3"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    AuthFlow
                  </span>
                </motion.div>
              </div>

              {/* Main Content */}
              <div className="flex-1 flex flex-col justify-center">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="text-5xl lg:text-6xl font-bold mb-6"
                >
                  <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Secure Access
                  </span>
                  <span className="block text-3xl lg:text-4xl text-gray-700 dark:text-gray-300 mt-2">
                    to Your World
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="text-gray-600 dark:text-gray-400 text-lg mb-10 max-w-xl"
                >
                  Enterprise-grade authentication platform trusted by thousands of businesses worldwide.
                </motion.p>

                {/* Features Grid */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="grid grid-cols-2 gap-4 max-w-md"
                >
                  {[
                    { icon: Shield, text: 'Military Grade Security', color: 'text-blue-500' },
                    { icon: Zap, text: 'Lightning Fast', color: 'text-yellow-500' },
                    { icon: Users, text: 'Team Ready', color: 'text-green-500' },
                    { icon: Globe, text: 'Global Access', color: 'text-purple-500' }
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.text}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 1 + index * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm border border-white/30 dark:border-gray-700/30"
                    >
                      <feature.icon className={`h-5 w-5 ${feature.color}`} />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {feature.text}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.4 }}
                  className="mt-12 flex items-center gap-8"
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">10K+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Active Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">99.9%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-600 dark:text-pink-400">24/7</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Support</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Auth Forms */}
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
                  {activeTab === "login" ? "Welcome Back!" : "Join Us Today"}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="text-gray-600 dark:text-gray-400 text-sm"
                >
                  {activeTab === "login" 
                    ? "Sign in to continue to your dashboard" 
                    : "Create your account in seconds"
                  }
                </motion.p>
              </div>

              {/* Tabs */}
              <CardContent className="flex-1 flex flex-col p-0">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
                  <TabsList className="grid w-full grid-cols-2 mb-6 bg-gray-100/50 dark:bg-gray-800/50 p-1 rounded-xl backdrop-blur-sm">
                    <TabsTrigger
                      value="login"
                      className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-blue-400 transition-all duration-300"
                    >
                      Sign In
                    </TabsTrigger>
                    <TabsTrigger
                      value="signup"
                      className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-purple-600 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-purple-400 transition-all duration-300"
                    >
                      Sign Up
                    </TabsTrigger>
                  </TabsList>

                  {/* Login Tab */}
                  <TabsContent value="login" className="flex-1 flex flex-col">
                    <form onSubmit={handleLogin} className="flex-1 flex flex-col">
                      <div className="space-y-4 flex-1">
                        {error && (
                          <div className="flex items-center gap-2 p-3 bg-red-50/80 dark:bg-red-900/30 border border-red-200 dark:border-red-800/50 rounded-lg">
                            <AlertCircle className="h-5 w-5 text-red-500" />
                            <p className="text-red-700 dark:text-red-300 text-sm font-medium">
                              {error}
                            </p>
                          </div>
                        )}

                        <div className="space-y-3">
                          <Label htmlFor="login-username" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Username or Email
                          </Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                              id="login-username"
                              name="userName"
                              type="text"
                              placeholder="Enter your username or email"
                              value={loginFormData.userName}
                              onChange={(e) => handleInputChange(e, 'login')}
                              onBlur={(e) => handleInputBlur(e, 'login')}
                              className="pl-10 bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                              required
                            />
                          </div>
                          {hasError('userName', 'login') && (
                            <p className="text-red-600 dark:text-red-400 text-xs">
                              {loginErrors.userName}
                            </p>
                          )}
                        </div>

                        <div className="space-y-3">
                          <Label htmlFor="login-password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Password
                          </Label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                              id="login-password"
                              name="password"
                              type={showLoginPassword ? "text" : "password"}
                              placeholder="Enter your password"
                              value={loginFormData.password}
                              onChange={(e) => handleInputChange(e, 'login')}
                              onBlur={(e) => handleInputBlur(e, 'login')}
                              className="pl-10 pr-10 bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                              required
                            />
                            <button
                              type="button"
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                              onClick={() => setShowLoginPassword(!showLoginPassword)}
                            >
                              {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                          {hasError('password', 'login') && (
                            <p className="text-red-600 dark:text-red-400 text-xs">
                              {loginErrors.password}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <Label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                            <span className="text-gray-600 dark:text-gray-400">Remember me</span>
                          </Label>
                          <Button
                            type="button"
                            variant="link"
                            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 p-0 h-auto text-sm"
                            onClick={handleForgotPassword}
                          >
                            Forgot password?
                          </Button>
                        </div>
                      </div>

                      <div className="mt-6 space-y-4">
                        <Button
                          type="submit"
                          disabled={loading}
                          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          {loading ? 'Signing In...' : 'Sign In'}
                        </Button>

                        <div className="relative">
                          <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300/50 dark:border-gray-600/50" />
                          </div>
                          <div className="relative flex justify-center text-xs">
                            <span className="bg-white/30 dark:bg-gray-900/30 px-2 text-gray-500">Or continue with</span>
                          </div>
                        </div>

                        <div className="flex justify-center space-x-4 mb-6">
                {[
                  {
                    name: "GitHub",
                    icon: <Github className="h-5 w-5" />,
                    bgColor: "bg-black/20 dark:bg-gray-900/60",
                    textColor: "text-gray-900 dark:text-white",
                    href: "#",
                    onClick: () => handleSocialLogin("github")
                  },
                  {
                    name: "Twitter", 
                    icon: <Twitter className="h-5 w-5" />,
                    bgColor: "bg-blue-500/20 dark:bg-blue-600/40",
                    textColor: "text-blue-600 dark:text-blue-300",
                    href: "#",
                    onClick: () => handleSocialLogin("twitter")
                  },
                  {
                    name: "Facebook",
                    icon: <Facebook className="h-5 w-5" />,
                    bgColor: "bg-blue-700/20 dark:bg-blue-800/40", 
                    textColor: "text-blue-700 dark:text-blue-300",
                    href: "#",
                    onClick: () => handleSocialLogin("facebook")
                  },
                  {
                    name: "Gmail",
                    icon: <Mail className="h-5 w-5" />,
                    bgColor: "bg-red-500/20 dark:bg-red-600/40",
                    textColor: "text-red-600 dark:text-red-300",
                    href: "#",
                    onClick: () => handleSocialLogin("gmail")
                  }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className={`
                      p-3 rounded-xl backdrop-blur-sm 
                      border border-white/20 dark:border-gray-600/20
                      shadow-lg hover:shadow-xl 
                      transition-all duration-300 ease-in-out
                      transform hover:scale-110
                      ${social.bgColor}
                      ${social.textColor}
                      hover:brightness-110
                    `}
                    onClick={(e) => {
                      e.preventDefault();
                      social.onClick();
                    }}
                    aria-label={`Sign in with ${social.name}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
                      </div>
                    </form>
                  </TabsContent>

                  {/* Sign Up Tab */}
                  <TabsContent value="signup" className="flex-1 flex flex-col">
                    <form onSubmit={handleSignUp} className="flex-1 flex flex-col">
                      <div className="space-y-4 flex-1">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <Label htmlFor="signup-fullname" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                              Full Name
                            </Label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input
                                id="signup-fullname"
                                name="fullName"
                                type="text"
                                placeholder="John Doe"
                                value={signupFormData.fullName}
                                onChange={(e) => handleInputChange(e, 'signup')}
                                onBlur={(e) => handleInputBlur(e, 'signup')}
                                className="pl-10 bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                                required
                              />
                            </div>
                            {hasError('fullName', 'signup') && (
                              <p className="text-red-600 dark:text-red-400 text-xs">
                                {signupErrors.fullName}
                              </p>
                            )}
                          </div>

                          <div className="space-y-3">
                            <Label htmlFor="signup-username" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                              Username
                            </Label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input
                                id="signup-username"
                                name="userName"
                                type="text"
                                placeholder="johndoe"
                                value={signupFormData.userName}
                                onChange={(e) => handleInputChange(e, 'signup')}
                                onBlur={(e) => handleInputBlur(e, 'signup')}
                                className="pl-10 bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                                required
                              />
                            </div>
                            {hasError('userName', 'signup') && (
                              <p className="text-red-600 dark:text-red-400 text-xs">
                                {signupErrors.userName}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label htmlFor="signup-email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Email Address
                          </Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                              id="signup-email"
                              name="email"
                              type="email"
                              placeholder="john@example.com"
                              value={signupFormData.email}
                              onChange={(e) => handleInputChange(e, 'signup')}
                              onBlur={(e) => handleInputBlur(e, 'signup')}
                              className="pl-10 bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                              required
                            />
                          </div>
                          {hasError('email', 'signup') && (
                            <p className="text-red-600 dark:text-red-400 text-xs">
                              {signupErrors.email}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <Label htmlFor="signup-phone" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                              Phone (Optional)
                            </Label>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input
                                id="signup-phone"
                                name="phone"
                                type="tel"
                                placeholder="+1 (555) 000-0000"
                                value={signupFormData.phone}
                                onChange={(e) => handleInputChange(e, 'signup')}
                                onBlur={(e) => handleInputBlur(e, 'signup')}
                                className="pl-10 bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                              />
                            </div>
                            {hasError('phone', 'signup') && (
                              <p className="text-red-600 dark:text-red-400 text-xs">
                                {signupErrors.phone}
                              </p>
                            )}
                          </div>

                          <div className="space-y-3">
                            <Label htmlFor="signup-password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                              Password
                            </Label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input
                                id="signup-password"
                                name="password"
                                type={showSignupPassword ? "text" : "password"}
                                placeholder="••••••••"
                                value={signupFormData.password}
                                onChange={(e) => handleInputChange(e, 'signup')}
                                onBlur={(e) => handleInputBlur(e, 'signup')}
                                className="pl-10 pr-10 bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                                required
                              />
                              <button
                                type="button"
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                onClick={() => setShowSignupPassword(!showSignupPassword)}
                              >
                                {showSignupPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                            {hasError('password', 'signup') && (
                              <p className="text-red-600 dark:text-red-400 text-xs">
                                {signupErrors.password}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label htmlFor="signup-confirm-password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Confirm Password
                          </Label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                              id="signup-confirm-password"
                              name="confirmPassword"
                              type={showSignupConfirmPassword ? "text" : "password"}
                              placeholder="••••••••"
                              value={signupFormData.confirmPassword}
                              onChange={(e) => handleInputChange(e, 'signup')}
                              onBlur={(e) => handleInputBlur(e, 'signup')}
                              className="pl-10 pr-10 bg-white/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-600/50"
                              required
                            />
                            <button
                              type="button"
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                              onClick={() => setShowSignupConfirmPassword(!showSignupConfirmPassword)}
                            >
                              {showSignupConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                          {hasError('confirmPassword', 'signup') && (
                            <p className="text-red-600 dark:text-red-400 text-xs">
                              {signupErrors.confirmPassword}
                            </p>
                          )}
                        </div>

                        <Label className="flex items-start gap-2 cursor-pointer text-xs">
                          <input 
                            type="checkbox" 
                            className="rounded border-gray-300 text-purple-600 focus:ring-purple-500 mt-0.5" 
                            required 
                          />
                          <span className="text-gray-600 dark:text-gray-400">
                            I agree to the{" "}
                            <Button variant="link" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 p-0 h-auto text-xs">
                              Terms
                            </Button>{" "}
                            and{" "}
                            <Button variant="link" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 p-0 h-auto text-xs">
                              Privacy Policy
                            </Button>
                          </span>
                        </Label>
                      </div>

                      <div className="mt-6 space-y-4">
                        <Button
                          type="submit"
                          disabled={loading}
                          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          {loading ? 'Creating Account...' : 'Create Account'}
                        </Button>

                        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                          Already have an account?{" "}
                          <Button 
                            variant="link" 
                            className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 p-0 h-auto text-sm font-semibold"
                            onClick={() => setActiveTab("login")}
                          >
                            Sign in
                          </Button>
                        </p>
                      </div>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>

              {/* Footer */}
              <div className="mt-6 pt-6 border-t border-gray-300/30 dark:border-gray-700/30">
                <p className="text-center text-xs text-gray-500 dark:text-gray-500">
                  By continuing, you agree to our terms and conditions
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;