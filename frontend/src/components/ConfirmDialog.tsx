import { useState } from 'react';
import Modal from './Modal';

interface Props {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => Promise<void>;
  onClose: () => void;
}

export default function ConfirmDialog({ title, message, confirmLabel, onConfirm, onClose }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    try {
      await onConfirm();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Aktion fehlgeschlagen.');
      setBusy(false);
    }
  }

  return (
    <Modal title={title} onClose={onClose} width={440}>
      <p className="confirm-text">{message}</p>
      {error && <p className="banner banner-error">{error}</p>}
      <div className="dialog-actions">
        <button className="btn btn-ghost" onClick={onClose}>
          Abbrechen
        </button>
        <button className="btn btn-danger" onClick={() => void run()} disabled={busy}>
          {busy ? 'Bitte warten …' : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
