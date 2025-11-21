<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Enabled Environments
    |--------------------------------------------------------------------------
    |
    | List of environments where event debugging should be enabled.
    | By default, only enabled in 'local' and 'testing' environments.
    |
    */
    'enabled_environments' => [
        'local',
        'testing',
        'development',
    ],

    /*
    |--------------------------------------------------------------------------
    | Console Logging
    |--------------------------------------------------------------------------
    |
    | Whether to log events to the browser console.
    |
    */
    'console_logging' => true,

    /*
    |--------------------------------------------------------------------------
    | Log Format
    |--------------------------------------------------------------------------
    |
    | Format for logging events. Options: 'detailed', 'simple'
    |
    */
    'log_format' => 'detailed',
];
