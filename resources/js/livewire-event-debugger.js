/**
 * Livewire Event Debugger
 *
 * Automatically logs all Livewire events (both client-side and server-side)
 * to help with debugging during development.
 */

(function () {
    "use strict";

    // Configuration from meta tag
    const config = {
        enabled:
            document.querySelector(
                'meta[name="livewire-event-debugger-enabled"]',
            )?.content === "true",
        consoleLogging:
            document.querySelector(
                'meta[name="livewire-event-debugger-console"]',
            )?.content !== "false",
        logFormat:
            document.querySelector(
                'meta[name="livewire-event-debugger-format"]',
            )?.content || "detailed",
    };

    // Exit early if not enabled
    if (!config.enabled) {
        return;
    }

    document.addEventListener("livewire:init", () => {
        // Store original dispatch methods for client-side events
        const originalDispatch = Livewire.dispatch;
        const originalDispatchTo = Livewire.dispatchTo;

        // Override Livewire.dispatch to log all client-side events
        Livewire.dispatch = function (event, ...params) {
            if (config.consoleLogging) {
                if (config.logFormat === "detailed") {
                    console.log("🔵 Livewire.dispatch() called:", {
                        event: event,
                        params: params,
                        timestamp: new Date().toISOString(),
                    });
                } else {
                    console.log(`🔵 Livewire Event: ${event}`, params);
                }
            }
            return originalDispatch.apply(this, arguments);
        };

        // Override Livewire.dispatchTo to log all targeted client-side events
        Livewire.dispatchTo = function (componentName, event, ...params) {
            if (config.consoleLogging) {
                if (config.logFormat === "detailed") {
                    console.log("🔵 Livewire.dispatchTo() called:", {
                        component: componentName,
                        event: event,
                        params: params,
                        timestamp: new Date().toISOString(),
                    });
                } else {
                    console.log(
                        `🔵 Livewire Event to ${componentName}: ${event}`,
                        params,
                    );
                }
            }
            return originalDispatchTo.apply(this, arguments);
        };

        // Helper function to log dispatched events
        const logDispatchedEvents = (
            dispatches,
            component,
            source = "Server",
        ) => {
            if (!dispatches || !config.consoleLogging) {
                return;
            }

            dispatches.forEach((dispatch) => {
                // Livewire stores dispatches as [eventName, ...params] arrays
                // or as objects with event and params properties
                let eventName, params;

                if (Array.isArray(dispatch)) {
                    // Format: [eventName, ...params]
                    eventName = dispatch[0];
                    params = dispatch.slice(1);
                } else if (typeof dispatch === "string") {
                    // Format: just event name
                    eventName = dispatch;
                    params = [];
                } else {
                    // Format: {event: 'name', params: [...]}
                    eventName = dispatch.event || dispatch.name || "unknown";
                    params = dispatch.params || dispatch.data || [];
                }

                if (config.logFormat === "detailed") {
                    console.log(
                        `🟢 Livewire Event from ${source} (PHP $this->dispatch()):`,
                        {
                            event: eventName,
                            params: params,
                            component: component?.name || "unknown",
                            timestamp: new Date().toISOString(),
                        },
                    );
                } else {
                    console.log(`🟢 Livewire Event: ${eventName}`, {
                        params: params,
                        component: component?.name || "unknown",
                    });
                }
            });
        };

        // Track which components we've already logged initial events for
        const loggedInitialComponents = new Set();

        // Hook into component initialization to catch events from initial render
        Livewire.hook("component.init", ({ component }) => {
            // Use a small delay to ensure the component's effects are populated
            setTimeout(() => {
                if (loggedInitialComponents.has(component.id)) {
                    return;
                }

                // Try multiple paths to find the initial dispatches
                let dispatches = null;

                // Check component's effects directly
                if (component?.effects?.dispatches) {
                    dispatches = component.effects.dispatches;
                }
                // Check component's snapshot
                else if (component?.snapshot?.effects?.dispatches) {
                    dispatches = component.snapshot.effects.dispatches;
                }
                // Check component's server memo (where initial effects might be stored)
                else if (component?.serverMemo?.effects?.dispatches) {
                    dispatches = component.serverMemo.effects.dispatches;
                }

                if (dispatches && dispatches.length > 0) {
                    loggedInitialComponents.add(component.id);
                    logDispatchedEvents(
                        dispatches,
                        component,
                        "Initial Render",
                    );
                }
            }, 10);
        });

        // Also check after initial morph completes
        Livewire.hook("morphed", ({ component }) => {
            if (loggedInitialComponents.has(component.id)) {
                return;
            }

            // Check for dispatches after morph completes
            if (component?.effects?.dispatches && config.consoleLogging) {
                loggedInitialComponents.add(component.id);
                logDispatchedEvents(
                    component.effects.dispatches,
                    component,
                    "Initial Render",
                );
            }
        });

        // Use the commit hook (works in Livewire 3.7+) to catch server-side dispatches
        Livewire.hook("commit", ({ component, effects, succeed }) => {
            succeed(({ effects }) => {
                // Check for dispatched events in the effects
                if (effects?.dispatches && config.consoleLogging) {
                    logDispatchedEvents(
                        effects.dispatches,
                        component,
                        "Server",
                    );
                }
            });
        });
    });
})();