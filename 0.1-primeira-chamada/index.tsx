import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // usa o login do ant

const response = await client.messages.create({
  model: "claude-opus-5-5",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Explique o que é um token em 3 frases." }],
});

for (const block of response.content) {
  if (block.type === "text") console.log(block.text);
}

const { input_tokens, output_tokens } = response.usage;
const custo = (input_tokens * 4 + output_tokens * 20) / 1_000_000;
console.log(`\nentrada: ${input_tokens} | saída: ${output_tokens} | custo: US$ ${custo.toFixed(6)}`);