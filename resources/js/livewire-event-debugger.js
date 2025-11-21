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

        // Use the commit hook (works in Livewire 3.7+) to catch server-side dispatches
        Livewire.hook("commit", ({ component, effects, succeed }) => {
            succeed(({ effects }) => {
                // Check for dispatched events in the effects
                if (effects?.dispatches && config.consoleLogging) {
                    effects.dispatches.forEach((dispatch) => {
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
                            eventName =
                                dispatch.event || dispatch.name || "unknown";
                            params = dispatch.params || dispatch.data || [];
                        }

                        if (config.logFormat === "detailed") {
                            console.log(
                                "🟢 Livewire Event from Server (PHP $this->dispatch()):",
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
                }
            });
        });
    });
})();
