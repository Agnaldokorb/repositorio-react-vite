import { describe, expect, it } from "vitest"
import { cn } from "./utils"

describe("cn", () => {
  it("junta classes simples", () => {
    expect(cn("flex", "items-center")).toBe("flex items-center")
  })

  it("ignora valores falsos e aceita objetos e arrays", () => {
    const isActive = false

    expect(
      cn("base", isActive && "ativo", null, undefined, { visivel: true, oculto: false }, ["extra"]),
    ).toBe("base visivel extra")
  })

  it("faz a classe passada por último vencer o conflito do Tailwind", () => {
    expect(cn("px-2.5 py-1", "px-4")).toBe("py-1 px-4")
    expect(cn("h-8 w-full", "w-auto")).toBe("h-8 w-auto")
    expect(cn("bg-primary hover:bg-primary/80", "bg-secondary")).toBe(
      "hover:bg-primary/80 bg-secondary",
    )
  })

  it("mantém classes de breakpoints diferentes", () => {
    expect(cn("w-full", "sm:w-auto")).toBe("w-full sm:w-auto")
  })
})
