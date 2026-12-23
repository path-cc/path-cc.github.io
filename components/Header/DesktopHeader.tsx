'use client'

import React, { useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Popper from "@mui/material/Popper";
import MenuList from "@mui/material/MenuList";
import MenuItem from "@mui/material/MenuItem";
import ListItemText from "@mui/material/ListItemText";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import PhoneIcon from "@mui/icons-material/Phone";
import YouTubeIcon from "@mui/icons-material/YouTube";
import IconButton from "@mui/material/IconButton";

import Title from "@/components/Header/Title";
import { NavigationItem } from "@/components/Header";
import { YOUTUBE_CHANNEL } from "@/utils/youtube";

// Render dropdowns above the sticky AppBar (zIndex.appBar === 1100).
const MENU_ZINDEX = 1300;

// Open on hover or on activating the trigger (click, Enter or Space), with a
// small delay before a hover close so the pointer can travel across a
// sub-pixel gap between trigger and menu without flicker. Escape closes an open
// menu wherever the pointer is, and so does focus leaving the menu.
function useHoverMenu() {
	const [open, setOpen] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		if (!open) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			if (timer.current) clearTimeout(timer.current);
			setOpen(false);
		};
		document.addEventListener('keydown', onKeyDown);
		return () => document.removeEventListener('keydown', onKeyDown);
	}, [open]);

	const enter = () => {
		if (timer.current) clearTimeout(timer.current);
		setOpen(true);
	};
	const leave = () => {
		if (timer.current) clearTimeout(timer.current);
		timer.current = setTimeout(() => setOpen(false), 120);
	};

	const close = () => {
		if (timer.current) clearTimeout(timer.current);
		setOpen(false);
	};

	return { open, enter, leave, close };
}

/** Top-level menu labels: dark text on the white bar. */
const topButtonSx = {
	my: 1.5,
	px: 1.25,
	color: 'text.primary',
	fontWeight: 600,
	fontSize: '0.95rem',
	'& .MuiButton-endIcon': { color: 'primary.main', ml: 0.25 },
	'&:hover': { bgcolor: 'transparent', color: 'primary.main' },
} as const;

/**
 * A navigation node that may contain children. At the top level it renders as a
 * bar button with a downward caret; nested inside a dropdown it renders as a
 * menu item with a rightward caret that opens a flyout submenu. Leaf nodes are
 * plain anchor links; following one closes every menu it is in. Recurses to
 * arbitrary depth.
 */
const NavNode = ({ item, top = false, onNavigate }: { item: NavigationItem; top?: boolean; onNavigate?: () => void }) => {
	const hasChildren = !!item.children?.length;
	const anchorRef = useRef<HTMLElement | null>(null);
	const listRef = useRef<HTMLUListElement | null>(null);
	const { open, enter, leave, close } = useHoverMenu();

	// A click with `detail === 0` came from the keyboard (Enter or Space), so
	// move focus onto the first item; the arrow keys then move through the list.
	const activate = (event: React.MouseEvent) => {
		enter();
		if (event.detail !== 0) return;
		requestAnimationFrame(() => {
			listRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
		});
	};

	const closeAll = () => {
		close();
		onNavigate?.();
	};

	if (!hasChildren) {
		return top ? (
			<Button component={NextLink} href={item.path ?? '#'} sx={topButtonSx}>
				{item.label}
			</Button>
		) : (
			<MenuItem
				component={NextLink}
				href={item.path ?? '#'}
				// After the click has been handled, so the link is still in the page while the browser follows it.
				onClick={() => setTimeout(closeAll, 0)}
				sx={{ fontWeight: 600, fontSize: '0.9rem' }}
			>
				<ListItemText primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.label}</ListItemText>
			</MenuItem>
		);
	}

	const trigger = top ? (
		<Button
			ref={anchorRef as React.RefObject<HTMLButtonElement>}
			endIcon={<KeyboardArrowDownIcon />}
			sx={topButtonSx}
			aria-haspopup="true"
			aria-expanded={open}
			onClick={activate}
		>
			{item.label}
		</Button>
	) : (
		<MenuItem
			ref={anchorRef as React.RefObject<HTMLLIElement>}
			sx={{ color: 'primary.main' }}
			aria-haspopup="true"
			aria-expanded={open}
			onClick={activate}
		>
			<ListItemText primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.label}</ListItemText>
			<KeyboardArrowRightIcon fontSize="small" sx={{ color: 'primary.main' }} />
		</MenuItem>
	);

	return (
		<Box
			onMouseEnter={enter}
			onMouseLeave={leave}
			onKeyDown={(event) => {
				if (event.key === 'Escape' && listRef.current?.contains(document.activeElement)) anchorRef.current?.focus();
			}}
			onBlur={(event) => {
				if (!event.currentTarget.contains(event.relatedTarget as Node | null)) close();
			}}
			sx={{ display: top ? 'inline-flex' : 'block' }}
		>
			{trigger}
			<Popper
				open={open}
				anchorEl={anchorRef.current}
				placement={top ? 'bottom-start' : 'right-start'}
				disablePortal
				sx={{ zIndex: MENU_ZINDEX }}
			>
				<Paper elevation={0} sx={{ minWidth: 240, borderRadius: 0, border: 1, borderColor: 'divider', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
					<MenuList dense ref={listRef}>
						{item.children!.map((child) => (
							<NavNode key={child.label + (child.path ?? '')} item={child} onNavigate={closeAll} />
						))}
					</MenuList>
				</Paper>
			</Popper>
		</Box>
	);
};

/** The partner projects' marks shown at the right of the bar. */
const PARTNERS = [
	{ href: 'https://htcondor.org', src: '/images/logo/HTCondor_Bird.png', alt: 'HTCondor', width: 82, height: 30 },
	{ href: 'https://osg-htc.org/', src: '/images/logo/OSG-logo-no-text.svg', alt: 'OSG', width: 81, height: 40 },
];

const DesktopHeader = ({ pages }: { pages: NavigationItem[] }) => {
	return (
		<Toolbar disableGutters sx={{ py: 1 }}>
			<Box sx={{ display: 'flex', alignItems: 'center', width: '100%', gap: 1.5 }}>
				<Box sx={{ flex: '0 0 auto' }}>
					<Title />
				</Box>
				<Box component="nav" aria-label="Main menu" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
					{pages.map((page) => (
						<NavNode key={page.label} item={page} top />
					))}
				</Box>
				<Box sx={{ ml: 'auto', display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 1 }}>
					<IconButton component={NextLink} href="/contact/" aria-label="Contact PATh" sx={{ color: 'primary.main' }}>
						<PhoneIcon sx={{ fontSize: 28 }} />
					</IconButton>
					<IconButton href={YOUTUBE_CHANNEL} aria-label="PATh on YouTube" sx={{ color: 'primary.main' }}>
						<YouTubeIcon fontSize="large" />
					</IconButton>
					<Box sx={{ alignSelf: 'stretch', my: 1, borderLeft: 1, borderColor: 'divider' }} />
					{PARTNERS.map((p) => (
						<Box key={p.href} component="a" href={p.href} sx={{ display: 'inline-flex', alignItems: 'center' }}>
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src={p.src} alt={p.alt} height={p.height} width={p.width} />
						</Box>
					))}
				</Box>
			</Box>
		</Toolbar>
	);
};

export default DesktopHeader;
