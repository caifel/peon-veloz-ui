import { describe, expect, it, vi, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import Drawer from "./Drawer.vue";

describe("Drawer", () => {
  afterEach(() => {
    document.body.style.overflow = "";
    document.body.querySelector(".drawer-backdrop")?.remove();
  });

  // ── Rendering ─────────────────────────────────────────────────────────

  it("does not render when modelValue is false", () => {
    mount(Drawer, { props: { modelValue: false } });
    expect(document.querySelector(".drawer-backdrop")).toBeNull();
  });

  it("renders backdrop and panel when modelValue is true", () => {
    mount(Drawer, { props: { modelValue: true }, attachTo: document.body });
    expect(document.querySelector(".drawer-backdrop")).toBeTruthy();
    expect(document.querySelector(".drawer-panel")).toBeTruthy();
  });

  // ── Body scroll lock ──────────────────────────────────────────────────

  it("locks body scroll on open", () => {
    mount(Drawer, { props: { modelValue: true }, attachTo: document.body });
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("restores body scroll on close", async () => {
    const wrapper = mount(Drawer, {
      props: { modelValue: true },
      attachTo: document.body,
    });
    await wrapper.setProps({ modelValue: false });
    expect(document.body.style.overflow).toBe("");
  });

  // ── Close triggers ────────────────────────────────────────────────────

  it("closes on Escape key", async () => {
    const wrapper = mount(Drawer, {
      props: { modelValue: true },
      attachTo: document.body,
    });
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted("update:modelValue")![0]).toEqual([false]);
  });

  it("closes on backdrop click", async () => {
    const wrapper = mount(Drawer, {
      props: { modelValue: true },
      attachTo: document.body,
    });
    (document.querySelector(".drawer-backdrop") as HTMLElement).click();
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted("update:modelValue")![0]).toEqual([false]);
  });

  it("does NOT close on panel click", async () => {
    const wrapper = mount(Drawer, {
      props: { modelValue: true },
      attachTo: document.body,
    });
    (document.querySelector(".drawer-panel") as HTMLElement).click();
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted("update:modelValue")).toBeFalsy();
  });

  it("closes on close button click", async () => {
    const wrapper = mount(Drawer, {
      props: { modelValue: true },
      attachTo: document.body,
    });
    (document.querySelector(".drawer-close") as HTMLElement).click();
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted("update:modelValue")![0]).toEqual([false]);
  });

  // ── Cleanup on unmount ────────────────────────────────────────────────

  it("cleans up on unmount", () => {
    const removeSpy = vi.spyOn(document, "removeEventListener");
    const wrapper = mount(Drawer, {
      props: { modelValue: true },
      attachTo: document.body,
    });
    wrapper.unmount();
    expect(document.body.style.overflow).toBe("");
    expect(removeSpy).toHaveBeenCalledWith("keydown", expect.any(Function));
  });

  // ── Accessibility ─────────────────────────────────────────────────────

  it("sets aria-modal and role on the panel", () => {
    mount(Drawer, { props: { modelValue: true }, attachTo: document.body });
    const panel = document.querySelector(".drawer-panel") as HTMLElement;
    expect(panel.getAttribute("role")).toBe("dialog");
    expect(panel.getAttribute("aria-modal")).toBe("true");
  });

  it("uses ariaLabel prop for aria-label", () => {
    mount(Drawer, {
      props: { modelValue: true, ariaLabel: "Crear estudiante" },
      attachTo: document.body,
    });
    const panel = document.querySelector(".drawer-panel") as HTMLElement;
    expect(panel.getAttribute("aria-label")).toBe("Crear estudiante");
  });
});
