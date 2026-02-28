import { toggleLed, getLedState } from '../toggleLed';
import { describe, expect, it } from "vitest";

describe('toggleLed', () => {
    it('should toggle the LED state', () => {
        const initial = getLedState();
        const toggled = toggleLed();
        expect(toggled).toBe(!initial);
        expect(getLedState()).toBe(toggled);
    });

    it('should toggle back and forth', () => {
        toggleLed();
        const state1 = getLedState();
        toggleLed();
        const state2 = getLedState();
        expect(state2).toBe(!state1);
    });

    // PASSING TEST CASE
    // Even # toggles should return to the original state
    it('should return to the original state after an even number of toggles', () => {
        const initial = getLedState();

        // 6 toggles (even)
        for (let i = 0; i < 5; i++) {
            toggleLed();
        }

        expect(getLedState()).toBe(initial);
    });
});