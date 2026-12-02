export async function copySource(html: string): Promise<void> {
  await navigator.clipboard.writeText(html)
}
