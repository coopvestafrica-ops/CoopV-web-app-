import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Wallet, Zap, Users, TrendingUp, Lock, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function OnboardingPage() {
  const [, setLocation] = useLocation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: <CheckCircle className="w-16 h-16 text-green-600" />,
      title: "Welcome to Coopvest Africa",
      description: "Save. Borrow. Invest. Together.",
      subtitle: "Join thousands of members building wealth through cooperation",
    },
    {
      icon: <Wallet className="w-16 h-16 text-blue-600" />,
      title: "Save Together",
      description: "Build your savings with monthly contributions",
      subtitle: "Track your balance, contributions, and transaction history in one place",
    },
    {
      icon: <Zap className="w-16 h-16 text-orange-600" />,
      title: "Borrow Easily",
      description: "Get loans backed by your peers",
      subtitle: "Apply for loans with a simple three-guarantor verification system",
    },
    {
      icon: <Users className="w-16 h-16 text-purple-600" />,
      title: "Guarantor System",
      description: "Peer accountability at its best",
      subtitle: "Verify loans with QR codes and support your community members",
    },
    {
      icon: <TrendingUp className="w-16 h-16 text-green-600" />,
      title: "Invest Together",
      description: "Grow wealth as a community",
      subtitle: "Participate in cooperative investment projects and share profits",
    },
    {
      icon: <Lock className="w-16 h-16 text-red-600" />,
      title: "Your Security Matters",
      description: "Encrypted & Secure",
      subtitle: "Your data is protected with industry-leading security standards",
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setLocation("/dashboard");
    }
  };

  const handleSkip = () => {
    setLocation("/dashboard");
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-lg">
        <div className="p-8 text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">{slide.icon}</div>

          {/* Content */}
          <h1 className="text-3xl font-bold text-slate-900 mb-3">{slide.title}</h1>
          <p className="text-xl text-slate-700 mb-2">{slide.description}</p>
          <p className="text-slate-600 mb-8">{slide.subtitle}</p>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mb-8">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide ? "bg-green-600 w-8" : "bg-slate-300 w-2"
                }`}
              />
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <Button onClick={handleSkip} variant="outline" className="flex-1">
              Skip
            </Button>
            <Button onClick={handleNext} className="flex-1 bg-green-600 hover:bg-green-700">
              {currentSlide === slides.length - 1 ? (
                <>
                  Get Started
                  <CheckCircle className="w-4 h-4 ml-2" />
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
