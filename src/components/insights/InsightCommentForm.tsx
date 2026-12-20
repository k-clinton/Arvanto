"use client";

import type { FormEvent } from "react";

interface InsightCommentFormProps {
  articleTitle: string;
}

export function InsightCommentForm({
  articleTitle,
}: InsightCommentFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Comment on ${articleTitle}`);
    const body = encodeURIComponent(
      `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("comment")}`,
    );

    window.location.href = `mailto:contact@arvanto.com?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Name *
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            className="mt-2 block w-full border border-dark/15 bg-transparent px-3 py-2.5 font-normal outline-none transition-colors focus:border-primary dark:border-white/15"
          />
        </label>
        <label className="block text-sm font-medium">
          Email *
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            className="mt-2 block w-full border border-dark/15 bg-transparent px-3 py-2.5 font-normal outline-none transition-colors focus:border-primary dark:border-white/15"
          />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Comment *
        <textarea
          name="comment"
          rows={5}
          required
          className="mt-2 block w-full resize-y border border-dark/15 bg-transparent px-3 py-2.5 font-normal outline-none transition-colors focus:border-primary dark:border-white/15"
        />
      </label>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-dark px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary dark:bg-white dark:text-dark dark:hover:bg-primary dark:hover:text-white"
        >
          Send comment
        </button>
        <p className="text-xs leading-5 text-dark/55 dark:text-white/55">
          This opens your email app; comments are not published automatically.
        </p>
      </div>
    </form>
  );
}
