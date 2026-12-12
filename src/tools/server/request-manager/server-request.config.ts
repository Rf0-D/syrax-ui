import "server-only";

import {
  createServerRequestManager,
} from "./server-request-manager.js";

import type {
  ServerRequestConfig,
  ServerRequestManager,
} from "./server-request.types.js";

let requestManager:
  ServerRequestManager | undefined;

export function configureServerRequests(
  config: ServerRequestConfig
): ServerRequestManager {
  requestManager =
    createServerRequestManager(config);

  return requestManager;
}

export function getServerRequestManager():
  ServerRequestManager {
  if (!requestManager) {
    throw new Error(
      "Syrax ServerRequestManager is not configured. " +
      "Call configureServerRequests before using server tools."
    );
  }

  return requestManager;
}