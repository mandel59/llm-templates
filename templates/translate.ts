import languages from "../data/languages.ts";

const languageMap = new Map(languages);

export default function fillTemplate({
  source_code = "unknown",
  target_code,
  text,
}: {
  source_code: string | undefined;
  target_code: string;
  text: string;
}) {
  const source_lang =
    languageMap.get(source_code.split("-")[0]!) ?? "unknown language";
  const target_lang = languageMap.get(target_code.split("-")[0]!);
  if (!target_lang) {
    throw new Error("Target language required");
  }
  return [
    `You are a professional ${source_lang} (${source_code}) to ${target_lang} (${target_code}) translator. Your goal is to accurately convey the meaning and nuances of the original ${source_lang} text while adhering to ${target_lang} grammar, vocabulary, and cultural sensitivities.`,
    `Produce only the ${target_lang} translation, without any additional explanations or commentary. Please translate the following ${source_lang} text into ${target_lang}:`,
    ``,
    ``,
    `${text}`,
  ].join("\n");
}
