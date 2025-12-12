import { Upload, CheckCircle2, FileText, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroProps {
  onUploadClick: () => void;
}

export const Hero = ({ onUploadClick }: HeroProps) => {
  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center px-4 bg-[var(--gradient-hero)] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        <div className="space-y-6 animate-fade-in">
          <div className="inline-block">
            <Badge className="mb-4 text-sm py-2 px-4 bg-gradient-to-r from-primary to-accent text-white border-0">
              ✨ AI-Powered Analysis
            </Badge>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Transform Your Resume Into Your
            <span className="block mt-2 bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent">
              Dream Job Ticket
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get instant AI-powered feedback, ATS compatibility scores, and actionable insights to land more interviews
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12 mb-12">
          <div className="flex flex-col items-center space-y-3 p-6 rounded-xl bg-white/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all hover:shadow-[var(--shadow-soft)]">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[var(--shadow-soft)]">
              <Upload className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-semibold text-lg">Upload Resume</h3>
            <p className="text-sm text-muted-foreground">PDF, Word, or JPG format</p>
          </div>
          
          <div className="flex flex-col items-center space-y-3 p-6 rounded-xl bg-white/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all hover:shadow-[var(--shadow-soft)]">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[var(--shadow-soft)]">
              <FileText className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-semibold text-lg">Add Job Description</h3>
            <p className="text-sm text-muted-foreground">Paste the target job details</p>
          </div>
          
          <div className="flex flex-col items-center space-y-3 p-6 rounded-xl bg-white/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all hover:shadow-[var(--shadow-soft)]">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[var(--shadow-soft)]">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-semibold text-lg">Get Insights</h3>
            <p className="text-sm text-muted-foreground">Detailed analysis in seconds</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            variant="hero" 
            size="lg" 
            onClick={onUploadClick}
            className="w-full sm:w-auto group shadow-[var(--shadow-glow)] hover:shadow-[var(--shadow-medium)] hover:scale-105"
          >
            <Upload className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            Start Your Analysis
          </Button>
        </div>

        <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-success" />
            <span>ATS Compatible</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-success" />
            <span>Instant Analysis</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-success" />
            <span>Actionable Feedback</span>
          </div>
        </div>
      </div>
    </div>
  );
};

