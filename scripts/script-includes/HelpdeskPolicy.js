var HelpdeskPolicy = Class.create();
HelpdeskPolicy.prototype = {
    initialize: function () {},
    priority: function (impact, urgency) {
        var i = Number(impact), u = Number(urgency);
        if ([1, 2, 3].indexOf(i) === -1 || [1, 2, 3].indexOf(u) === -1) {
            throw new Error('Impact and urgency must be 1, 2 or 3.');
        }
        return String(i + u - 1);
    },
    canTransition: function (from, to) {
        var transitions = {
            new: ['in_progress', 'cancelled'],
            in_progress: ['on_hold', 'resolved', 'cancelled'],
            on_hold: ['in_progress', 'cancelled'],
            resolved: ['in_progress', 'closed'],
            closed: [], cancelled: []
        };
        return from === to || (Object.prototype.hasOwnProperty.call(transitions, from) && transitions[from].indexOf(to) !== -1);
    },
    type: 'HelpdeskPolicy'
};
