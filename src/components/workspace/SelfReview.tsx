'use client';

export default function SelfReview({ rubric }: { rubric: string[] }) {
  return <ul className="list-disc pl-5">{rubric.map((item) => <li key={item}>{item}</li>)}</ul>;
}
