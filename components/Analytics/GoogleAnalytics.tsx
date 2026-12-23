import Script from 'next/script';

/**
 * Google Analytics 4 through gtag.js. GA4's enhanced measurement records the
 * client-side navigations between pages from browser history changes, so
 * this only loads the tag once.
 */
const GoogleAnalytics = ({ id }: { id: string }) => (
	<>
		<Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy='afterInteractive' />
		<Script id='google-analytics' strategy='afterInteractive'>
			{`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(id)});`}
		</Script>
	</>
);

export default GoogleAnalytics;
