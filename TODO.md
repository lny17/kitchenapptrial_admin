# Fix Admin Login Redirect

## Steps:
1. [ ] Confirm Kernel.php has 'admin' middleware registered
2. [x] Update AuthenticatedSessionController.php for role-based redirect
3. [ ] Test login with admin@example.com/password → should redirect to /admin/dashboard
4. [ ] Verify admin nav appears in MainLayout
5. [ ] Check logs if issues
6. [ ] Mark complete
