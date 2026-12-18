// Fictional, offline training scenarios. No production data, network calls or automated actions.
export type Disposition = 'close' | 'investigate' | 'escalate'
export const DISPOSITIONS: { id: Disposition; label: string }[] = [
  { id: 'close', label: 'Close as benign' },
  { id: 'investigate', label: 'Investigate further' },
  { id: 'escalate', label: 'Escalate for containment review' },
]
export const SOC_CASES: { id: string; title: string; source: string; severity: string; evidence: [string, string][]; answer: Disposition; rationale: string }[] = [
  { id: 'LAB-01', title: 'Unexpected sign-in', source: 'Identity monitoring', severity: 'Medium',
    evidence: [['Signal', 'New location and unfamiliar device'], ['Context', 'MFA succeeded; user confirmation missing'], ['History', 'No related privilege changes or endpoint alerts']],
    answer: 'investigate', rationale: 'Successful MFA alone does not establish legitimacy. Verify the user and correlate device and sign-in history before deciding.' },
  { id: 'LAB-02', title: 'Endpoint malware alert', source: 'Endpoint monitoring', severity: 'High',
    evidence: [['Signal', 'Multiple high-confidence endpoint detections'], ['Context', 'Unapproved process; related suspicious network activity'], ['History', 'No authorized testing window recorded']],
    answer: 'escalate', rationale: 'Corroborating signals justify escalation. Preserve evidence and ask an authorized responder to review containment; do not execute containment automatically.' },
  { id: 'LAB-03', title: 'Scheduled vulnerability scan', source: 'Network monitoring', severity: 'Low',
    evidence: [['Signal', 'Repeated connection attempts from 192.0.2.24'], ['Context', 'Source matches approved scanner inventory'], ['History', 'Change ticket and scheduled window match observed activity']],
    answer: 'close', rationale: 'The approved inventory and matching change record explain the activity. Record the supporting evidence and close this simulated case.' },
]
