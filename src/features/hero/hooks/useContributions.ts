import { useEffect, useState } from 'react';
import { fetchContributionYear } from '@/shared/api/contributions';
import type { ContributionsState } from '@/features/hero/types';

export function useContributions(username: string): ContributionsState {
	const [state, setState] = useState<ContributionsState>({ status: 'loading' });

	useEffect(() => {
		let cancelled = false;

		void fetchContributionYear(username)
			.then((year) => {
				if (!cancelled) setState({ status: 'ready', year });
			})
			.catch(() => {
				if (!cancelled) setState({ status: 'error' });
			});

		return () => {
			cancelled = true;
		};
	}, [username]);

	return state;
}
