const DEVELOPMENT_API_URL = 'http://localhost:5000/api/v1/';

const PRODUCTION_API_URL = 'https://nirakarsatguru.org/api/v1/';

export const API_BASE_URL = __DEV__
  ? DEVELOPMENT_API_URL
  : PRODUCTION_API_URL;