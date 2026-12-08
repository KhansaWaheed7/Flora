import { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { localizeVisibleText } from '../../i18n/visibleText';
import i18n from '../../i18n/i18n';

const TEXT_ATTRIBUTES = ['placeholder', 'aria-label', 'aria-description', 'title', 'alt', 'data-tooltip', 'value'];
const textNodeState = new WeakMap();
const attributeState = new WeakMap();

function isExcluded(element) {
  return !element || element.closest("[contenteditable='true'], [data-no-translate], script, style, code, pre, [data-translation-ignore]");
}

function sourceForNode(node) {
  const current = node?.nodeValue ?? '';
  const previous = textNodeState.get(node);
  return previous && current === previous.translated ? previous.original : current;
}

function sourceForAttribute(element, attribute) {
  const current = element.getAttribute(attribute) ?? '';
  const previous = attributeState.get(element)?.get(attribute);
  return previous && current === previous.translated ? previous.original : current;
}

function setNode(node, original, translated) {
  textNodeState.set(node, { original, translated });
  if (node.nodeValue !== translated) node.nodeValue = translated;
}

function setAttribute(element, attribute, original, translated) {
  let states = attributeState.get(element);
  if (!states) { states = new Map(); attributeState.set(element, states); }
  states.set(attribute, { original, translated });
  if (element.getAttribute(attribute) !== translated) element.setAttribute(attribute, translated);
}

function translateTextNode(node, language) {
  if (!node || node.nodeType !== Node.TEXT_NODE || isExcluded(node.parentElement)) return;
  const current = node.nodeValue ?? '';
  const source = sourceForNode(node);
  if (language !== 'ur') { setNode(node, source, source); return; }
  const patterned = localizeVisibleText(source, 'ur');
  const translated = patterned !== source ? patterned : i18n.t(source, { lng: 'ur', defaultValue: source });
  if (translated !== source) { setNode(node, source, translated); return; }
  // Unknown text is deliberately left untouched. Flora never sends UI text to an external translation service.
}

function translateAttribute(element, attribute, language) {
  if (!element?.hasAttribute?.(attribute) || isExcluded(element)) return;
  // Only translate value attributes that are button captions, never user-entered form values.
  if (attribute === 'value' && !(element.tagName === 'INPUT' && ['button', 'submit', 'reset'].includes((element.type || '').toLowerCase()))) return;
  const source = sourceForAttribute(element, attribute);
  if (language !== 'ur') { setAttribute(element, attribute, source, source); return; }
  const patterned = localizeVisibleText(source, 'ur');
  const translated = patterned !== source ? patterned : i18n.t(source, { lng: 'ur', defaultValue: source });
  if (translated !== source) { setAttribute(element, attribute, source, translated); return; }
  // Unknown attributes remain unchanged until an explicit Urdu dictionary entry is added.
}

function translateElement(element, language) {
  if (!(element instanceof Element) || isExcluded(element)) return;
  TEXT_ATTRIBUTES.forEach((attribute) => translateAttribute(element, attribute, language));
  element.childNodes.forEach((child) => {
    if (child.nodeType === Node.TEXT_NODE) translateTextNode(child, language);
    else if (child.nodeType === Node.ELEMENT_NODE) translateElement(child, language);
  });
}

export default function LocalizationDomBridge() {
  const { language } = useLanguage();

  useEffect(() => {
    if (!document.body) return undefined;
    translateElement(document.body, language);
    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === 'characterData') translateTextNode(record.target, language);
        else if (record.type === 'attributes') {
          if (TEXT_ATTRIBUTES.includes(record.attributeName)) translateAttribute(record.target, record.attributeName, language);
        } else record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) translateTextNode(node, language);
          else if (node.nodeType === Node.ELEMENT_NODE) translateElement(node, language);
        });
      });
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: TEXT_ATTRIBUTES });
    return () => observer.disconnect();
  }, [language]);
  return null;
}
