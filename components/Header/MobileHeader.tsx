'use client';

import React, { useId, useState } from "react";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import { Close, Menu } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Collapse from "@mui/material/Collapse";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

import Title from "@/components/Header/Title";
import { NavigationItem } from "@/components/Header";

/** The header below the `md` breakpoint: the logo and a button that opens the menu over the page. */
const MobileHeader = ({ pages }: { pages: NavigationItem[] }) => {
	const [navOpen, setNavOpen] = useState(false);
	const close = () => setNavOpen(false);

	return (
		<Toolbar disableGutters sx={{ py: 0.75, justifyContent: 'space-between' }}>
			<Title />
			<IconButton
				size="large"
				aria-label="open navigation menu"
				aria-haspopup="dialog"
				aria-expanded={navOpen}
				onClick={() => setNavOpen(true)}
				sx={{ color: 'text.primary' }}
			>
				<Menu />
			</IconButton>
			<Drawer
				anchor="right"
				open={navOpen}
				onClose={close}
				slotProps={{ paper: { role: 'dialog', 'aria-modal': true, 'aria-label': 'Menu', sx: { width: '100vw' } } }}
			>
				<Box
					onClick={(event) => {
						if ((event.target as HTMLElement).closest('a')) close();
					}}
				>
					<Box
						sx={{
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'space-between',
							px: 2,
							py: 1,
							mb: 2,
							borderBottom: 1,
							borderColor: 'divider',
						}}
					>
						<Title />
						<IconButton onClick={close} sx={{ color: 'text.primary' }} aria-label="close navigation menu">
							<Close />
						</IconButton>
					</Box>
					<Box component="nav" aria-label="Main menu">
						<List disablePadding>
							{pages.map((page) => (
								<MobileNavigationItem key={page.label} page={page} />
							))}
						</List>
					</Box>
				</Box>
			</Drawer>
		</Toolbar>
	);
};

const MobileNavigationItem = ({ page }: { page: NavigationItem }) =>
	page.children?.length ? (
		<MobileNavigationFolder page={page} />
	) : (
		<ListItem disablePadding>
			<ListItemButton href={page.path ?? '#'}>
				<ListItemText primary={page.label} />
			</ListItemButton>
		</ListItem>
	);

const MobileNavigationFolder = ({ page }: { page: NavigationItem }) => {
	const [open, setOpen] = useState(false);
	const listId = useId();

	return (
		<ListItem disablePadding sx={{ display: 'block' }}>
			<ListItemButton onClick={() => setOpen((prev) => !prev)} aria-expanded={open} aria-controls={listId}>
				<ListItemText primary={page.label} />
				{open ? <ExpandLess /> : <ExpandMore />}
			</ListItemButton>
			<Collapse in={open} timeout="auto" id={listId}>
				<List disablePadding sx={{ pl: 2 }}>
					{page.children?.map((child) => (
						<MobileNavigationItem key={child.label} page={child} />
					))}
				</List>
			</Collapse>
		</ListItem>
	);
};

export default MobileHeader;
