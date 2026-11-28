/**
 * Entry point: choose the interface language, load the dataset and start the explorer.
 *
 * @module main
 */

import { CropExplorer, LANGUAGE_STORAGE_KEY } from "./app.js";
import { createTranslator, resolveLanguage } from "./i18n.js";

const DATASET_URL = new URL("../../data/andean-crops.json", import.meta.url);

/**
 * Local storage, or null where the browser blocks it (private mode, blocked site data).
 *
 * @returns {Storage|null}
 */
function safeStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Stored language choice, or null if there is none or storage is unavailable.
 *
 * @param {Storage|null} storage Storage to read.
 * @returns {string|null}
 */
function storedLanguage(storage) {
  try {
    return storage?.getItem(LANGUAGE_STORAGE_KEY) ?? null;
  } catch {
    return null;
  }
}

/**
 * Fetch and parse the dataset.
 *
 * @param {URL} url Dataset location.
 * @returns {Promise<object>}
 * @throws {Error} If the request fails or the response is not valid JSON.
 */
async function loadDataset(url) {
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) {
    throw new Error(`Could not load ${url.pathname} (HTTP ${response.status}).`);
  }
  return response.json();
}

function showLoadError(error, t) {
  const status = document.getElementById("results-status");
  if (!status) return;
  status.classList.add("results-status--error");
  status.textContent =
    window.location.protocol === "file:" ? t("load.fileProtocol") : t("load.failed", { message: error.message });
}

const storage = safeStorage();
const language = resolveLanguage({
  requested: new URLSearchParams(window.location.search).get("lang"),
  stored: storedLanguage(storage),
  preferred: navigator.languages ?? [navigator.language],
});

try {
  const dataset = await loadDataset(DATASET_URL);
  new CropExplorer(document, dataset, { storage, language }).start();
} catch (error) {
  console.error("Failed to start the crop explorer:", error);
  showLoadError(error, createTranslator(language));
}
