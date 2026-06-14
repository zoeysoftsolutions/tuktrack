/**
 * Isolates a specific DOM element element via ID and prints it natively.
 * @param {string} elementId - The wrapper ID containing report/invoice data.
 * @param {string} reportTitle - Updates document header metadata title during generation.
 */
export function printReportSection(elementId, reportTitle = 'Fleet Report') {
  const printElement = document.getElementById(elementId);
  if (!printElement) return;

  const originalTitle = document.title;
  document.title = reportTitle;

  // Create clean targeted print container layer styling rules injection
  const style = document.createElement('style');
  style.innerHTML = `
    @media print {
      body * { visibility: hidden; background: transparent !important; color: #000 !important; }
      #${elementId}, #${elementId} * { visibility: visible; }
      #${elementId} { position: absolute; left: 0; top: 0; width: 100%; }
      .no-print { display: none !important; }
    }
  `;
  document.head.appendChild(style);

  window.print();

  // Teardown injected structures cleanly to preserve UI reactive states
  document.head.removeChild(style);
  document.title = originalTitle;
}