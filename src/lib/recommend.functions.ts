import { createServerFn } from "@tanstack/react-start";
import { PRODUCT_IDS, PRODUCT_NAMES, type ProductId } from "./products";

export type Recommendation = { productId: ProductId; reason: string } | { error: string };

export const recommendCardHolder = createServerFn({ method: "POST" })
  .inputValidator((input: { style: string }) => {
    const style = String(input?.style ?? "").trim().slice(0, 600);
    if (style.length < 3) throw new Error("Décrivez votre style en quelques mots.");
    return { style };
  })
  .handler(async ({ data }): Promise<Recommendation> => {
    const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    const catalog = PRODUCT_IDS.map((id) => `- ${id}: Porte-cartes ${PRODUCT_NAMES[id]}, cuir matelassé, rabat à pression, 170 MAD`).join("\n");
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions:
          "Tu es le conseiller de style de la maison ORLEVAN (luxe discret). Recommande UN seul porte-cartes parmi le catalogue selon le style décrit. Réponds en français, raison chaleureuse de 1 à 2 phrases, sans inventer de produits.\nCatalogue:\n" + catalog,
        input: [{ role: "user", content: data.style }],
        text: {
          format: {
            type: "json_schema",
            name: "recommendation",
            strict: true,
            schema: {
              type: "object",
              properties: {
                productId: { type: "string", enum: [...PRODUCT_IDS] },
                reason: { type: "string" },
              },
              required: ["productId", "reason"],
              additionalProperties: false,
            },
          },
        },
      });
      let text = "";
      for await (const ev of stream) {
        if (ev.type === "response.output_text.delta") text += ev.delta;
      }
      const parsed = JSON.parse(text) as { productId: string; reason: string };
      if (!(PRODUCT_IDS as readonly string[]).includes(parsed.productId)) return { error: "Recommandation invalide, réessayez." };
      return { productId: parsed.productId as ProductId, reason: parsed.reason };
    } catch (e) {
      console.error("recommendation failed", e);
      if (e instanceof GatewayError && e.httpStatus === 429) return { error: "Trop de demandes, réessayez dans un instant." };
      if (e instanceof GatewayError && e.httpStatus === 402) return { error: "Service momentanément indisponible." };
      return { error: "Le conseiller n'est pas disponible pour le moment." };
    }
  });
