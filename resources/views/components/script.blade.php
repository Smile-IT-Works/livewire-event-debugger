@if ($enabled)
    <meta name="livewire-event-debugger-enabled" content="true">
    <meta name="livewire-event-debugger-console" content="{{ $consoleLogging ? 'true' : 'false' }}">
    <meta name="livewire-event-debugger-format" content="{{ $logFormat }}">
    @php
        $publishedPath = public_path('vendor/livewire-event-debugger/livewire-event-debugger.js');
        $scriptUrl = file_exists($publishedPath)
            ? asset('vendor/livewire-event-debugger/livewire-event-debugger.js')
            : url('/vendor/livewire-event-debugger/livewire-event-debugger.js');
    @endphp
    <script src="{{ $scriptUrl }}"></script>
@endif
