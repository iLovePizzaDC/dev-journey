import { describe, expect, it } from 'vitest';
import { splitProfileName } from '@/features/hero/utils/splitProfileName';

describe('splitProfileName', () => {
	it('splits given and family name', () => {
		expect(splitProfileName('Nico Betz')).toEqual({
			givenName: 'Nico',
			familyName: 'Betz',
		});
	});
});
