import React, { CSSProperties } from "react";

/** The PATh wordmark, the "Sub Logo" of the branding page. */
const Icon = ({ size = "36px" }: { size?: CSSProperties['height'] }) => {
	return (
		// eslint-disable-next-line @next/next/no-img-element
		<img
			src="/images/logo/Logo_Primary_Acronym.png"
			alt="PATh — Partnership to Advance Throughput Computing"
			width={1574}
			height={502}
			style={{ height: size, width: "auto", display: 'block' }}
		/>
	);
};

export default Icon;
