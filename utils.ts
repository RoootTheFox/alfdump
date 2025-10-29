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
