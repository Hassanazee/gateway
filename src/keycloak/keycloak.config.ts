import {
  KeycloakConnectOptions,
  PolicyEnforcementMode,
  TokenValidation,
} from 'nest-keycloak-connect';

export const keycloakConfig: KeycloakConnectOptions = {
  authServerUrl: 'http://localhost:8080', // Keycloak base URL
  realm: 'omni-realm',                     // Your Keycloak realm
  clientId: 'omni-gateway',                     // Your Keycloak client ID
  secret: 'Dwum6k600hvCL2ukfIvgp0OmOiYKJ1tf',            // From Keycloak client credentials tab
  policyEnforcement: PolicyEnforcementMode.PERMISSIVE, // Allow routes without decorator
  tokenValidation: TokenValidation.ONLINE, // Validate token with Keycloak
};
