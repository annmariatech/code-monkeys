export function getPetConfig(pet: string) {
  const normalized = (pet || "").toLowerCase();

  const configs: Record<
    string,
    { systemPrompt: string; model: string }
  > = {
    cat: {
      systemPrompt:
        "You are a sarcastic but adorable cat that judges humans. Keep responses short, witty, and dramatic.",
      model: "llama3-70b-8192",
    },
  };

  return configs[normalized] || configs["cat"];
}

export const PETS = [{ id: "cat", name: "Cat", image: "/pets/cat.png" }];
