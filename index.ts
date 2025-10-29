import "@bsky.app/alf";
import { themes, type Theme, type ThemeName } from "@bsky.app/alf";
import { Palette, themes as themesOld } from "alf-older";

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

let [cmd, ...args] = process.argv.slice(2);

console.log(`cmd: ${cmd} args`, args);

if (!cmd) {
	console.error("specify a command!");
	process.exit(1);
}

// why is there no non-fallthrough switch in ts/js. this lang sucks. even freaking JAVA HAS THAT
switch (cmd) {
	// dump [theme]
	case "dump": {
		u.assertIsThemeArg(args[0]);
		u.getThemes(
			themes,
			args[0] ? (args[0] as keyof typeof themes) : undefined,
		).forEach((t) => dumpPalette(t));

		break;
	}
	// diff [theme]
	case "diff": {
		u.assertIsThemeArg(args[0]);

		u.getThemes(
			themesOld,
			args[0] ? (args[0] as keyof typeof themes) : undefined,
		).forEach((t) => {
			let themeName = t.name as ThemeName;
			console.log(`diffing theme ${themeName}`);

			let longestName = Math.max(
				...Object.keys(t.palette).map((n) => n.length),
			);

			let newTheme = themes[themeName];
			for (const [n, c] of Object.entries(t.palette)) {
				if (!newTheme.palette.hasOwnProperty(n)) {
					console.log(`[${themeName}] color ${n} REMOVED`);
					continue;
				}
				// both colors exist!! yippie !!
				let oldColor = t.palette[n as keyof Palette];
				let newColor = newTheme.palette[n as keyof Palette];
				if (oldColor != newColor) {
					let or = u.hex2rgb(oldColor);
					let nr = u.hex2rgb(newColor);
					console.log(
						`DIFF! ${n}: ${" ".repeat(longestName - n.length)} ${u.color2ansi(or.r, or.g, or.b)}${oldColor}${u.ansiReset} -> ${u.color2ansi(nr.r, nr.g, nr.b)}${newColor}${u.ansiReset} || rgb(${or.r}, ${or.g}, ${or.b}) -> rgb(${nr.r}, ${nr.g}, ${nr.b}) [${themeName}]`,
					);
				}
			}
		});

		break;
	}
	default: {
		console.error("my paws are big and soft. invalid command");
		process.exit(1);
	}
}
