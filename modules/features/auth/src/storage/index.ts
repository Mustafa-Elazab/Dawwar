import * as ApiTokenLocalStorage from './apiToken';
import * as TokenStorage from './tokens';

export { ApiTokenLocalStorage };
export { TokenStorage };
// Export individual functions with explicit names to avoid conflicts
export {
  getAccessToken,
  getRefreshToken,
  setTokens as setTokensStorage,
  removeTokens as removeTokensStorage,
} from './tokens';
