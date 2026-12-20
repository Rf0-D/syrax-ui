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

let requestConfig:
  ServerRequestConfig | undefined;

export function configureServerRequests(
  config: ServerRequestConfig
): ServerRequestManager {
  requestConfig = { ...config };
  requestManager =
    createServerRequestManager(requestConfig);

  return requestManager;
}

export function getServerRequestManager():
  ServerRequestManager {
  return requestManager ??
    createServerRequestManager();
}

/** Returns the optional shared config without creating global credentials. */
export function getServerRequestConfig():
  Readonly<ServerRequestConfig> | undefined {
  return requestConfig;
}
