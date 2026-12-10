// Client Script: onChange, field u_status, UI Type All.
function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    if (isLoading || isTemplate) return;
    g_form.setMandatory('u_resolution', newValue === 'resolved' || newValue === 'closed');
}
