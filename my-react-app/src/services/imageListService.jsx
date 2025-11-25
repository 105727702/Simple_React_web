import axios from 'axios';

// API Gateway URL để list images
// Sử dụng resource /ListImagesFromS3 với method GET
const API_GATEWAY_LIST_URL = 'https://vqj71ste49.execute-api.us-east-1.amazonaws.com/test/ListImagesFromS3';

export const imageListService = {
  /**
   * Lấy danh sách tất cả ảnh từ S3
   * @param {string} userId - ID của user (optional)
   * @returns {Promise} - Promise với danh sách ảnh
   */
  listImages: async (userId = null) => {
    try {
      console.log('Fetching images from S3...');
      
      // Gọi API Gateway để list images
      const params = {};
      if (userId) {
        params.userId = userId;
      }
      
      const response = await axios.get(API_GATEWAY_LIST_URL, {
        params,
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log('List response:', response.data);

      // Parse response
      let responseData;
      if (response.data.body && typeof response.data.body === 'string') {
        responseData = JSON.parse(response.data.body);
      } else {
        responseData = response.data;
      }

      const images = responseData.data?.images || [];
      
      return {
        success: true,
        images: images,
        count: images.length
      };

    } catch (error) {
      console.error('Error fetching images:', error);
      
      // Nếu API chưa sẵn sàng, return empty array thay vì throw error
      if (error.response?.status === 404) {
        console.log('List API not configured yet, returning empty array');
        return {
          success: true,
          images: [],
          count: 0
        };
      }
      
      throw new Error(error.message || 'Failed to fetch images');
    }
  },

  /**
   * Tạo public URL cho ảnh trong S3
   * @param {string} key - S3 key của ảnh
   * @param {string} bucket - S3 bucket name
   * @returns {string} - Public URL
   */
  getImageUrl: (key, bucket = 'rawpicture-myweb') => {
    return `https://${bucket}.s3.amazonaws.com/${key}`;
  }
};
