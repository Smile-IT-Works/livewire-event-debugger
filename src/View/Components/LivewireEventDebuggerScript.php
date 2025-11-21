<?php

namespace LivewireEventDebugger\View\Components;

use Illuminate\Contracts\View\View;
use Illuminate\View\Component;

class LivewireEventDebuggerScript extends Component
{
    public function render(): View|string
    {
        $config = config('livewire-event-debugger', []);
        $enabledEnvironments = $config['enabled_environments'] ?? ['local', 'testing'];
        $isEnabled = in_array(app()->environment(), $enabledEnvironments);

        if (! $isEnabled) {
            return '';
        }

        return view('livewire-event-debugger::components.script', [
            'enabled' => $isEnabled,
            'consoleLogging' => $config['console_logging'] ?? true,
            'logFormat' => $config['log_format'] ?? 'detailed',
        ]);
    }
}
