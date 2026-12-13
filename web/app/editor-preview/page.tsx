import { notFound } from 'next/navigation';
import EditorPreviewClient from './EditorPreviewClient';

export default function EditorPreviewPage() {
  if (process.env.NODE_ENV !== 'development') notFound();
  return <EditorPreviewClient />;
}
