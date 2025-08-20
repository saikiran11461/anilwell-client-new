// Role-based permissions utility
export const hasPermission = (userRole, requiredPermission) => {
  const rolePermissions = {
    admin: ['read', 'write', 'delete', 'manage_users', 'view_reports', 'system_settings'],
    general_manager: ['read', 'write', 'view_reports', 'manage_projects'],
    assistant_manager: ['read', 'write', 'view_reports'],
    site_incharge: ['read', 'write', 'site_management'],
    user: ['read'],
    guest: ['read_limited']
  };

  return rolePermissions[userRole]?.includes(requiredPermission) || false;
};

// Navigation utility based on user role
export const getNavigationForRole = (role) => {
  if (role === 'guest') {
    return 'GuestApp';
  }
  return 'MainApp';
};

// Format user role display name
export const formatRoleName = (role) => {
  const roleNames = {
    admin: 'Administrator',
    general_manager: 'General Manager',
    assistant_manager: 'Assistant Manager',
    site_incharge: 'Site In-Charge',
    user: 'User',
    guest: 'Guest'
  };
  
  return roleNames[role] || role;
};

// Color scheme for different roles
export const getRoleColor = (role) => {
  const roleColors = {
    admin: 'bg-red-500',
    general_manager: 'bg-purple-500',
    assistant_manager: 'bg-blue-500',
    site_incharge: 'bg-green-500',
    user: 'bg-gray-500',
    guest: 'bg-yellow-500'
  };
  
  return roleColors[role] || 'bg-gray-500';
};
