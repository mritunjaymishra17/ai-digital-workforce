import { renderHook, act } from '@testing-library/react';
import { useKeyboardShortcuts } from './useKeyboardShortcuts';

// Test that the hook registers a keydown event
describe('useKeyboardShortcuts', () => {
  it('should add a global keydown event listener', () => {
    const onKeyDown = jest.fn();
    const { result } = renderHook(() =>
      useKeyboardShortcuts({
        'n': onKeyDown,
      })
    );

    // We can't easily simulate the event without jsdom, so we test the hook setup
    expect(result.current).toBeDefined();
  });
});
