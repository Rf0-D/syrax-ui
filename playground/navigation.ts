import { useEffect, useState } from "react";

export const routes = {
  home: "/",
  introduction: "/introduction",
  installation: "/installation",
  theming: "/theming",
  button: "/components/button",
  input: "/components/input",
  card: "/components/card",
  dialog: "/components/dialog",
  dropdownMenu: "/components/dropdown-menu",
  severInfinityListWrapper: "/tools/sever-infinity-list-wrapper",
  serverRequestManager: "/tools/server-request-manager",
} as const;


export type PlaygroundPage = keyof typeof routes;

export function getCurrentPage(): PlaygroundPage {
  const path = window.location.hash.slice(1) || "/";

  const match = (
    Object.keys(routes) as PlaygroundPage[]
  ).find((page) => routes[page] === path);

  return match ?? "home";
}

export function navigate(page: PlaygroundPage): void {
  window.location.hash = routes[page];
}

export function useNavigation() {
  const [currentPage, setCurrentPage] =
    useState<PlaygroundPage>(getCurrentPage);

  useEffect(() => {
    function handleNavigation() {
      setCurrentPage(getCurrentPage());

      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }

    window.addEventListener(
      "hashchange",
      handleNavigation
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        handleNavigation
      );
    };
  }, []);

  return {
    currentPage,
    navigate,
  };
}
