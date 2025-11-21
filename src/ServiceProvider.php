<?php

namespace LivewireEventDebugger;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider as BaseServiceProvider;
use LivewireEventDebugger\View\Components\LivewireEventDebuggerScript;

class ServiceProvider extends BaseServiceProvider
{
    public function boot(): void
    {
        if ($this->app->runningInConsole()) {
            $this->publishes([
                __DIR__.'/../config/livewire-event-debugger.php' => config_path('livewire-event-debugger.php'),
            ], 'livewire-event-debugger-config');

            // Publish the JavaScript file
            $this->publishes([
                __DIR__.'/../resources/js/livewire-event-debugger.js' => public_path('vendor/livewire-event-debugger/livewire-event-debugger.js'),
            ], 'livewire-event-debugger-assets');
        }

        // Register views
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'livewire-event-debugger');

        // Register Blade component
        Blade::component('livewire-event-debugger-script', LivewireEventDebuggerScript::class);
    }

    public function register(): void
    {
        $this->mergeConfigFrom(
            __DIR__.'/../config/livewire-event-debugger.php',
            'livewire-event-debugger'
        );
    }
}
