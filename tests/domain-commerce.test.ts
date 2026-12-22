import { describe, expect, it } from "vitest";
import { normalize, validUrl, money, localProvider, initial, storageKey } from "../src/lib/commerce";

describe("commerce 核心工具", () => {
  it("normalize 去除重音并转小写", () => {
    expect(normalize("  Ação de Marketing  ")).toBe("acao de marketing");
  });
  it("validUrl 仅接受 http/https", () => {
    expect(validUrl("https://example.com")).toBe(true);
    expect(validUrl("http://example.com")).toBe(true);
    expect(validUrl("javascript:alert(1)")).toBe(false);
    expect(validUrl("not-a-url")).toBe(false);
  });
  it("money 输出巴西雷亚尔格式", () => {
    expect(money(1234.5)).toContain("1.234,50");
  });
  it("localProvider 按类型生成文案并附带上下文", () => {
    const out = localProvider.generate({ kind: "Título comercial", subject: "Fones", audience: "estudantes", notes: "promoção" });
    expect(out).toContain("Fones");
    expect(out).toContain("promoção");
    expect(initial.products).toEqual([]);
    expect(storageKey).toContain("miguel-commerce-ai");
  });
});
