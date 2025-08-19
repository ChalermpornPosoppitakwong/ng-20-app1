export const environment = {
  production: true,
  apiUrl: 'https://api.budgetprep.ktb.co.th/api',
  appName: 'Budget Prep. Tool',
  version: '1.0.0',
  features: {
    enableLogging: false,
    enableAnalytics: true,
    enableDebugMode: false
  },
  auth: {
    tokenKey: 'auth_token',
    refreshTokenKey: 'refresh_token',
    tokenExpiryKey: 'token_expiry'
  }
};
