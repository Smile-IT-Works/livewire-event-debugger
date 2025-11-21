@if ($enabled)
    <meta name="livewire-event-debugger-enabled" content="true">
    <meta name="livewire-event-debugger-console" content="{{ $consoleLogging ? 'true' : 'false' }}">
    <meta name="livewire-event-debugger-format" content="{{ $logFormat }}">
    <script src="{{ asset('vendor/livewire-event-debugger/livewire-event-debugger.js') }}"></script>
@endif
