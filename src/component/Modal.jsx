function Modal({ children, onClose }) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-lg p-4 w-full max-w-sm mx-4"
      >
        {children}
      </div>
    </div>
  )
}

export default Modal