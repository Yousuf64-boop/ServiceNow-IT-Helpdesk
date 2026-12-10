// Client Script: onLoad, UI Type All.
function onLoad() {
    var status = g_form.getValue('u_status');
    g_form.setMandatory('u_resolution', status === 'resolved' || status === 'closed');
    g_form.setReadOnly('u_priority', true);
}
