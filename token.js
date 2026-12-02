import { encoding_for_model, get_encoding } from "tiktoken";

// 1. Load by model name (e.g., gpt-4o, gpt-4, gpt-3.5-turbo)
const enc = encoding_for_model("gpt-4o");

// Or load directly by encoding name (e.g., o200k_base, cl100k_base)
// const enc = get_encoding("o200k_base");

// 2. Encode text into an array of token IDs
const tokens = enc.encode("Hello, world!");
console.log("Token count:", tokens);

// 3. Decode tokens back to text
const text = new TextDecoder().decode(enc.decode(tokens));
console.log("Decoded text:", text);

// 4. Free WASM memory when done
enc.free();
