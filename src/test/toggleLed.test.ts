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
    it('should return to original state after even number of toggles', () => {
        const initial = getLedState();

        // 6 toggles (even)
        for (let i = 0; i < 6; i++) {
            toggleLed();
        }

        expect(getLedState()).toBe(initial);
    });

    // FAILING TEST CASE
    // Odd # toggles should end in the opposite state
    it('should end in opposite state after odd number of toggles', () => {
        const initial = getLedState();

        // 9 toggles (odd)
        for (let i = 0; i < 9; i++) {
            toggleLed();
        }

        expect(getLedState()).toBe(initial);   // Should be !initial
    });
});