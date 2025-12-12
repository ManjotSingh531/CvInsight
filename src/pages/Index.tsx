import { useState, useRef } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ResumeShowcase } from "@/components/ResumeShowcase";
import { AboutSection } from "@/components/AboutSection";
import { AnalysisForm } from "@/components/AnalysisForm";
import { AnalysisResults } from "@/components/AnalysisResults";
import { ContactSection } from "@/components/ContactSection";
import { toast } from "sonner";
import { jsPDF } from "jspdf";

type AnalysisData = {
  atsScore: number;
  overallRating: number;
  shortlistingChance: number;
  missingKeywords: string[];
  errors: string[];
  feedback: string[];
};

const Index = () => {
  const [showAnalysisForm, setShowAnalysisForm] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisData | null>(null);
  
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (section: string) => {
    if (section === "home") {
      // Reset everything and go back to home page
      setShowAnalysisForm(false);
      setResults(null);
      setIsAnalyzing(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    
    const refs: { [key: string]: React.RefObject<HTMLDivElement> } = {
      home: heroRef,
      about: aboutRef,
      contact: contactRef,
    };
    
    // If we're on analysis page, go home first then scroll
    if (showAnalysisForm || results) {
      setShowAnalysisForm(false);
      setResults(null);
      setTimeout(() => {
        refs[section]?.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      refs[section]?.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleUploadClick = () => {
    setShowAnalysisForm(true);
    // Smooth scroll to form
    setTimeout(() => {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }, 100);
  };

  const handleAnalyze = async (file: File, jobDescription: string) => {
    setIsAnalyzing(true);
    toast.info("Analyzing your resume...");

    // Simulate analysis (in production, this would call your AI backend)
    setTimeout(() => {
      // Mock results for demonstration
      const mockResults: AnalysisData = {
        atsScore: 78,
        overallRating: 82,
        shortlistingChance: 75,
        missingKeywords: [
          "Machine Learning",
          "Data Analysis",
          "Python",
          "SQL",
          "Cloud Computing",
          "Agile Methodology"
        ],
        errors: [
          "Resume lacks quantifiable achievements in work experience section",
          "No clear summary or objective statement at the top",
          "Inconsistent date formatting across different sections",
          "Missing specific metrics to demonstrate impact (e.g., 'increased sales by X%')"
        ],
        feedback: [
          "Add a professional summary at the top highlighting 3-4 key strengths that match the job description",
          "Include the missing keywords naturally throughout your experience and skills sections, particularly 'Machine Learning' and 'Data Analysis'",
          "Quantify your achievements with specific numbers, percentages, or metrics wherever possible",
          "Ensure consistent formatting for dates (e.g., 'Jan 2020 - Dec 2022' throughout)",
          "Add a dedicated technical skills section that prominently features Python, SQL, and Cloud Computing",
          "Tailor your work experience bullets to emphasize relevant Agile methodology experience",
          "Consider adding relevant certifications or courses that match the job requirements",
          "Use action verbs at the start of each bullet point (e.g., 'Developed', 'Implemented', 'Led')"
        ]
      };

      setResults(mockResults);
      setIsAnalyzing(false);
      toast.success("Analysis complete!");
      
      // Scroll to results
      setTimeout(() => {
        const resultsElement = document.getElementById("results");
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }, 3000);
  };

  const handleDownload = () => {
    if (!results) return;

    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      const maxWidth = pageWidth - 2 * margin;
      let yPos = 20;

      // Title
      doc.setFontSize(24);
      doc.setTextColor(33, 150, 243);
      doc.text("CVInsight Analysis Report", margin, yPos);
      yPos += 15;

      // Date
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, margin, yPos);
      yPos += 15;

      // Scores Section
      doc.setFontSize(16);
      doc.setTextColor(0, 0, 0);
      doc.text("SCORES", margin, yPos);
      yPos += 10;

      doc.setFontSize(12);
      doc.setTextColor(60, 60, 60);
      doc.text(`ATS Compatibility: ${results.atsScore}/100`, margin, yPos);
      yPos += 7;
      doc.text(`Overall Rating: ${results.overallRating}/100`, margin, yPos);
      yPos += 7;
      doc.text(`Shortlisting Chance: ${results.shortlistingChance}%`, margin, yPos);
      yPos += 15;

      // Missing Keywords Section
      doc.setFontSize(16);
      doc.setTextColor(0, 0, 0);
      doc.text("MISSING KEYWORDS", margin, yPos);
      yPos += 10;

      doc.setFontSize(11);
      doc.setTextColor(60, 60, 60);
      results.missingKeywords.forEach((keyword) => {
        if (yPos > 270) {
          doc.addPage();
          yPos = 20;
        }
        doc.text(`• ${keyword}`, margin + 5, yPos);
        yPos += 6;
      });
      yPos += 10;

      // Issues Detected Section
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      doc.setFontSize(16);
      doc.setTextColor(0, 0, 0);
      doc.text("ISSUES DETECTED", margin, yPos);
      yPos += 10;

      doc.setFontSize(11);
      doc.setTextColor(60, 60, 60);
      results.errors.forEach((error, index) => {
        if (yPos > 270) {
          doc.addPage();
          yPos = 20;
        }
        const lines = doc.splitTextToSize(`${index + 1}. ${error}`, maxWidth - 5);
        doc.text(lines, margin + 5, yPos);
        yPos += lines.length * 6 + 3;
      });
      yPos += 10;

      // Recommendations Section
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      doc.setFontSize(16);
      doc.setTextColor(0, 0, 0);
      doc.text("RECOMMENDATIONS", margin, yPos);
      yPos += 10;

      doc.setFontSize(11);
      doc.setTextColor(60, 60, 60);
      results.feedback.forEach((item, index) => {
        if (yPos > 260) {
          doc.addPage();
          yPos = 20;
        }
        const lines = doc.splitTextToSize(`${index + 1}. ${item}`, maxWidth - 5);
        doc.text(lines, margin + 5, yPos);
        yPos += lines.length * 6 + 5;
      });

      // Footer
      const totalPages = doc.internal.pages.length - 1;
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(9);
        doc.setTextColor(150, 150, 150);
        doc.text(
          "Generated by CVInsight | Contact: rahuljhaofficial777@gmail.com",
          pageWidth / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: "center" }
        );
      }

      // Save the PDF
      doc.save(`cvinsight-analysis-${Date.now()}.pdf`);
      toast.success("PDF report downloaded!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to generate PDF. Please try again.");
    }
  };

  return (
    <div className="min-h-screen">
      <Header onNavigate={handleNavigate} />
      
      {/* Hero Section */}
      {!showAnalysisForm && (
        <>
          <div ref={heroRef}>
            <Hero onUploadClick={handleUploadClick} />
          </div>
          <ResumeShowcase />
          <div ref={aboutRef}>
            <AboutSection />
          </div>
        </>
      )}

      {/* Analysis Form */}
      {showAnalysisForm && !results && (
        <div className="pt-8">
          <AnalysisForm onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        </div>
      )}

      {/* Results Section */}
      {results && (
        <div id="results" className="max-w-6xl mx-auto px-4 py-12">
          <AnalysisResults results={results} onDownload={handleDownload} />
          
          <div className="mt-12 text-center">
            <button
              onClick={() => {
                setResults(null);
                setShowAnalysisForm(true);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="text-primary hover:text-primary/80 font-medium underline underline-offset-4"
            >
              Analyze Another Resume
            </button>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <div ref={contactRef}>
        <ContactSection />
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-muted-foreground border-t">
        <p>© 2025 CVInsight. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;

