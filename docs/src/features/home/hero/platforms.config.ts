import { GITHUB_LINKS } from "@/constants";

const obtainiumAddUrl = `obtainium://add/${GITHUB_LINKS.REPO}`;

export interface DownloadPlatform {
	platform: string;
	icon: string;
	link: string | null;
	variant: "icon" | "google-play";
}

export const DOWNLOAD_PLATFORMS: DownloadPlatform[] = [
	{
		platform: "GitHub Releases",
		icon: "simple-icons:github",
		link: `${GITHUB_LINKS.RELEASES}/latest`,
		variant: "icon",
	},
	{
		platform: "Obtainium",
		icon: "simple-icons:obtainium",
		link: `https://apps.obtainium.imranr.dev/redirect?r=${encodeURIComponent(obtainiumAddUrl)}`,
		variant: "icon",
	},
	// {
	// 	platform: "F-Droid",
	// 	icon: "simple-icons:fdroid",
	// 	link: null,
	// 	variant: "icon",
	// },
	// {
	// 	platform: "Google Play",
	// 	icon: "logos:google-play-icon",
	// 	link: null,
	// 	variant: "google-play",
	// },
];
