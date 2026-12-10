# Security Specification & Test Matrix

## 1. Data Invariants
- A user document at `/users/{userId}` can only be read or written by the authenticated owner where `request.auth.uid == userId` or an authenticated administrator.
- Users cannot escalate their own role from `student` to `admin`, nor alter `uid` or `email`.
- Personal workspace subcollections (`/users/{userId}/projects/{projectId}`, `/users/{userId}/lessonCodes/{lessonId}`, `/users/{userId}/exerciseResults/{lessonId}`, `/users/{userId}/progress/{courseId}`) belong strictly to the authenticated owner (`request.auth.uid == userId`) and verify `ownerId == request.auth.uid`.
- Quiz submissions at `/quizSubmissions/{submissionId}` must verify that `request.resource.data.userId == request.auth.uid`.

## 2. The Dirty Dozen Payloads
1. **Unauthenticated User Read**: Attempt to read `/users/user123` or `/users/user123/projects/p1` with no auth token -> `PERMISSION_DENIED`.
2. **Cross-User Profile Hijack**: User `attacker` tries to write to `/users/victim` -> `PERMISSION_DENIED`.
3. **Role Escalation Attack**: User tries to update `role: 'admin'` in `/users/attacker` -> `PERMISSION_DENIED`.
4. **Junk ID Poisoning**: Creating `/users/very_long_invalid_id_over_128_chars...` -> `PERMISSION_DENIED`.
5. **PII Scraping via Blanket List**: Non-admin user listing `/users` -> `PERMISSION_DENIED`.
6. **Cross-User Project Access**: User `attacker` reads/writes `/users/victim/projects/proj1` -> `PERMISSION_DENIED`.
7. **Cross-User Lesson Code Overwrite**: User `attacker` writes to `/users/victim/lessonCodes/html-1` -> `PERMISSION_DENIED`.
8. **Score Tampering on Others**: User `attacker` submits a quiz under `victim`'s userId -> `PERMISSION_DENIED`.
9. **Negative Points Injection**: Updating points with negative or invalid type -> `PERMISSION_DENIED`.
10. **Arbitrary Collection Infiltration**: Attempting to write to `/random_root_collection` -> `PERMISSION_DENIED`.
11. **Spoofed OwnerId**: Writing `/users/attacker/projects/p1` with `ownerId: 'victim'` -> `PERMISSION_DENIED`.
12. **Null Resource Deletion**: Non-owner or non-admin attempting document deletion -> `PERMISSION_DENIED`.
