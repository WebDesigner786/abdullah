import { useCallback, useEffect, useState } from 'react';
import { fetchGitHubRepositories } from '../data/portfolioData';
import { GitHubRepository } from '../types/portfolio';

export interface GitHubRepositoriesState {
  repositories: GitHubRepository[];
  isLoading: boolean;
  errorMessage: string | null;
  retry: () => void;
}

export const useGitHubRepositories = (): GitHubRepositoriesState => {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setErrorMessage(null);

    fetchGitHubRepositories(controller.signal)
      .then(setRepositories)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'GitHub repositories could not be loaded.',
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [reloadKey]);

  return { repositories, isLoading, errorMessage, retry };
};
