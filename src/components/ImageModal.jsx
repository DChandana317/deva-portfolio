import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "../styles/ImageModal.css";

function ImageModal({
  images,
  currentImage,
  setCurrentImage,
  isOpen,
  onClose,
}) {
  if (!isOpen) return null;

  const nextImage = () => {
    setCurrentImage((currentImage + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage(
      (currentImage - 1 + images.length) % images.length
    );
  };

  return (
    <div className="modal-overlay">

      <div className="modal-content">

        <button
          className="close-btn"
          onClick={onClose}
        >
          <FaTimes />
        </button>

        <button
          className="arrow left"
          onClick={prevImage}
        >
          <FaChevronLeft />
        </button>

        <img
          src={images[currentImage]}
          alt="Project Screenshot"
        />

        <button
          className="arrow right"
          onClick={nextImage}
        >
          <FaChevronRight />
        </button>

        <p className="image-counter">
          {currentImage + 1} / {images.length}
        </p>

      </div>

    </div>
  );
}

export default ImageModal;