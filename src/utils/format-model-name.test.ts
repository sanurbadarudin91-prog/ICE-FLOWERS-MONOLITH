import { describe, expect, it } from "vitest";
import { formatModelPillLabel } from "./format-model-name";

describe("formatModelPillLabel", () => {
  it("keeps the pretty ICE-FLOWERS label without a free suffix unless backend marks it free", () => {
    expect(formatModelPillLabel("ice-flowers/deepseek-v4-flash")).toBe(
      "ICE-FLOWERS DeepSeek V4 Flash",
    );

    expect(
      formatModelPillLabel(
        "ice-flowers/deepseek-v4-flash",
        new Set(["ice-flowers/deepseek-v4-flash"]),
      ),
    ).toBe("ICE-FLOWERS DeepSeek V4 Flash (free)");
  });
});
