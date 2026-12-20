export const fallbackFeatured = [
  { id: 1, name: 'Indoor fine-pitch wall', category: 'Indoor', pitch: 'P1.5', size: '4 x 2.5 m' },
  { id: 2, name: 'Outdoor billboard', category: 'Outdoor', pitch: 'P6', size: '10 x 5 m' },
  { id: 3, name: 'Stage rental panel', category: 'Rental', pitch: 'P2.9', size: '6 x 3 m' },
  { id: 4, name: 'Retail window display', category: 'Indoor', pitch: 'P2.5', size: '3 x 1.5 m' },
];

export async function getFeatured() {
  const res = await fetch('/api/v1/products/featured/');
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  const data = await res.json();
  return Array.isArray(data) ? data : data.results ?? [];
}
