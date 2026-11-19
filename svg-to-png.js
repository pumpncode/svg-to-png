/**
 * @module
 *
 * This module provides a default exported function to convert an SVG file to a PNG file.
 */

import { resolve, toFileUrl } from "@std/path";

import { launch } from "@astral/astral";

/**
 * @import { Page } from "@astral/astral";
 */

const {
	makeTempFile,
	writeFile,
	writeTextFile
} = Deno;

// TODO[2026-08-01]: Implement animated SVG
// SVGElement.pauseAnimations() to stop animation
// SVGAnimationElement.setCurrentTime() to set time
// calculate time somehow using some fps and maybe duration attributes or maybe just use 5 seconds
// export each frame to png, compare each png to correct png and take average as score

/**
 * @param {Page} page
 * @param {{ height: number, width: number }} size
 */
const setDeviceSize = (page, size) => page.unsafelyGetCelestialBindings().Emulation.setDeviceMetricsOverride({
	...size,
	deviceScaleFactor: 1,
	mobile: false
});

/**
 * @param {object} options
 * @param {number} options.height
 * @param {Page} options.page
 * @param {number} [options.resizeHeight]
 * @param {number} [options.resizeWidth]
 * @param {number} options.width
 */
const setViewport = async ({
	height,
	page,
	resizeHeight,
	resizeWidth,
	width
}) => {
	if (resizeWidth !== undefined && resizeHeight !== undefined) {
		await setDeviceSize(page, {
			height: resizeHeight,
			width: resizeWidth
		});
	}
	else if (resizeWidth && resizeHeight === undefined) {
		await setDeviceSize(page, {
			height: Math.round(height * (resizeWidth / width)),
			width: resizeWidth
		});
	}
	else if (resizeWidth === undefined && resizeHeight) {
		await setDeviceSize(page, {
			height: resizeHeight,
			width: Math.round(width * (resizeHeight / height))
		});
	}
	else {
		await setDeviceSize(page, {
			height,
			width
		});
	}
};

/**
 * @param {string} svgPathOrText
 * @returns {Promise<URL>}
 */
const readSvgFileUrl = async (svgPathOrText) => {
	if (svgPathOrText.trimStart().startsWith("<")) {
		const temporarySvgFilePath = await makeTempFile({ suffix: ".svg" });

		await writeTextFile(temporarySvgFilePath, svgPathOrText);

		return toFileUrl(temporarySvgFilePath);
	}

	return toFileUrl(resolve(svgPathOrText));
};

/**
 * @param {object} options
 * @param {number} options.height
 * @param {Page} options.page
 * @param {number} [options.resizeHeight]
 * @param {number} [options.resizeWidth]
 * @param {number} options.width
 * @returns {Promise<Uint8Array>}
 */
const capturePage = async (options) => {
	const { page } = options;

	await setViewport(options);

	await page.unsafelyGetCelestialBindings().Emulation.setDefaultBackgroundColorOverride({
		color: {
			r: 0,
			a: 0,
			g: 0,
			b: 0
		}
	});

	const imageContent = await page.screenshot({
		captureBeyondViewport: false,
		format: "png",
		fromSurface: true
	});

	await page.close();

	return imageContent;
};

/**
 * Converts an SVG to a PNG.
 *
 * @param {object} options - The options object.
 * @param {string} options.svgPathOrText - The path to the SVG file, absolute or relative to the working directory, or the SVG code itself, which starts with `<`.
 * @param {string} [options.pngPath] - The path to write the PNG file to; without it, nothing is written.
 * @param {number} [options.resizeWidth] - The width to resize the SVG to in pixels.
 * @param {number} [options.resizeHeight] - The height to resize the SVG to in pixels.
 * @returns {Promise<Uint8Array>} - The PNG's bytes.
 * @example
 */
const svgToPng = async ({
	pngPath,
	resizeHeight,
	resizeWidth,
	svgPathOrText
}) => {
	const svgFileUrl = await readSvgFileUrl(svgPathOrText);

	const browser = await launch();

	const page = await browser.newPage();

	await page.goto(svgFileUrl.toString(), { waitUntil: "networkidle0" });

	await page.waitForSelector("svg", { timeout: 5_000 });

	const { height, width } = await page.evaluate(() => {
		const svgElement = document.querySelector("svg");

		if (!svgElement) {
			throw new Error("SVG element not found");
		}

		const viewBoxString = svgElement.getAttribute("viewBox");

		svgElement.removeAttribute("style");

		svgElement.style.width = "revert";
		svgElement.style.height = "revert";
		svgElement.removeAttribute("width");
		svgElement.removeAttribute("height");

		const [
			xString,
			yString,
			viewBoxWidthString,
			viewBoxHeightString
		] = viewBoxString?.split(" ") ?? [];

		if (
			viewBoxWidthString &&
			viewBoxHeightString &&
			document.querySelector("parsererror") === null
		) {
			return {
				height: Number(viewBoxHeightString),
				width: Number(viewBoxWidthString)
			};
		}

		throw new Error("SVG viewBox attribute is missing or malformed or SVG code is invalid");
	});

	if (width !== undefined && height !== undefined) {
		const imageContent = await capturePage({
			height,
			page,
			resizeHeight,
			resizeWidth,
			width
		});

		await browser.close();

		if (pngPath !== undefined) {
			await writeFile(pngPath, imageContent);
		}

		return imageContent;
	}

	await browser.close();

	throw new Error("SVG viewBox attribute is missing or malformed");
};

export default svgToPng;
