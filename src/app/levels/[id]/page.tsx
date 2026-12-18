import { notFound } from 'next/navigation';
import LevelSession from '@/components/workspace/LevelSession';
import { LEVELS, isLevelId } from '@/data/curriculum';

export const dynamicParams = false;

export function generateStaticParams() {
  return LEVELS.map((level) => ({ id: level.id }));
}

export default async function LevelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isLevelId(id)) notFound();
  return <LevelSession id={id} />;
}
