import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const perfectResumes = [
  {
    name: "Sarah Johnson",
    role: "Senior Software Engineer",
    score: 98,
    highlights: ["Clear section headers", "Quantified achievements", "Relevant keywords", "ATS-friendly format"],
    preview: "10+ years of experience in full-stack development. Led teams of 8+ engineers to deliver scalable cloud solutions. Increased system performance by 40%.",
  },
  {
    name: "Michael Chen",
    role: "Product Manager",
    score: 96,
    highlights: ["Strong action verbs", "Metrics-driven results", "Industry keywords", "Clean layout"],
    preview: "Product leader with 8 years driving innovation. Launched 15+ products generating $50M+ revenue. Improved user engagement by 65% through data-driven strategies.",
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director",
    score: 97,
    highlights: ["Professional summary", "Achievement-focused", "Strategic keywords", "Proper spacing"],
    preview: "Award-winning marketing director with proven track record. Managed $5M+ budgets, delivered 200%+ ROI. Led campaigns reaching 10M+ users across digital platforms.",
  },
  {
    name: "David Kim",
    role: "Data Scientist",
    score: 99,
    highlights: ["Technical skills section", "Quantified impact", "Research keywords", "Optimal length"],
    preview: "PhD in Machine Learning with 7 years industry experience. Published 12 papers, developed models improving accuracy by 35%. Expert in Python, TensorFlow, and cloud ML.",
  },
];

export const ResumeShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? perfectResumes.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === perfectResumes.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentResume = perfectResumes[currentIndex];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Award className="w-8 h-8 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold">
              Perfect Resume <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Examples</span>
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn from AI-approved resumes that scored highest in our analysis
          </p>
        </div>

        <div className="relative">
          <Card className="border-2 border-primary/20 shadow-[var(--shadow-glow)] bg-[var(--gradient-card)]">
            <CardContent className="p-8 md:p-12">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{currentResume.name}</h3>
                  <p className="text-lg text-muted-foreground">{currentResume.role}</p>
                </div>
                <div className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full">
                  <Star className="w-5 h-5 fill-white" />
                  <span className="font-bold text-lg">{currentResume.score}/100</span>
                </div>
              </div>

              <div className="bg-muted/50 rounded-lg p-6 mb-6">
                <p className="text-foreground/90 leading-relaxed italic">"{currentResume.preview}"</p>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground">
                  Why This Resume Excels
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentResume.highlights.map((highlight, index) => (
                    <Badge key={index} variant="secondary" className="text-sm py-1.5 px-3">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            <Button
              onClick={goToPrevious}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </Button>

            <div className="flex gap-2">
              {perfectResumes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex 
                      ? "bg-primary w-8" 
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
                  }`}
                  aria-label={`Go to resume ${index + 1}`}
                />
              ))}
            </div>

            <Button
              onClick={goToNext}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

