import React, { useState, useEffect } from "react";
import { imageListService } from "../services/imageListService";
import "../styles/LibraryPages.css"; 

function LibraryPage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load images from S3 when component mounts
  useEffect(() => {
    loadImages();
    
    // Listen for upload events
    const handleImageUploaded = () => {
      console.log('New image uploaded, reloading library...');
      loadImages();
    };
    
    window.addEventListener('imageUploaded', handleImageUploaded);
    
    return () => {
      window.removeEventListener('imageUploaded', handleImageUploaded);
    };
  }, []);

  const loadImages = async () => {
    try {
      setLoading(true);
      setError('');
      
      console.log('Loading images from S3 via API...');
      
      // Gọi API để lấy danh sách ảnh từ S3
      const result = await imageListService.listImages();
      
      console.log('Images loaded:', result);
      
      if (result.success && result.images) {
        setImages(result.images);
      } else {
        setImages([]);
      }
      
    } catch (err) {
      console.error('Error loading images:', err);
      setError('Failed to load images. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="page-fade">
        <div className="content-wrapper">
          <div className="loading-message">Loading images...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-fade">
        <div className="content-wrapper">
          <div className="error-message">{error}</div>
          <button onClick={loadImages} className="retry-button">Retry</button>
        </div>
      </div>
    );
  }

  return (
<div className="page-fade">
<div className="content-wrapper">
  
  {images.length === 0 ? (
    <div className="no-images-message">
      <p>No images found. Upload some images to see them here!</p>
    </div>
  ) : (
    images.map((image, index) => (
      <div className="news-card" key={image.key || index}>
        <a href={image.url} target="_blank" rel="noopener noreferrer" className="news-card__card-link"></a>
        <img 
          src={image.url} 
          alt={image.title || `Image ${index + 1}`} 
          className="news-card__image"
          onError={(e) => {
            // Prevent infinite loop
            if (e.target.src !== 'https://placehold.co/400x300/333/fff?text=Image+Not+Found') {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/400x300/333/fff?text=Image+Not+Found';
            }
          }}
        />
        <div className="news-card__text-wrapper">
          <h2 className="news-card__title">{image.title || `Image ${index + 1}`}</h2>
          <div className="news-card__post-date">
            {image.date || formatDate(image.uploadDate || new Date())}
          </div>
          <div className="news-card__details-wrapper">
            <p className="news-card__excerpt">
              {image.excerpt || image.description || 'Uploaded image from S3'}
            </p>
            <a href={image.url} target="_blank" rel="noopener noreferrer" className="news-card__read-more">
              View Full Size <i className="fas fa-long-arrow-alt-right"></i>
            </a>
          </div>
        </div>
      </div>
    ))
  )}

</div>
</div>
  );
}

export default LibraryPage;
