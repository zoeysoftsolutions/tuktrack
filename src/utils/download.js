/**
 * Converts JSON array data and triggers a client-side CSV download.
 * @param {Array<Object>} data - The raw table rows from your queries.
 * @param {Array<string>} headers - Header column names to show at the top row.
 * @param {Array<string>} keys - The object property tracks matching headers (e.g., ['id', 'amount Paid']).
 * @param {string} filename 
 */
export function downloadCSV(data, headers, keys, filename = 'export.csv') {
  if (!data || !data.length) return;

  const csvRows = [];
  
  // 1. Add headers
  csvRows.push(headers.join(','));

  // 2. Map structural row keys escaping commas
  for (const row of data) {
    const values = keys.map(key => {
      // Handle shallow nested objects (like operator.name or rickshaw.plateNumber)
      const val = key.split('.').reduce((obj, prop) => obj?.[prop], row);
      const stringified = val === undefined || val === null ? '' : String(val);
      const escaped = stringified.replace(/"/g, '""');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(','));
  }

  // 3. Initiate client blob transfer
  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename.endsWith('.csv') ? filename : `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}