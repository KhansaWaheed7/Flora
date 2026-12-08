import { Fragment } from "react";
import { useTranslation } from "react-i18next";

/** Localizes compile-time UI copy while preserving surrounding whitespace.
 * User-authored content should remain data-driven and must not use this component.
 */
export default function LocalizedText({ text, leading = "", trailing = "" }) {
  const { t } = useTranslation();
  const key = String(text ?? "").replace(/\s+/g, " ").trim();
  return <Fragment>{leading}{t(key, { defaultValue: key })}{trailing}</Fragment>;
}
