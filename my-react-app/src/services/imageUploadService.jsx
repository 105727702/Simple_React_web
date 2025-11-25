import axios from 'axios';

// Thay YOUR_API_GATEWAY_URL bằng URL thực tế của bạn
const API_GATEWAY_URL = 'https://vqj71ste49.execute-api.us-east-1.amazonaws.com/test';

export const imageUploadService = {
  /**
   * Upload ảnh sử dụng presigned URL
   * @param {File} file - File ảnh cần upload
   * @param {string} userId - ID của user (optional)
   * @returns {Promise} - Promise với kết quả upload
   */
  uploadImage: async (file, userId = 'anonymous') => {
    try {
      // Bước 1: Gọi API Gateway để lấy presigned URL
      console.log('Requesting presigned URL...');
      const response = await axios.post(API_GATEWAY_URL, {
        fileName: file.name,
        contentType: file.type,
        userId: userId
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log('Full response:', response.data);

      // API Gateway có thể trả về Lambda response wrapper hoặc direct body
      let responseData;
      if (response.data.body && typeof response.data.body === 'string') {
        // Lambda response wrapper (có statusCode, headers, body)
        responseData = JSON.parse(response.data.body);
      } else if (response.data.data) {
        // Direct response
        responseData = response.data;
      } else {
        // Fallback
        responseData = response.data;
      }

      console.log('Parsed data:', responseData);

      const { uploadUrl, fileUrl, key } = responseData.data || responseData;
      console.log('Presigned URL received:', uploadUrl);

      // Bước 2: Upload file trực tiếp lên S3 sử dụng presigned URL
      console.log('Uploading to S3...');
      await axios.put(uploadUrl, file, {
        headers: {
          'Content-Type': file.type
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          console.log(`Upload progress: ${percentCompleted}%`);
        }
      });

      console.log('Upload successful!');
      return {
        success: true,
        fileUrl,
        key,
        fileName: file.name
      };

    } catch (error) {
      console.error('Upload error:', error);
      
      if (error.response) {
        // Server responded with error
        throw new Error(error.response.data?.message || error.response.data?.error || 'Upload failed');
      } else if (error.request) {
        // Request was made but no response
        throw new Error('No response from server. Please check your network connection.');
      } else {
        // Something else happened
        throw new Error(error.message || 'Upload failed');
      }
    }
  },

  /**
   * Validate file trước khi upload
   * @param {File} file 
   * @param {number} maxSizeMB - Kích thước tối đa (MB)
   * @returns {Object} - {isValid: boolean, error: string}
   */
  validateFile: (file, maxSizeMB = 10) => {
    if (!file) {
      return { isValid: false, error: 'No file selected' };
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
      return { isValid: false, error: 'Please select an image file (jpg, png, gif, etc.)' };
    }

    // Check file size
    const maxSize = maxSizeMB * 1024 * 1024;
    if (file.size > maxSize) {
      return { isValid: false, error: `File size must be less than ${maxSizeMB}MB` };
    }

    return { isValid: true, error: null };
  }
};

export default imageUploadService;
