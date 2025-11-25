import { cognitoConfig } from '../config/cognito.jsx';

// Service để xử lý authentication với AWS Cognito
class AuthService {
  constructor() {
    this.userPoolId = cognitoConfig.userPoolId;
    this.clientId = cognitoConfig.userPoolWebClientId;
    this.region = cognitoConfig.region;
    this.endpoint = `https://cognito-idp.${this.region}.amazonaws.com/`;
  }

  // Hàm tính toán SECRET_HASH nếu App Client có secret
  async generateSecretHash(username) {
    // Nếu App Client của bạn có App client secret, uncomment code này
    // const message = username + this.clientId;
    // const secret = 'YOUR_APP_CLIENT_SECRET'; // Lấy từ AWS Console
    // const encoder = new TextEncoder();
    // const key = await crypto.subtle.importKey(
    //   'raw',
    //   encoder.encode(secret),
    //   { name: 'HMAC', hash: 'SHA-256' },
    //   false,
    //   ['sign']
    // );
    // const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
    // return btoa(String.fromCharCode(...new Uint8Array(signature)));
    return null;
  }

  // Login user với email và password
  async signIn(email, password) {
    const params = {
      AuthFlow: 'USER_PASSWORD_AUTH',
      ClientId: this.clientId,
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
      },
    };

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-amz-json-1.1',
          'X-Amz-Target': 'AWSCognitoIdentityProviderService.InitiateAuth',
        },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Lưu tokens vào localStorage
      if (data.AuthenticationResult) {
        localStorage.setItem('idToken', data.AuthenticationResult.IdToken);
        localStorage.setItem('accessToken', data.AuthenticationResult.AccessToken);
        localStorage.setItem('refreshToken', data.AuthenticationResult.RefreshToken);
        return {
          success: true,
          user: this.parseJwt(data.AuthenticationResult.IdToken),
        };
      }

      return data;
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  }

  // Sign up user mới
  async signUp(email, password, name) {
    const params = {
      ClientId: this.clientId,
      Username: email,
      Password: password,
      UserAttributes: [
        {
          Name: 'email',
          Value: email,
        },
        {
          Name: 'name',
          Value: name,
        },
      ],
    };

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-amz-json-1.1',
          'X-Amz-Target': 'AWSCognitoIdentityProviderService.SignUp',
        },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Sign up failed');
      }

      return data;
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    }
  }

  // Confirm sign up với verification code
  async confirmSignUp(email, code) {
    const params = {
      ClientId: this.clientId,
      Username: email,
      ConfirmationCode: code,
    };

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-amz-json-1.1',
          'X-Amz-Target': 'AWSCognitoIdentityProviderService.ConfirmSignUp',
        },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Confirmation failed');
      }

      return data;
    } catch (error) {
      console.error('Confirm sign up error:', error);
      throw error;
    }
  }

  // Forgot password
  async forgotPassword(email) {
    const params = {
      ClientId: this.clientId,
      Username: email,
    };

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-amz-json-1.1',
          'X-Amz-Target': 'AWSCognitoIdentityProviderService.ForgotPassword',
        },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Forgot password failed');
      }

      return data;
    } catch (error) {
      console.error('Forgot password error:', error);
      throw error;
    }
  }

  // Confirm forgot password với code
  async confirmForgotPassword(email, code, newPassword) {
    const params = {
      ClientId: this.clientId,
      Username: email,
      ConfirmationCode: code,
      Password: newPassword,
    };

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-amz-json-1.1',
          'X-Amz-Target': 'AWSCognitoIdentityProviderService.ConfirmForgotPassword',
        },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Password reset failed');
      }

      return data;
    } catch (error) {
      console.error('Confirm forgot password error:', error);
      throw error;
    }
  }

  // Sign out
  signOut() {
    localStorage.removeItem('idToken');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  // Get current user
  getCurrentUser() {
    const token = localStorage.getItem('idToken');
    if (!token) return null;
    return this.parseJwt(token);
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('idToken');
  }

  // Parse JWT token
  parseJwt(token) {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error parsing JWT:', error);
      return null;
    }
  }
}

export default new AuthService();
