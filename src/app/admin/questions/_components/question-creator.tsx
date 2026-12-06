"use client";

import { useState } from "react";
import { BulkQuestionForm } from "./bulk-question-form";
import { QuestionForm } from "./question-form";

type QuestionCreatorProps = {
  exams: { id: string; title: string }[];
  defaultExamId?: string;
};

// "Create New Question" page

export function QuestionCreator({ exams, defaultExamId }: QuestionCreatorProps) {
  const [bulk, setBulk] = useState(false);
  const toggle = () => setBulk((b) => !b);

  return bulk ? (
    <BulkQuestionForm exams={exams} defaultExamId={defaultExamId} onToggleBulk={toggle} />
  ) : (
    <QuestionForm exams={exams} defaultExamId={defaultExamId} onToggleBulk={toggle} />
  );
}