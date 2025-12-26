import { describe, it, expect } from "vitest"
import { mount } from "@vue/test-utils"
import TopBar from "../components/TopBar.vue"

describe("TopBar (minimal)", () => {
    it("emits generate when clicking GENERATE PROGRAM", async () => {
        const wrapper = mount(TopBar, {
            props: { canStart: false, isRunning: false }
        })

        await wrapper.get("button").trigger("click")

        expect(wrapper.emitted("generate")).toBeTruthy()
    })

    it("emits startPause when clicking START / PAUSE", async () => {
        const wrapper = mount(TopBar, {
            props: { canStart: true, isRunning: false }
        })

        const buttons = wrapper.findAll("button")
        await buttons[1].trigger("click")

        expect(wrapper.emitted("startPause")).toBeTruthy()
    })
})
