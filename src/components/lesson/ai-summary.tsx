"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { generateLessonSummary } from "@/ai/flows/ai-summary-for-lessons";
import { Loader2, Sparkles } from 'lucide-react';

type AiSummaryProps = {
  lessonContent: string;
};

export default function AiSummary({ lessonContent }: AiSummaryProps) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    try {
      const result = await generateLessonSummary({ lessonContent });
      setSummary(result.summary);
    } catch (error) {
      console.error("Failed to generate summary:", error);
      setSummary("Sorry, we couldn't generate a summary at this time.");
    } finally {
      setIsLoading(false);
    }
  };

  const onOpenChange = (open: boolean) => {
    setIsOpen(open);
    if(open && !summary) {
        handleGenerateSummary();
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="secondary"><Sparkles className="mr-2 h-4 w-4 text-accent" /> AI Summary</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'><Sparkles className="h-5 w-5 text-accent" /> AI Lesson Summary</DialogTitle>
          <DialogDescription>
            Here are the key concepts from this lesson, summarized by AI.
          </DialogDescription>
        </DialogHeader>
        {isLoading ? (
          <div className="flex items-center justify-center h-24">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{summary}</p>
        )}
      </DialogContent>
    </Dialog>
  );
}
