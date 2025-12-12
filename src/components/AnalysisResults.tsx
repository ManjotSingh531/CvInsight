import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Download, AlertCircle, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AnalysisResultsProps {
  results: {
    atsScore: number;
    overallRating: number;
    shortlistingChance: number;
    missingKeywords: string[];
    errors: string[];
    feedback: string[];
  };
  onDownload: () => void;
}

const ScoreCard = ({ 
  title, 
  score, 
  description 
}: { 
  title: string; 
  score: number; 
  description: string;
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return "bg-success";
    if (score >= 60) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-end gap-2">
          <span className={`text-4xl font-bold ${getScoreColor(score)}`}>
            {score}
          </span>
          <span className="text-muted-foreground mb-1">/100</span>
        </div>
        <Progress value={score} className="h-3" />
      </CardContent>
    </Card>
  );
};

export const AnalysisResults = ({ results, onDownload }: AnalysisResultsProps) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Analysis Results</h2>
          <p className="text-muted-foreground mt-1">
            Comprehensive insights about your resume
          </p>
        </div>
        <Button onClick={onDownload} variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Download Report
        </Button>
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ScoreCard
          title="ATS Compatibility"
          score={results.atsScore}
          description="Application Tracking System score"
        />
        <ScoreCard
          title="Overall Rating"
          score={results.overallRating}
          description="General resume quality"
        />
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Shortlisting Chance</CardTitle>
            <CardDescription>Probability of getting shortlisted</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-end gap-2">
              <span className={`text-4xl font-bold ${
                results.shortlistingChance >= 70 ? "text-success" : 
                results.shortlistingChance >= 50 ? "text-warning" : "text-destructive"
              }`}>
                {results.shortlistingChance}%
              </span>
            </div>
            <Progress value={results.shortlistingChance} className="h-3" />
          </CardContent>
        </Card>
      </div>

      {/* Missing Keywords */}
      {results.missingKeywords.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-warning" />
              <CardTitle>Missing Keywords</CardTitle>
            </div>
            <CardDescription>
              Important keywords from the job description not found in your resume
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {results.missingKeywords.map((keyword, index) => (
                <Badge key={index} variant="outline" className="text-sm">
                  {keyword}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Errors and Issues */}
      {results.errors.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <XCircle className="w-5 h-5 text-destructive" />
              <CardTitle>Issues Detected</CardTitle>
            </div>
            <CardDescription>
              Problems that need immediate attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {results.errors.map((error, index) => (
                <li key={index} className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{error}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Actionable Feedback */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-success" />
            <CardTitle>Actionable Recommendations</CardTitle>
          </div>
          <CardDescription>
            Specific improvements to enhance your resume
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {results.feedback.map((item, index) => (
              <li key={index} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-primary">{index + 1}</span>
                </div>
                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

