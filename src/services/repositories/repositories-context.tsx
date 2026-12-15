"use client";

import { createContext, useContext } from "react";

import { apiRepositories } from "./api-repositories";
import type { DataRepositories } from "./types";

/**
 * O padrão é a API real: sem provider (testes, Storybook) nada passa pelo
 * demo. Só o `DataRepositoriesProvider` troca para o demo, e só numa sessão demo.
 */
export const DataRepositoriesContext = createContext<DataRepositories>(apiRepositories);

export function useRepositories(): DataRepositories {
  return useContext(DataRepositoriesContext);
}
