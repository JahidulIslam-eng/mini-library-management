<?php

namespace App\Http\Controllers;

use App\Models\Member;
use Illuminate\Http\Request;

class MemberController extends Controller
{
    // View all members
    public function index()
    {
        return response()->json(
            Member::latest()->get()
        );
    }

    // Add a member
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'student_id' => 'required|string|max:50|unique:members,student_id',
            'phone' => 'required|string|max:20',
        ]);

        $member = Member::create($validated);

        return response()->json([
            'message' => 'Member added successfully.',
            'member' => $member,
        ], 201);
    }

    // View a single member
    public function show(Member $member)
    {
        return response()->json($member);
    }

    // Update a member
    public function update(Request $request, Member $member)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'student_id' => 'required|string|max:50|unique:members,student_id,' . $member->id,
            'phone' => 'required|string|max:20',
        ]);

        $member->update($validated);

        return response()->json([
            'message' => 'Member updated successfully.',
            'member' => $member,
        ]);
    }

    // Delete a member
    public function destroy(Member $member)
    {
        if ($member->borrowRecords()->where('status', 'borrowed')->exists()) {
            return response()->json([
                'message' => 'Cannot delete a member with active borrow records.',
            ], 422);
        }

        $member->delete();

        return response()->json([
            'message' => 'Member deleted successfully.',
        ]);
    }

    // Search members by name or student ID
    public function search(Request $request)
    {
        $validated = $request->validate([
            'keyword' => 'required|string|max:255',
        ]);

        $keyword = $validated['keyword'];

        $members = Member::where('name', 'LIKE', "%{$keyword}%")
            ->orWhere('student_id', 'LIKE', "%{$keyword}%")
            ->get();

        return response()->json($members);
    }
}
