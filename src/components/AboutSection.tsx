import { Target, Lightbulb, TrendingUp, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const AboutSection = () => {
  const features = [
    {
      icon: Target,
      title: "Purpose",
      description: "CVInsight helps job seekers optimize their resumes to pass ATS systems and land more interviews.",
    },
    {
      icon: Lightbulb,
      title: "AI-Powered Analysis",
      description: "Advanced algorithms analyze your resume against job descriptions to provide actionable insights.",
    },
    {
      icon: TrendingUp,
      title: "Improve Your Chances",
      description: "Get detailed feedback on missing keywords, formatting issues, and areas for improvement.",
    },
    {
      icon: Shield,
      title: "ATS Compatible",
      description: "Ensure your resume is optimized for Applicant Tracking Systems used by 98% of Fortune 500 companies.",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">CVInsight</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform your resume into a powerful tool that gets you noticed by recruiters and hiring managers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-primary/50 transition-all hover:shadow-[var(--shadow-medium)] bg-[var(--gradient-card)]">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              At CVInsight, we believe everyone deserves a fair chance at their dream job. Our mission is to level 
              the playing field by providing professional-grade resume analysis tools that were once only available 
              to career counselors and recruitment experts. We combine cutting-edge AI technology with recruitment 
              best practices to help you create resumes that truly stand out.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

