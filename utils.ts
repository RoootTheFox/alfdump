import { themes as _themes, type Theme } from "@bsky.app/alf";

export const hex2rgb = (hex: string) => {
	const num = parseInt(hex.replace("#", ""), 16);

	return {
		r: (num >> 16) & 255,
		g: (num >> 8) & 255,
		b: num & 255,
	};
};

export const color2ansi = (r: number, g: number, b: number, bg = true) => {
	return `\x1b[${bg ? 48 : 38};2;${r};${g};${b}m`;
};
export const ansiReset = `\x1b[1;39;49m`;

export const color2print = (col: string) => {
	const { r, g, b } = hex2rgb(col);

	const rgb = `rgb(${r}, ${g}, ${b})`;
	return {
		hex: col,
		hexColored: `${color2ansi(r, g, b)}${col}${ansiReset}`,
		rgb: rgb,
		rgbColored: `${color2ansi(r, g, b)}${rgb}${ansiReset}`,
        ansi: `${color2ansi(r, g, b)}`,
	};
};

// i dont think this is the idiomatic "ts-way" to do this but idc
export const assertIsThemeArg = (theme?: string) => {
	if (!isThemeArg(theme)) {
		console.error("invalid theme!");
		process.exit(1);
	}
};

function isThemeArg(theme?: string): theme is keyof typeof _themes | undefined {
	return theme ? _themes.hasOwnProperty(theme) : true;
}

export const getThemes = (
	themes: { light: Theme; dark: Theme; dim: Theme },
	theme?: keyof typeof themes,
) => {
	return theme ? [themes[theme]] : Object.values(themes);
};
