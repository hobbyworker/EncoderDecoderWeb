// The module a page loads: it defines <encoder-decoder>, once — a page may load it twice.

import { defineEncoderDecoder, EncoderDecoderElement } from "./element";

defineEncoderDecoder();

export { EncoderDecoderElement };
