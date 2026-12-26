import { describe, expect, it } from "vitest";
import { canAnimateScene, MAX_SCENE_FPS } from "./scene-policy";
import { portfolio } from "@/data/portfolio";
const capable = { width: 1280, reducedMotion: false, saveData: false, cores: 8 };
describe("Portfolio visualization rules", () => {
  it("caps scene scheduling at 30 fps", () => {
    expect(MAX_SCENE_FPS).toBe(30);
  });
  it("uses a static scene for reduced motion", () => {
    expect(canAnimateScene({ ...capable, reducedMotion: true })).toBe(false);
    expect(canAnimateScene(capable)).toBe(true);
  });
  it("uses a static scene on small screens", () => {
    expect(canAnimateScene({ ...capable, width: 390 })).toBe(false);
    expect(canAnimateScene({ ...capable, width: 768 })).toBe(true);
  });
  it("uses a static scene on low-power devices", () => {
    expect(canAnimateScene({ ...capable, cores: 4 })).toBe(true);
    expect(canAnimateScene({ ...capable, saveData: true })).toBe(false);
  });
  it("includes the completed TraceChain project", () => {
    expect(portfolio.projects.find((p) => p.id === "tracechain")?.status).toBe("Completed");
  });
});
