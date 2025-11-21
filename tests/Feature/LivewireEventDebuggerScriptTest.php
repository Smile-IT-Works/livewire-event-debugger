<?php

use Illuminate\Support\Facades\Blade;
use LivewireEventDebugger\View\Components\LivewireEventDebuggerScript;

it('renders empty string when environment is not enabled', function () {
    Config::set('livewire-event-debugger.enabled_environments', ['production']);

    $component = new LivewireEventDebuggerScript;
    $result = $component->render();

    expect($result)->toBe('');
});

it('renders the view when environment is enabled', function () {
    Config::set('livewire-event-debugger.enabled_environments', ['testing']);
    Config::set('livewire-event-debugger.console_logging', true);
    Config::set('livewire-event-debugger.log_format', 'detailed');

    $component = new LivewireEventDebuggerScript;
    $result = $component->render();

    expect($result)->toBeInstanceOf(\Illuminate\Contracts\View\View::class);
});

it('passes correct data to the view when enabled', function () {
    Config::set('livewire-event-debugger.enabled_environments', ['testing']);
    Config::set('livewire-event-debugger.console_logging', false);
    Config::set('livewire-event-debugger.log_format', 'simple');

    $component = new LivewireEventDebuggerScript;
    $view = $component->render();

    expect($view)->toBeInstanceOf(\Illuminate\Contracts\View\View::class)
        ->and($view->getData()['enabled'])->toBeTrue()
        ->and($view->getData()['consoleLogging'])->toBeFalse()
        ->and($view->getData()['logFormat'])->toBe('simple');
});

it('uses default values when config is missing', function () {
    Config::set('livewire-event-debugger.enabled_environments', ['testing']);
    Config::set('livewire-event-debugger', array_merge(
        Config::get('livewire-event-debugger', []),
        ['console_logging' => null, 'log_format' => null]
    ));

    $component = new LivewireEventDebuggerScript;
    $view = $component->render();

    expect($view->getData()['consoleLogging'])->toBeTrue()
        ->and($view->getData()['logFormat'])->toBe('detailed');
});

it('can be rendered via blade component', function () {
    Config::set('livewire-event-debugger.enabled_environments', ['testing']);

    $html = Blade::renderComponent(new LivewireEventDebuggerScript);

    expect($html)->toBeString()
        ->and($html)->toContain('livewire-event-debugger-enabled')
        ->and($html)->toContain('livewire-event-debugger.js');
});

it('includes meta tags with correct values', function () {
    Config::set('livewire-event-debugger.enabled_environments', ['testing']);
    Config::set('livewire-event-debugger.console_logging', true);
    Config::set('livewire-event-debugger.log_format', 'simple');

    $html = Blade::renderComponent(new LivewireEventDebuggerScript);

    expect($html)->toContain('name="livewire-event-debugger-enabled" content="true"')
        ->and($html)->toContain('name="livewire-event-debugger-console" content="true"')
        ->and($html)->toContain('name="livewire-event-debugger-format" content="simple"');
});
