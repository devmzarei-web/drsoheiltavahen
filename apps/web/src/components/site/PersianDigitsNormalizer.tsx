"use client";

import { useEffect } from "react";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "TEXTAREA",
  "INPUT",
  "SELECT",
  "OPTION",
  "CODE",
  "PRE",
  "SVG",
]);

const toPersianText = (value: string): string => {
  if (!/[0-9]/.test(value)) return value;
  // Preserve emails and URLs untouched
  if (/@|https?:\/\/|www\./i.test(value)) return value;
  return value.replace(/[0-9]/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
};

const convertNode = (root: Node) => {
  if (root.nodeType === Node.TEXT_NODE) {
    const parent = root.parentElement;
    if (parent && SKIP_TAGS.has(parent.tagName)) return;
    const original = root.nodeValue;
    if (original) {
      const converted = toPersianText(original);
      if (converted !== original) {
        root.nodeValue = converted;
      }
    }
    return;
  }

  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const element = root as Element;
  if (SKIP_TAGS.has(element.tagName)) return;

  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    const parent = current.parentElement;
    if (!parent || !SKIP_TAGS.has(parent.tagName)) {
      const original = current.nodeValue;
      if (original) {
        const converted = toPersianText(original);
        if (converted !== original) {
          current.nodeValue = converted;
        }
      }
    }
    current = walker.nextNode();
  }
};

export function PersianDigitsNormalizer() {
  useEffect(() => {
    convertNode(document.body);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "characterData" && mutation.target) {
          convertNode(mutation.target);
        } else if (mutation.type === "childList") {
          mutation.addedNodes.forEach((node) => convertNode(node));
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
