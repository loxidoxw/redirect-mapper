<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to sign in before opening the workspace', function () {
    $response = $this->get(route('projects.index'));

    $response->assertRedirect(route('login'));
});

test('verified users can open the project workspace', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get(route('projects.index'));

    $response->assertOk()->assertInertia(fn (Assert $page) => $page->component('projects/workspace'));
});
