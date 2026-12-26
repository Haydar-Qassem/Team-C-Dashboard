const BASE_KEYS = {
  title: "services.header.title",
  active: "services.header.subtitle.active",
  paused: "services.header.subtitle.paused",
};

export function getServiceHeaderKey(target, count, language) {
  const baseKey = BASE_KEYS[target];

  // English Intl.PluralRules doesn't return "zero", so handle 0 explicitly
  if (count === 0) {
    return `${baseKey}_zero`;
  }

  const pluralCategory = new Intl.PluralRules(language).select(count);
  return `${baseKey}_${pluralCategory}`;
}
