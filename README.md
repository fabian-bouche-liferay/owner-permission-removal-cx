# Owner permission removal Client Extension

This is not a comprehensive solution but an example for Web Contents.

Whenever an asset is created in Liferay, the user who created it implicitely becomes its **Owner**.

**Owner** is a Liferay Regular Role against which default permissions are assigned for the created asset.

Almost all the time, **Owner** gets all permissions against the asset.

This can be an issue if the creator of the entity is not supposed to retain those permissions over time.

For that reason, I'm suggesting the usage of this kind of workflow action which removes all permissions
for the Owner role so that permissions can only be acquired through other roles.

As long as an asset remains in a DRAFT status, I think it makes sense that the owner keeps ownership.

However, the publication workflow may include this workflow action so that those permissions are lost
as soon as the asset is submitted for approval.
