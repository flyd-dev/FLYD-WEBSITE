/**
 * Holder «e-faktura», «a-melding» og lignende samlet, så linjen ikke brytes
 * etter bindestreken («e-/faktura»). Setter en usynlig ordbinder (U+2060)
 * etter bindestreken. Bruk den der teksten vises, ikke i data/, så title,
 * description og JSON-LD har vanlig tekst.
 */
export const fastBindestrek = (tekst: string) => tekst.replace(/(?<![\p{L}\d])([\p{L}])-(?=\p{L})/gu, '$1-\u2060');
