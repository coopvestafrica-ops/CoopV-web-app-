import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, ChevronRight, ChevronLeft } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

export default function RegisterPage() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const registerMutation = trpc.auth.register.useMutation();

  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    occupation: "",
    employmentStatus: "",
    employerName: "",
    monthlyIncome: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateStep = (stepNum: number) => {
    switch (stepNum) {
      case 1:
        if (!formData.email || !formData.phone) {
          toast.error("Please fill in email and phone");
          return false;
        }
        if (!formData.email.includes("@")) {
          toast.error("Please enter a valid email");
          return false;
        }
        return true;
      case 2:
        if (!formData.password || !formData.confirmPassword) {
          toast.error("Please enter a password");
          return false;
        }
        if (formData.password.length < 8) {
          toast.error("Password must be at least 8 characters");
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          toast.error("Passwords do not match");
          return false;
        }
        return true;
      case 3:
        if (!formData.firstName || !formData.lastName || !formData.dateOfBirth || !formData.gender) {
          toast.error("Please fill in all personal information");
          return false;
        }
        return true;
      case 4:
        if (!formData.occupation || !formData.employmentStatus) {
          toast.error("Please fill in employment information");
          return false;
        }
        return true;
      case 5:
        if (!formData.address || !formData.city || !formData.state || !formData.zipCode) {
          toast.error("Please fill in address information");
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleRegister = async () => {
    if (!agreedToTerms) {
      toast.error("Please agree to terms and conditions");
      return;
    }

    try {
      await registerMutation.mutateAsync({
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender as any,
        occupation: formData.occupation,
        employmentStatus: formData.employmentStatus as any,
        employerName: formData.employerName,
        monthlyIncome: parseInt(formData.monthlyIncome) || 0,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
      });

      toast.success("Registration successful! Please verify your email.");
      setLocation("/");
    } catch (error: any) {
      toast.error(error.message || "Registration failed");
    }
  };

  const progressPercentage = (step / 6) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Create Your Account</h1>
            <p className="text-slate-600">Join Coopvest Africa - Save, Borrow, Invest Together</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-slate-600 mb-2">
              <span>Step {step} of 6</span>
              <span>{Math.round(progressPercentage)}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Step 1: Email & Phone */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Contact Information</h2>
              <div>
                <label className="text-sm font-medium text-slate-700">Email Address</label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Phone Number</label>
                <Input
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
          )}

          {/* Step 2: Password */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Create Password</h2>
              <div>
                <label className="text-sm font-medium text-slate-700">Password</label>
                <Input
                  type="password"
                  placeholder="Enter a strong password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-slate-500 mt-1">Minimum 8 characters</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Confirm Password</label>
                <Input
                  type="password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
          )}

          {/* Step 3: Personal Information */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Personal Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700">First Name</label>
                  <Input
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Last Name</label>
                  <Input
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Date of Birth</label>
                <Input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Gender</label>
                <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* Step 4: Employment Information */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Employment Information</h2>
              <div>
                <label className="text-sm font-medium text-slate-700">Occupation</label>
                <Input
                  placeholder="e.g., Software Engineer"
                  value={formData.occupation}
                  onChange={(e) => handleInputChange("occupation", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Employment Status</label>
                <Select value={formData.employmentStatus} onValueChange={(value) => handleInputChange("employmentStatus", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employed">Employed</SelectItem>
                    <SelectItem value="self_employed">Self-Employed</SelectItem>
                    <SelectItem value="unemployed">Unemployed</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="retired">Retired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Employer Name</label>
                <Input
                  placeholder="Company name"
                  value={formData.employerName}
                  onChange={(e) => handleInputChange("employerName", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Monthly Income (USD)</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={formData.monthlyIncome}
                  onChange={(e) => handleInputChange("monthlyIncome", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
          )}

          {/* Step 5: Address Information */}
          {step === 5 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Address Information</h2>
              <div>
                <label className="text-sm font-medium text-slate-700">Street Address</label>
                <Input
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700">City</label>
                  <Input
                    placeholder="New York"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">State</label>
                  <Input
                    placeholder="NY"
                    value={formData.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">ZIP Code</label>
                <Input
                  placeholder="10001"
                  value={formData.zipCode}
                  onChange={(e) => handleInputChange("zipCode", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
          )}

          {/* Step 6: Review & Terms */}
          {step === 6 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Review & Agree</h2>
              <div className="bg-slate-50 p-4 rounded-lg max-h-64 overflow-y-auto mb-4">
                <h3 className="font-semibold text-slate-900 mb-2">Your Information</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                  <p><strong>Occupation:</strong> {formData.occupation}</p>
                  <p><strong>Employment:</strong> {formData.employmentStatus}</p>
                  <p><strong>Address:</strong> {formData.address}, {formData.city}, {formData.state} {formData.zipCode}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <Checkbox
                  checked={agreedToTerms}
                  onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                  className="mt-1"
                />
                <div className="text-sm text-slate-700">
                  I agree to the <a href="#" className="text-green-600 hover:underline">Terms & Conditions</a> and <a href="#" className="text-green-600 hover:underline">Privacy Policy</a>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <Button onClick={handleBack} variant="outline" className="flex-1">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            {step < 6 && (
              <Button onClick={handleNext} className="flex-1 bg-green-600 hover:bg-green-700">
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
            {step === 6 && (
              <Button
                onClick={handleRegister}
                disabled={registerMutation.isPending || !agreedToTerms}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                {registerMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>
            )}
          </div>

          {/* Login Link */}
          <p className="text-center text-sm text-slate-600 mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-green-600 hover:underline font-medium">
              Login here
            </a>
          </p>
        </div>
      </Card>
    </div>
  );
}
