declare module '*.pdf' {
  const src: string;
  export default src;
}

/** Telegram animated sticker / emoji (gzip-compressed Lottie JSON) */
declare module '*.tgs' {
  const src: string;
  export default src;
}
