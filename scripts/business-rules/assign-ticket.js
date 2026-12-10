// Before insert/update; order 200; configure group sys_ids as application properties.
// Set a default group only when it is empty; never overwrite manual routing.
(function executeRule(current, previous) {
    if (current.isActionAborted() || current.getValue('u_assignment_group')) return;
    // Prefix is the actual table's application scope, not a hardcoded tenant ID.
    // Configure the exact property names in this script before saving.
    var prefix = 'REPLACE_WITH_APP_SCOPE';
    var suffix = current.getValue('u_priority') === '1' ? '.critical_group' : '.support_group';
    var groupId = gs.getProperty(prefix + suffix, '');
    if (!/^[a-f0-9]{32}$/i.test(groupId)) return;
    var group = new GlideRecord('sys_user_group');
    if (group.get(groupId) && group.getValue('active') === '1') {
        current.setValue('u_assignment_group', group.getUniqueValue());
    }
})(current, previous);
