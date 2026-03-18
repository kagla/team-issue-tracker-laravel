<?php

namespace App\Http\Controllers;

use App\Models\Issue;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $total = Issue::count();

        $byStatus = Issue::select('status', DB::raw('count(*) as count'))
            ->groupBy('status')
            ->pluck('count', 'status');

        $byPriority = Issue::select('priority', DB::raw('count(*) as count'))
            ->groupBy('priority')
            ->pluck('count', 'priority');

        $byCategory = Issue::select('category', DB::raw('count(*) as count'))
            ->groupBy('category')
            ->pluck('count', 'category');

        $recentIssues = Issue::with(['createdBy', 'assignedTo'])
            ->latest()
            ->limit(5)
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => [
                'total' => $total,
                'byStatus' => $byStatus,
                'byPriority' => $byPriority,
                'byCategory' => $byCategory,
            ],
            'recentIssues' => $recentIssues,
        ]);
    }
}
