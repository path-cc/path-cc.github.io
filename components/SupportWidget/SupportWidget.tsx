import Script from 'next/script';

/** The Freshworks widget that files requests with PATh support. */
const WIDGET_ID = 12000000602;

/** The floating "Contact Us!" button and the form it opens. */
export default function SupportWidget() {
  return (
    <>
      <Script id='support-widget-settings' strategy='afterInteractive'>
        {`window.fwSettings = { widget_id: ${WIDGET_ID} };
if (typeof window.FreshworksWidget !== 'function') {
  const queue = function () { queue.q.push(arguments); };
  queue.q = [];
  window.FreshworksWidget = queue;
}`}
      </Script>
      <Script src={`https://widget.freshworks.com/widgets/${WIDGET_ID}.js`} strategy='afterInteractive' />
    </>
  );
}
