// Before insert/update; order 100; Advanced; run on the Helpdesk Ticket table.
(function executeRule(current, previous) {
    function reject(message) {
        gs.addErrorMessage(message);
        current.setAbortAction(true);
    }
    var policy = new HelpdeskPolicy();
    var summary = String(current.getValue('u_summary') || '').trim();
    var state = current.getValue('u_status');
    var type = current.getValue('u_type');
    if (!summary || !current.getValue('u_requested_for')) {
        reject('Summary and Requested for are required.'); return;
    }
    if (['incident', 'service_request'].indexOf(type) === -1) {
        reject('Select a valid ticket type.'); return;
    }
    if (current.operation() === 'insert' && state !== 'new') {
        reject('New tickets must start in New status.'); return;
    }
    if (current.operation() === 'update' && !policy.canTransition(previous.getValue('u_status'), state)) {
        reject('Invalid status transition.'); return;
    }
    if (['resolved', 'closed'].indexOf(state) !== -1 && !String(current.getValue('u_resolution') || '').trim()) {
        reject('Resolution notes are required before resolving or closing.'); return;
    }
    try {
        current.setValue('u_priority', policy.priority(current.getValue('u_impact'), current.getValue('u_urgency')));
    } catch (e) { reject(e.message); }
})(current, previous);
