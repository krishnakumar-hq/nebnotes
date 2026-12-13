import { notFound } from 'next/navigation';
import MathRenderingTestClient from './MathRenderingTestClient';

export default function MathRenderingTestPage() {
  if (process.env.NODE_ENV !== 'development') notFound();
  return <MathRenderingTestClient />;
}
