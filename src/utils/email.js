/**
 * Safely generates structured mailto anchor paths for desktop clients or standard workflows.
 * @param {string} to 
 * @param {string} subject 
 * @param {string} body 
 * @returns {string} Fully encoded URL string path
 */
export function generateMailtoUrl(to, subject, body) {
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Triggers native system windows configured with tailored structural summaries for assets or insurance events.
 * @param {Object} operatorConfig 
 * @param {Object} incidentConfig 
 */
export function openIncidentEmailDraft(operatorConfig, incidentConfig) {
  const subject = `TukTrack Operational Incident Alert: Asset / Incident Reference`;
  const body = `Hi Team,\n\nPlease register the following operational event logs:\n\n` +
    `- Operator Name: ${operatorConfig.name || 'N/A'}\n` +
    `- Incident Date: ${incidentConfig.date || 'N/A'}\n` +
    `- Log Category Type: ${incidentConfig.type || 'General'}\n` +
    `- Scope Assessment Summary: ${incidentConfig.description || ''}\n\n` +
    `Best regards,\nOperations Desk Management Summary Grid`;

  const targetUrl = generateMailtoUrl('operations@tuktrack.example.com', subject, body);
  window.location.href = targetUrl;
}