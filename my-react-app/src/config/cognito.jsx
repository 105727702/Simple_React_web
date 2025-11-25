
export const cognitoConfig = {
  region: 'us-east-1', // Thay bằng region của bạn (vd: ap-southeast-1 cho Singapore)
  userPoolId: 'us-east-1_FnlKWnc2o', // User Pool ID từ AWS Console
  userPoolWebClientId: '1ko9aejhesttg0nlj27asuem22', // App Client ID từ AWS Console
};

// URL cho authentication
export const getAuthUrl = () => {
  return `https://cognito-idp.${cognitoConfig.region}.amazonaws.com/`;
};
