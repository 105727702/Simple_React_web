import React, { useState, useRef } from 'react';
import { imageUploadService } from '../services/imageUploadService';
import '../styles/UploadPage.css';

const UploadPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedUrl, setUploadedUrl] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    
    if (!file) return;

    // Reset states
    setError('');
    setSuccess('');
    setUploadedUrl('');
    
    // Validate file
    const validation = imageUploadService.validateFile(file, 10);
    if (!validation.isValid) {
      setError(validation.error);
      setSelectedFile(null);
      setPreviewUrl('');
      return;
    }

    // Set selected file and create preview
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');
    setUploadProgress(0);

    try {
      // Simulate progress (since presigned URL upload doesn't provide progress)
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const result = await imageUploadService.uploadImage(selectedFile, 'user123');
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      setUploadedUrl(result.fileUrl);
      setSuccess(`Image uploaded successfully! File: ${result.fileName}. Go to Library to see it!`);
      console.log('Upload result:', result);
      
      // Optional: Emit event để notify Library page cần reload
      window.dispatchEvent(new CustomEvent('imageUploaded', { detail: result }));

    } catch (err) {
      setError(err.message || 'Upload failed. Please try again.');
      console.error('Upload error:', err);
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress(0), 2000);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setUploadedUrl('');
    setError('');
    setSuccess('');
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const file = e.dataTransfer.files[0];
    if (file) {
      // Create a fake event object for handleFileSelect
      handleFileSelect({ target: { files: [file] } });
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-container">
        <h1 className="upload-title">Upload Image to S3</h1>
        <p className="upload-subtitle">Test your API Gateway + Lambda + S3 integration</p>

        {/* Upload Area */}
        <div 
          className={`upload-area ${selectedFile ? 'has-file' : ''}`}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          {!previewUrl ? (
            <div className="upload-placeholder">
              <div className="upload-icon">📁</div>
              <p className="upload-text">Drag & drop an image here</p>
              <p className="upload-or">or</p>
              <label className="upload-button">
                Choose File
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  disabled={uploading}
                  style={{ display: 'none' }}
                />
              </label>
              <p className="upload-info">Maximum file size: 10MB</p>
            </div>
          ) : (
            <div className="preview-container">
              <img src={previewUrl} alt="Preview" className="preview-image" />
              <div className="preview-info">
                <p className="file-name">📄 {selectedFile.name}</p>
                <p className="file-size">
                  Size: {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        {uploading && (
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="progress-text">{uploadProgress}%</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="button-group">
          <button
            className="btn btn-upload"
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
          >
            {uploading ? 'Uploading...' : '📤 Upload to S3'}
          </button>
          <button
            className="btn btn-reset"
            onClick={handleReset}
            disabled={uploading}
          >
            🔄 Reset
          </button>
        </div>

        {/* Messages */}
        {error && (
          <div className="message message-error">
            ❌ {error}
          </div>
        )}

        {success && (
          <div className="message message-success">
            ✅ {success}
          </div>
        )}

        {/* Uploaded Image Display */}
        {uploadedUrl && (
          <div className="uploaded-result">
            <h3>Uploaded Image:</h3>
            <img src={uploadedUrl} alt="Uploaded" className="uploaded-image" />
            <div className="url-container">
              <p className="url-label">Image URL:</p>
              <input 
                type="text" 
                value={uploadedUrl} 
                readOnly 
                className="url-input"
                onClick={(e) => e.target.select()}
              />
              <button 
                className="btn-copy"
                onClick={() => {
                  navigator.clipboard.writeText(uploadedUrl);
                  alert('URL copied to clipboard!');
                }}
              >
                📋 Copy
              </button>
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="info-section">
          <h3>ℹ️ How it works:</h3>
          <ol>
            <li>Select an image file (max 10MB)</li>
            <li>Click "Upload to S3" button</li>
            <li>Lambda generates presigned URL via API Gateway</li>
            <li>Image uploads directly to S3 bucket: <strong>rawpicture-myweb</strong></li>
            <li>View your uploaded image!</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
