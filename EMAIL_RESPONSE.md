Hey Marcus:

I don't think all these tasks can be completed by Friday. A Demo is possible but we would have to build this out thoughtfully so we don't add additional tech debt.
Can you let me know exactly what you need to demo and we can prioritize thoughtfully.

My current assumption is we need to show a demoable app to the customer.

My current suggestion for a v0 for the demo is to have branding and some data isolation implemented.
- (HIGH) Create a new account table with Branding information and configuration options
- (HIGH) Migrate existing data to have account information
- (HIGH) Frontend to pull it custom customer branding into the app (so its demoable)
- (HIGH) Spin up a second tenant with no access to existing data (Requires the account table)

This should allow us to have a demo-able environment by Friday.
On the roadmap we would need to add:
- Support for custom subdomains
- Auth0 integration for SSO
- Some actual authentication, currently the app does not do this
- RBAC Permissioning Service.
  - Currently all users can access all data, add a layer to control whether or not user has VIEW, EDIT permission
- Make sure we are emitting events for view and edit actions. We currently are tracking user events, I'm not sure they're being written. A temporal table to capture all actions users are doing should not be too difficult

If there are any items you think are more important to demo to the client, let me know. We can shift priorities around.

We would need to work with the client to figure out the complete data isolation piece.
Actual complete data isolation would require us to spin up multiple database instances as well as multiple instances of our app.
While this is not impossible, it adds an amount of overhead to development of the app. 
The other is the access control, I'm not sure what tenant should/shouldn't have access to data. 

