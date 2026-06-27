// Backward-compatibility shim — delegates to AuthContext
import { useAuth } from './AuthContext';
export { AuthProvider as AdminProvider } from './AuthContext';
export function useAdmin() { return useAuth(); }
