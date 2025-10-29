import "@bsky.app/alf";
import { themes, type Theme } from "@bsky.app/alf";
import * as u from "./utils";

const dumpPalette = (theme: Theme) => {
	// call that shit mathmaxxing $$$
	let longestName = Math.max(
		...Object.keys(theme.palette).map((n) => n.length),
	);

	for (const [name, col] of Object.entries(theme.palette)) {
		const { r, g, b } = u.hex2rgb(col);
		// this format string is gay
		console.log(
			`[${theme.name}] ${u.color2ansi(r, g, b)}${name}: ${" ".repeat(longestName - name.length)}${u.ansiReset} => ${col} -> rgb(${r}, ${g}, ${b})`,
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
