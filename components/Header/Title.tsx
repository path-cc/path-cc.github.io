import NextLink from "next/link";
import Box from "@mui/material/Box";
import Icon from "@/components/Header/Icon";

const Title = () => (
	<Box
		component={NextLink}
		href="/"
		aria-label="PATh home"
		sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: { lg: 3, xs: 1 }, py: 1, minHeight: 72, flexShrink: 0 }}
	>
		<Icon />
	</Box>
)

export default Title;
