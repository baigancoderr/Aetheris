import Modal from './Modal';
import GoldButton from './GoldButton';

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmVariant = 'primary',
  loading = false,
  children,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-md">
      {description && <p className="text-sm text-[#D1D5DB] leading-relaxed">{description}</p>}
      {children && <div className="mt-4">{children}</div>}
      <div className="mt-6 flex items-center justify-end gap-3">
        <GoldButton variant="outline" onClick={onClose} disabled={loading}>
          {cancelLabel}
        </GoldButton>
        <GoldButton variant={confirmVariant} onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </GoldButton>
      </div>
    </Modal>
  );
}
