import "@bsky.app/alf";
import { themes, type Theme } from "@bsky.app/alf";

const hex2rgb = (hex: string) => {
	const num = parseInt(hex.replace("#", ""), 16);

	return {
		r: (num >> 16) & 255,
		g: (num >> 8) & 255,
		b: num & 255,
	};
};

const color2ansi = (r: number, g: number, b: number, bg = true) => {
	return `\x1b[${bg ? 48 : 38};2;${r};${g};${b}m`;
};
const ansiReset = `\x1b[1;39;49m`;

const dumpPalette = (theme: Theme) => {
    // call that shit mathmaxxing $$$
	let longestName = Math.max(
		...Object.keys(theme.palette).map((n) => n.length),
	);

	for (const [name, col] of Object.entries(theme.palette)) {
		const { r, g, b } = hex2rgb(col);
		// this format string is gay
		console.log(
			`[${theme.name}] ${color2ansi(r, g, b)}${name}: ${" ".repeat(longestName - name.length)}${ansiReset} => ${col} -> rgb(${r}, ${g}, ${b})`,
		);
	}
};

let dumpTheme = process.argv.slice(2)[0];
if (dumpTheme) {
	if (!(dumpTheme in themes)) {
		console.error("unknown theme!!!");
		process.exit(1);
	}

	const theme = themes[dumpTheme as keyof typeof themes];
	dumpPalette(theme);
} else {
	// gotta ~~catch~~ dump em all
	for (const t of Object.values(themes)) {
		dumpPalette(t);
	}
}
