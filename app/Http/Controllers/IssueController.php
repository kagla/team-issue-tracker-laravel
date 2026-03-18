<?php

namespace App\Http\Controllers;

use App\Models\Issue;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IssueController extends Controller
{
    public function index(Request $request)
    {
        $query = Issue::with(['createdBy', 'assignedTo']);

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('priority')) {
            $query->where('priority', $request->priority);
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $issues = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Issues/Index', [
            'issues' => $issues,
            'filters' => $request->only(['status', 'priority', 'category', 'search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Issues/Create', [
            'users' => User::all(['id', 'name', 'email']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'in:open,in_progress,resolved,closed',
            'priority' => 'in:low,medium,high,critical',
            'category' => 'in:bug,feature,enhancement',
            'assigned_to' => 'nullable|exists:users,id',
        ]);

        $validated['created_by'] = $request->user()->id;

        Issue::create($validated);

        return redirect()->route('issues.index')->with('message', 'Issue created successfully.');
    }

    public function show(Issue $issue)
    {
        $issue->load(['createdBy', 'assignedTo', 'comments' => fn ($q) => $q->latest(), 'comments.user']);

        return Inertia::render('Issues/Show', [
            'issue' => $issue,
        ]);
    }

    public function edit(Issue $issue)
    {
        return Inertia::render('Issues/Edit', [
            'issue' => $issue,
            'users' => User::all(['id', 'name', 'email']),
        ]);
    }

    public function update(Request $request, Issue $issue)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'in:open,in_progress,resolved,closed',
            'priority' => 'in:low,medium,high,critical',
            'category' => 'in:bug,feature,enhancement',
            'assigned_to' => 'nullable|exists:users,id',
        ]);

        $issue->update($validated);

        return redirect()->route('issues.show', $issue)->with('message', 'Issue updated successfully.');
    }

    public function destroy(Issue $issue)
    {
        $issue->delete();

        return redirect()->route('issues.index')->with('message', 'Issue deleted successfully.');
    }
}
