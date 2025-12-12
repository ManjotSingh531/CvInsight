import { Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const ContactSection = () => {
  return (
    <section className="py-16 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold mb-2">Need Help?</h2>
                <p className="text-muted-foreground">
                  Have questions or feedback? We'd love to hear from you.
                </p>
              </div>
              <a
                href="mailto:rahuljhaofficial777@gmail.com"
                className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
              >
                <Mail className="w-5 h-5" />
                rahuljhaofficial777@gmail.com
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

