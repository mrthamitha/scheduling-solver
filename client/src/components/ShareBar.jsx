/**
 * components/ShareBar.jsx
 *
 * Saves the input and result through POST /api/solutions.
 * The returned ID is used to create a link that can be copied.
 */

import { useEffect, useState } from 'react';
import { saveSolution } from '../api.js';

export default function ShareBar({ lastInput, result }) {
  const [shareId, setShareId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

    // Clear the previous share link when the input or result changes.
  useEffect(() => {
    setShareId(null);
  }, [lastInput, result]);

    // Hide the share bar when there is no result.
  if (!result) return null;

  const shareLink = shareId ? `${window.location.origin}/s/${shareId}` : '';

  async function handleShareClick() {
    setSaving(true);
    setError('');
    try {
      const { id } = await saveSolution({ input: lastInput, result });
      setShareId(id);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
            setTimeout(() => setCopied(false), 2000); // Reset the copy message after 2 seconds
    } catch {
            setCopied(false); // The link remains in the input if copying fails
    }
  }

  return (
    <div className="share-bar">
      {!shareId ? (
        <button type="button" className="btn-ghost" onClick={handleShareClick} disabled={saving}>
          {saving ? 'Saving…' : 'Save & share this solution'}
        </button>
      ) : (
        <>
          <span className="share-label">Share link:</span>
          <input className="share-link" readOnly value={shareLink} onFocus={(e) => e.target.select()} />
          <button type="button" className="btn-primary" onClick={handleCopy}>
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </>
      )}
      {error && <span className="share-error">{error}</span>}
    </div>
  );
}