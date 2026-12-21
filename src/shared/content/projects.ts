import type { Project } from '@/shared/types';

export const projects: Project[] = [
	{
		id: 'hoeher',
		name: 'Höher',
		kind: 'app',
		description: {
			de: 'iOS-Würfelspiel im Mäxchen-Stil: Zwei Würfel unter dem Becher, ansagen oder aufdecken. Solo gegen Mika, Pass-and-Play und Nearby über Bluetooth und lokales WLAN. Ohne Konto, ohne Werbung.',
			en: 'iOS bluffing dice game in the Mäxchen style: two dice under a cup, announce or call the bluff. Solo against Mika, pass-and-play, and Nearby over Bluetooth and local Wi‑Fi. No account, no ads.',
		},
		appStoreUrl: 'https://apps.apple.com/de/app/h%C3%B6her/id6822855855',
		stack: ['Swift', 'SwiftUI', 'Multipeer Connectivity'],
		highlights: {
			de: [
				'Bluff-Spiel: ansagen, glauben oder aufdecken',
				'Solo gegen Mika, Pass-and-Play (2–4) und Nearby ohne Server',
				'iCloud-Sync, VoiceOver und große Schrift',
			],
			en: [
				'Bluffing game: announce, believe, or call',
				'Solo against Mika, pass-and-play (2–4), and nearby without a server',
				'iCloud sync, VoiceOver, and large text',
			],
		},
	},
	{
		id: 'pasch',
		name: 'Pasch',
		kind: 'app',
		description: {
			de: 'iOS-Würfelspiel im Kniffel-Stil: Solo, Pass-and-Play und Nearby über Bluetooth und lokales WLAN. Klassische Regeln oder Hausregeln, ohne Konto und ohne Werbung.',
			en: 'iOS Yahtzee-style dice game: solo, pass-and-play, and Nearby over Bluetooth and local Wi‑Fi. Classic or house rules, no account, no ads.',
		},
		appStoreUrl: 'https://apps.apple.com/de/app/pasch-dice/id6821607952',
		stack: ['Swift', 'SwiftUI', 'Multipeer Connectivity'],
		highlights: {
			de: [
				'Klassische Regeln oder Hausregeln, per Code teilbar',
				'Solo, Pass-and-Play und Nearby ohne Server',
				'iCloud-Sync, VoiceOver und große Schrift',
			],
			en: [
				'Classic or house rules, shareable via code',
				'Solo, pass-and-play, and nearby without a server',
				'iCloud sync, VoiceOver, and large text',
			],
		},
	},
	{
		id: 'mealpin',
		name: 'Mealpin',
		kind: 'app',
		description: {
			de: 'iOS-App für den Wochenplan: Rezepte, Einkauf und Kochmodus, geteilt im Haushalt. Daten bleiben auf dem Gerät und in iCloud.',
			en: 'iOS app for the weekly plan: recipes, shopping and cook mode, shared with the household. Data stays on the device and in iCloud.',
		},
		appStoreUrl: 'https://apps.apple.com/de/app/mealpin/id6809128468',
		stack: ['Swift', 'SwiftUI', 'SwiftData', 'CloudKit', 'WidgetKit'],
		highlights: {
			de: [
				'Wochenplan, Rezepte und Einkaufsliste',
				'Kochmodus mit Live Activity und Timern',
				'Plan mit dem Haushalt teilen',
			],
			en: [
				'Weekly plan, recipes and shopping list',
				'Cook mode with Live Activity and timers',
				'Share the plan with the household',
			],
		},
	},
	{
		id: 'schadenakte',
		name: 'Schadenakte',
		kind: 'app',
		description: {
			de: 'iOS-App für Wasserschäden vor Ort: Fotos, Checkliste, Zeitlinie und Inventar, mit PDF für die Versicherung. Daten bleiben auf dem Gerät.',
			en: 'iOS app for water damage on site: photos, checklist, timeline and inventory, with a PDF for the insurer. Data stays on the device.',
		},
		appStoreUrl: 'https://apps.apple.com/de/app/schadenakte/id6806029264',
		stack: ['Expo', 'React Native', 'TypeScript', 'StoreKit'],
		highlights: {
			de: [
				'Akte mit Kamera, Checkliste und Zeitlinie',
				'PDF-Export für die Versicherung',
				'Offline auf dem Gerät, ohne Konto',
			],
			en: [
				'Case file with camera, checklist and timeline',
				'PDF export for the insurer',
				'Offline on device, no account',
			],
		},
	},
	{
		id: 'dev-journey',
		name: 'Dev Journey',
		kind: 'side',
		description: {
			de: 'Mein öffentliches Portfolio: Berufsweg, Skills und Projekte, mit Live-Daten von GitHub.',
			en: 'My public portfolio: career, skills and projects, with live data from GitHub.',
		},
		githubRepo: 'iLovePizzaDC/dev-journey',
		stack: ['Vite', 'React', 'TypeScript', 'Tailwind CSS', 'Vitest'],
		highlights: {
			de: [
				'Feature-driven Atomic Design',
				'DE/EN und Light/Dark Theme',
				'CI/CD mit GitHub Actions',
			],
			en: [
				'Feature-driven Atomic Design',
				'DE/EN and light/dark theme',
				'CI/CD with GitHub Actions',
			],
		},
	},
	{
		id: 'migraine-tracker',
		name: 'Migraine Tracker',
		kind: 'side',
		description: {
			de: 'Frontend zum Erfassen von Migräne-Episoden: Kalender, MIDAS-Auswertung und Dashboard, mit Google-Login.',
			en: 'Frontend for logging migraine episodes: calendar, MIDAS scoring and dashboard, with Google login.',
		},
		githubRepo: 'iLovePizzaDC/migrainetracker-gui-v4',
		stack: ['Vite', 'React', 'TypeScript', 'Tailwind CSS', 'Vitest'],
		highlights: {
			de: [
				'Kalender und Episoden-Details',
				'MIDAS-Score und Trend-Dashboard',
				'Google OAuth und geschützte Routen',
			],
			en: [
				'Calendar and episode details',
				'MIDAS score and trend dashboard',
				'Google OAuth and protected routes',
			],
		},
	},
	{
		id: 'migraine-tracker-api',
		name: 'Migraine Tracker API',
		kind: 'side',
		description: {
			de: 'Spring-Boot-API für den Migraine Tracker: Episoden, MIDAS-Scores und Medikamentenbestand, mit MariaDB und Google Calendar.',
			en: 'Spring Boot API for Migraine Tracker: episodes, MIDAS scores and medicine stock, with MariaDB and Google Calendar.',
		},
		githubRepo: 'iLovePizzaDC/migraineTrackerV3',
		stack: ['Java', 'Spring Boot', 'MariaDB', 'Maven', 'Google Calendar API'],
		highlights: {
			de: [
				'REST-API für Episoden und MIDAS',
				'Google Calendar und OAuth',
				'Datenhaltung in MariaDB',
			],
			en: [
				'REST API for episodes and MIDAS',
				'Google Calendar and OAuth',
				'Data stored in MariaDB',
			],
		},
	},
	{
		id: 'trading-dashboard',
		name: 'Market Data Dashboard',
		kind: 'side',
		description: {
			de: 'Dashboard zur Visualisierung und Auswertung von Kurs- und Systemdaten.',
			en: 'Dashboard for visualizing and exploring market and system data.',
		},
		githubRepo: 'iLovePizzaDC/trading-dashboard',
		stack: ['Vite', 'React', 'TypeScript', 'Tailwind CSS', 'Vitest', 'Python'],
		highlights: {
			de: ['Daten visualisieren und aufbereiten', 'Python-Backend', 'React-Oberfläche'],
			en: ['Visualize and prepare data', 'Python backend', 'React UI'],
		},
	},
	{
		id: 'chorely',
		name: 'Chorely',
		kind: 'side',
		description: {
			de: 'Haushalts-App mit wiederkehrenden Aufgaben, Login und Nutzerverwaltung.',
			en: 'Household app with recurring chores, login and user management.',
		},
		stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'API Routes', 'BFF'],
		highlights: {
			de: [
				'Wiederkehrende Aufgaben',
				'Authentifizierung und Nutzerverwaltung',
				'API über Next.js Routes',
			],
			en: ['Recurring tasks', 'Authentication and user management', 'API via Next.js routes'],
		},
	},
];
