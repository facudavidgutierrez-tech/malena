import { SHEETS_CSV_URL } from '../constants/config';
import { Article } from '../types/Article';

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (const ch of line) {
    if (ch === '"') { inQuotes = !inQuotes; }
    else if (ch === ',' && !inQuotes) { result.push(current); current = ''; }
    else { current += ch; }
  }
  result.push(current);
  return result;
}

function parseCSV(csv: string): Article[] {
  const lines = csv.trim().split('\n');
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const nameIdx = headers.indexOf('nombre');
  const costoIdx = headers.indexOf('costo');
  const precioIdx = headers.indexOf('precio_venta');
  const provIdx = headers.indexOf('proveedor');

  return lines.slice(1).map((line) => {
    const fields = parseCSVLine(line);
    const clean = (i: number) => (fields[i] ?? '').replace(/^"|"$/g, '').trim();
    return {
      nombre: clean(nameIdx),
      costo: clean(costoIdx),
      precio_venta: clean(precioIdx),
      proveedor: clean(provIdx),
    };
  }).filter((a) => a.nombre !== '');
}

export async function fetchArticles(): Promise<Article[]> {
  const response = await fetch(SHEETS_CSV_URL);
  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}`);
  }
  const text = await response.text();
  return parseCSV(text);
}
