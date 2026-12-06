"use client";

import { useState } from "react";
import { Check, CheckCheck, Plus, Trash2, X } from "lucide-react";
import type { AnswerFields } from "@/lib/schemas/question.schema";
import { cn } from "@/lib/utils";

type AnswersEditorProps = {
  value: AnswerFields[];
  onChange: (answers: AnswerFields[]) => void;
  error?: string; 
};


export function AnswersEditor({ value: answers, onChange, error }: AnswersEditorProps) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");

  function addAnswer() {
    const text = draft.trim();
    if (!text) return;
    onChange([...answers, { text, isCorrect: answers.length === 0 }]);
    setDraft("");
  }

  const removeAnswer = (index: number) => onChange(answers.filter((_, i) => i !== index));

  const markCorrect = (index: number) => onChange(answers.map((a, i) => ({ ...a, isCorrect: i === index })));

  const editText = (index: number, text: string) =>
    onChange(answers.map((a, i) => (i === index ? { ...a, text } : a)));

  return (
    <div>
      <div className="flex items-center justify-between bg-gray-200 pl-10 text-xs text-gray-800">
        <span>Body</span>
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="flex h-8 items-center gap-1.5 bg-green-600 px-4 text-white hover:bg-green-700"
        >
          <Plus className="size-3.5" />
          Add Answer
        </button>
      </div>

      <ul className="divide-y divide-gray-100 text-sm">
        {answers.map((answer, index) => (
          <li key={index} className="flex items-center gap-3 pr-2">
            <button
              type="button"
              onClick={() => removeAnswer(index)}
              className="flex size-9 shrink-0 items-center justify-center bg-red-50 text-red-600 hover:bg-red-100"
              aria-label={`Delete answer ${index + 1}`}
            >
              <Trash2 className="size-3.5" />
            </button>

            {/* Inline editing: the answer text is a borderless input */}
            <input
              value={answer.text}
              onChange={(e) => editText(index, e.target.value)}
              className="h-9 flex-1 bg-transparent text-sm outline-none focus:bg-gray-50"
              aria-label={`Answer ${index + 1}`}
            />

            {answer.isCorrect ? (
              <span className="flex items-center gap-1 px-2 text-xs text-green-600">
                <CheckCheck className="size-3.5" />
                Correct Answer
              </span>
            ) : (
              <button
                type="button"
                onClick={() => markCorrect(index)}
                className="flex h-7 items-center gap-1 bg-gray-100 px-2 text-xs text-gray-800 hover:bg-gray-200"
              >
                <Check className="size-3.5" />
                Mark Correct
              </button>
            )}
          </li>
        ))}

        {adding && (
          <li className="flex items-center gap-3 bg-green-50 p-2">
            <button
              type="button"
              onClick={() => {
                setAdding(false);
                setDraft("");
              }}
              className="flex size-6 shrink-0 items-center justify-center rounded-full border border-green-600 text-green-600"
              aria-label="Cancel"
            >
              <X className="size-3" />
            </button>
            <input
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addAnswer();
                }
              }}
              placeholder="Enter answer body"
              className="h-9 flex-1 border border-green-600 bg-white px-3 text-sm outline-none placeholder:text-gray-400"
            />
            <button
              type="button"
              onClick={addAnswer}
              className="flex h-9 items-center gap-1.5 bg-green-600 px-5 text-xs text-white hover:bg-green-700"
            >
              <Plus className="size-3.5" />
              Add
            </button>
          </li>
        )}
      </ul>

      {answers.length === 0 && !adding && (
        <p className="py-6 text-center text-xs text-gray-400">No answers yet. Click &quot;Add Answer&quot;.</p>
      )}

      {error && <p className={cn("auth-field-error px-2 pb-2")}>{error}</p>}
    </div>
  );
}