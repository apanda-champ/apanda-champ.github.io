import { getCollection } from 'astro:content';

/** Published projects, lowest `order` first. */
export async function getProjects() {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Published papers, lowest `order` first. */
export async function getPublications() {
  const entries = await getCollection('publications', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Published notes, newest first. */
export async function getNotes() {
  const entries = await getCollection('notes', ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "12 Nov 2026" */
export function formatDate(date: Date): string {
  return dateFormat.format(date);
}
