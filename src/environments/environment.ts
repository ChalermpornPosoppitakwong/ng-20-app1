export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  appName: 'Budget Prep. Tool',
  version: '1.0.0',
  features: {
    enableLogging: true,
    enableAnalytics: false,
    enableDebugMode: true
  },
  auth: {
    tokenKey: 'auth_token',
    refreshTokenKey: 'refresh_token',
    tokenExpiryKey: 'token_expiry'
  }
};
