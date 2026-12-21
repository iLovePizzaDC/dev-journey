export function splitProfileName(name: string): { givenName: string; familyName: string } {
	const [givenName, ...familyNames] = name.split(' ');

	return {
		givenName,
		familyName: familyNames.join(' '),
	};
}
