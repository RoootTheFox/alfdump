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
		if (args[0]) {
			if (!(args[0] in themes)) {
				console.error("unknown theme!!!");
				process.exit(1);
			}

			const theme = themes[args[0] as keyof typeof themes];
			dumpPalette(theme);
		} else {
			// gotta ~~catch~~ dump em all
			for (const t of Object.values(themes)) {
				dumpPalette(t);
			}
		}

		break;
	}
	// diff [theme]
	case "diff": {
        // todo
		break;
	}
	default: {
		console.error("my paws are big and soft. invalid command");
		process.exit(1);
	}
}
