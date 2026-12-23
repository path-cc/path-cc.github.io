import type { Metadata } from "next";

import { Box } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import CssBaseline from '@mui/material/CssBaseline';

import theme from "./theme"
import "./globals.css"
import Header, { type NavigationItem } from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics, { GoogleAnalytics } from "@/components/Analytics";
import SupportWidget from "@/components/SupportWidget";
import { siteConfig } from "@/site.config";
import HomeAnnouncement from "./_components/HomeAnnouncement";
import HomeOnly from "./_components/HomeOnly";

/*
 * Site-wide metadata. Every page inherits what it does not set, so this holds
 * only the fields that are true of the whole site.
 *
 * `openGraph` and `twitter` deliberately carry no title, description or url:
 * a child that sets plain `title`/`description` does not get its values
 * copied into an inherited `openGraph` block, so anything named here would
 * stick on every page. Left unset, Next fills og:title and og:description
 * from each page's own title and description. The shared og:image comes from
 * `opengraph-image.png` in this folder, which applies to every route.
 */
export const metadata: Metadata = {
	title: siteConfig.name,
	description: siteConfig.description,
	metadataBase: new URL(siteConfig.url),
	applicationName: siteConfig.name,
	openGraph: {
		type: "website",
		siteName: siteConfig.name,
		locale: siteConfig.locale,
	},
	twitter: {
		card: "summary_large_image",
	},
	verification: {
		google: "ZmoYUNawmA-Tr3VNrpFqNBEMCBeldJxpgFwOAaa0TNw",
	},
};

/** The main menu. */
const pages: NavigationItem[] = [
	{
		label: 'Facility',
		children: [
			{ label: 'About', path: '/facility/' },
			{ label: 'Registration', path: 'https://portal.path-cc.io/documentation/overview/account_setup/registration/' },
			{ label: 'Documentation', path: 'https://portal.path-cc.io/documentation/' },
			{ label: 'Citing PATh', path: '/facility/citations/' },
		],
	},
	{ label: 'Services', path: '/services/' },
	{ label: 'Software', path: '/software/' },
	{
		label: 'Community',
		children: [
			{ label: 'Spotlights', path: '/spotlights/' },
			{ label: 'Events', path: '/events/' },
			{ label: 'News', path: '/news/' },
			{ label: 'Presentations', path: '/presentations/' },
			{ label: 'CICI Awardees', path: '/cici-awardees/' },
		],
	},
	{
		label: 'About',
		children: [
			{ label: 'PATh', path: '/about/' },
			{ label: 'Team', path: '/team/' },
			{ label: 'Glossary', path: '/glossary/' },
		],
	},
	{ label: 'Contact', path: '/contact/' },
]

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			{process.env.NEXT_PUBLIC_MATOMO_URL && process.env.NEXT_PUBLIC_MATOMO_SITE_ID &&
				<Analytics url={process.env.NEXT_PUBLIC_MATOMO_URL} siteId={process.env.NEXT_PUBLIC_MATOMO_SITE_ID} />
			}
			{process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID &&
				<GoogleAnalytics id={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID} />
			}
			<SupportWidget />
			<AppRouterCacheProvider>
				{/*
					ThemeProvider has to wrap CssBaseline and the body Box, not just the
					page content: both read from the theme, and outside the provider they
					resolve against MUI's default one.
				*/}
				<ThemeProvider theme={theme}>
					<CssBaseline />
					<Box component={"body"} sx={{ margin: 0, padding: 0, bgcolor: 'background.default', color: 'text.primary', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
						<HomeOnly>
							<HomeAnnouncement />
						</HomeOnly>
						<Header pages={pages} />
						{/* Each page or section layout renders its own `<main>`. */}
						{children}
						<Footer />
					</Box>
				</ThemeProvider>
			</AppRouterCacheProvider>
		</html>
	);
}
