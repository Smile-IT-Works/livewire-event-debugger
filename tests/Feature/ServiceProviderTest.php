<?php

use Illuminate\Support\Facades\Blade;
use LivewireEventDebugger\ServiceProvider;
use LivewireEventDebugger\View\Components\LivewireEventDebuggerScript;

it('registers the service provider', function () {
    expect($this->app->getProvider(ServiceProvider::class))->toBeInstanceOf(ServiceProvider::class);
});

it('merges the configuration file', function () {
    $config = config('livewire-event-debugger');

    expect($config)->toBeArray()
        ->and($config['enabled_environments'])->toBeArray()
        ->and($config['console_logging'])->toBeBool()
        ->and($config['log_format'])->toBeString();
});

it('registers the blade component', function () {
    $component = Blade::getClassComponentAliases()['livewire-event-debugger-script'] ?? null;

    expect($component)->toBe(LivewireEventDebuggerScript::class);
});

it('loads views from the package', function () {
    $view = view('livewire-event-debugger::components.script', [
        'enabled' => true,
        'consoleLogging' => true,
        'logFormat' => 'detailed',
    ]);

    expect($view)->toBeInstanceOf(\Illuminate\Contracts\View\View::class);
});

it('publishes the config file', function () {
    $this->artisan('vendor:publish', [
        '--tag' => 'livewire-event-debugger-config',
        '--force' => true,
    ])->assertSuccessful();

    expect(config_path('livewire-event-debugger.php'))->toBeFile();
});

it('publishes the assets', function () {
    $this->artisan('vendor:publish', [
        '--tag' => 'livewire-event-debugger-assets',
        '--force' => true,
    ])->assertSuccessful();

    expect(public_path('vendor/livewire-event-debugger/livewire-event-debugger.js'))->toBeFile();
});
