import { notFound } from 'next/navigation';
import BossSession from '@/components/workspace/BossSession';
import { LEVELS, isLevelId } from '@/data/curriculum';

export const dynamicParams = false;

export function generateStaticParams() {
  return LEVELS.map((level) => ({ id: level.id }));
}

export default async function BossPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isLevelId(id)) notFound();
  return <BossSession id={id} />;
}
