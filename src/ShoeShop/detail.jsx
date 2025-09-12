export default function Detail(props) {
  // don't render if not open or missing data
  if (!props.openModal || !props.dataShoe) return null;

  const shoe = props.dataShoe;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        // close when clicking backdrop
        if (e.target === e.currentTarget) props.onClose && props.onClose();
      }}
    >
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full mx-auto overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2 p-6 flex items-center justify-center bg-gray-50">
            <img
              src={shoe.image}
              alt={shoe.name}
              className="w-48 h-48 object-contain"
              onError={(e) =>
                (e.currentTarget.src =
                  "https://via.placeholder.com/200?text=No+Image")
              }
            />
          </div>
          <div className="md:w-1/2 p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {shoe.name}
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  {shoe.tagline || ""}
                </p>
              </div>
              <button
                aria-label="Close detail"
                className="text-gray-400 hover:text-gray-700"
                onClick={props.onClose}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>

            <div className="mt-4">
              <div className="inline-flex items-center gap-3">
                <span className="text-xl font-semibold text-gray-900">
                  ${shoe.price}
                </span>
                <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded">
                  Còn: {shoe.quantity ?? 0}
                </span>
              </div>

              <div className="mt-4 text-gray-700 space-y-3">
                {shoe.shortDescription && <p>{shoe.shortDescription}</p>}
                {shoe.description && (
                  <p className="text-sm text-gray-600">{shoe.description}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
