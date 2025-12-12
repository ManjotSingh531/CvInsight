import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FileUpload } from "./FileUpload";
import { Loader2, Sparkles } from "lucide-react";

interface AnalysisFormProps {
  onAnalyze: (file: File, jobDescription: string) => void;
  isAnalyzing: boolean;
}

export const AnalysisForm = ({ onAnalyze, isAnalyzing }: AnalysisFormProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");

  const handleAnalyze = () => {
    if (selectedFile && jobDescription.trim()) {
      onAnalyze(selectedFile, jobDescription);
    }
  };

  const canAnalyze = selectedFile && jobDescription.trim().length > 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Analyze Your Resume</h2>
        <p className="text-muted-foreground">
          Upload your resume and provide the job description to get detailed insights
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Step 1: Upload Resume</CardTitle>
          <CardDescription>
            Upload your resume in PDF, Word, or image format
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FileUpload
            onFileSelect={setSelectedFile}
            selectedFile={selectedFile}
            onRemove={() => setSelectedFile(null)}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Step 2: Job Description</CardTitle>
          <CardDescription>
            Paste the job description or requirements you're targeting
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Paste the job description here... Include key requirements, skills, and qualifications."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="min-h-[200px] resize-none"
          />
          <p className="text-sm text-muted-foreground mt-2">
            {jobDescription.length} characters
          </p>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button
          variant="hero"
          size="lg"
          onClick={handleAnalyze}
          disabled={!canAnalyze || isAnalyzing}
          className="w-full sm:w-auto min-w-[200px]"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Analyze Resume
            </>
          )}
        </Button>
      </div>

      {!canAnalyze && (
        <p className="text-center text-sm text-muted-foreground">
          Please upload your resume and provide a job description to continue
        </p>
      )}
    </div>
  );
};

