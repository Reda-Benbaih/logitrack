export const ROLES = ['ADMIN', 'MANAGER', 'AGENT'];

export const canManage = (role) => role === 'ADMIN' || role === 'MANAGER';
export const canDelete = (role) => role === 'ADMIN';
export const canViewStats = (role) => role === 'ADMIN' || role === 'MANAGER';
export const isAdmin = (role) => role === 'ADMIN';

export const ORDER_STATUSES = ['EN_ATTENTE', 'EXPEDIEE', 'LIVREE'];

export const statusBadgeClass = (status) => {
    switch (status) {
        case 'EN_ATTENTE': return 'badge badge-pending';
        case 'EXPEDIEE': return 'badge badge-shipped';
        case 'LIVREE': return 'badge badge-delivered';
        default: return 'badge';
    }
};

export const roleBadgeClass = (role) => {
    switch (role) {
        case 'ADMIN': return 'badge badge-admin';
        case 'MANAGER': return 'badge badge-manager';
        case 'AGENT': return 'badge badge-agent';
        default: return 'badge';
    }
};
