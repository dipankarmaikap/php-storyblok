<?php

/**
 * Simulates fetching users with a configurable delay
 *
 * @param int $delaySeconds Delay in seconds before returning (default: 5)
 * @param int $count Number of users to return (default: 5)
 * @return array<string> Array of user names
 */
function getUsers(int $delaySeconds = 5, int $count = 5): array
{
    // Simulate network/database delay
    sleep($delaySeconds);

    $users = [
        'Alice Johnson',
        'Bob Smith',
        'Charlie Brown',
        'Diana Prince',
        'Edward Norton',
        'Fiona Apple',
        'George Miller',
        'Hannah Montana',
        'Ivan Petrov',
        'Julia Roberts',
    ];

    // Return requested number of users
    return array_slice($users, 0, $count);
}
