import { useStore } from '../context/StoreContext.jsx';
import Modal from './Modal.jsx';

// Generic info modal — opened by footer links and other "coming soon"-style links.
export default function InfoModal() {
  const { infoModal, setInfoModal } = useStore();
  return (
    <Modal
      open={!!infoModal}
      onClose={() => setInfoModal(null)}
      title={infoModal?.title || ''}
      size="md"
    >
      <div className="info-body">
        {infoModal?.body}
      </div>
      <style>{`
        .info-body {
          font-family: var(--font-serif);
          font-size: 1.05rem;
          line-height: 1.7;
          color: var(--text-dim);
        }
        .info-body p { margin-bottom: 14px; }
        .info-body p:last-child { margin-bottom: 0; }
      `}</style>
    </Modal>
  );
}
