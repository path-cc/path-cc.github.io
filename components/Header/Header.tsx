import AppBar from '@mui/material/AppBar';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import React from "react";

import DesktopHeader from './DesktopHeader';
import MobileHeader from './MobileHeader';
import {NavigationItem} from "@/components/Header";

/**
 * Site header: a white navigation bar, sticky at the top of the viewport,
 * with the PATh logo, the main menu and the partner marks.
 */
const Header = ({pages} : {pages: NavigationItem[]}) => {
	return (
		<AppBar
			component="header"
			position="sticky"
			elevation={0}
			sx={{
				bgcolor: 'common.white',
				color: 'text.primary',
				borderBottom: 1,
				borderColor: 'divider',
			}}
		>
			<Container maxWidth="xl">
				<Box sx={{ display: { xs: 'block', md: 'none' } }}>
					<MobileHeader pages={pages} />
				</Box>
				<Box sx={{ display: { xs: 'none', md: 'block' } }}>
					<DesktopHeader pages={pages} />
				</Box>
			</Container>
		</AppBar>
	)
}

export default Header;
